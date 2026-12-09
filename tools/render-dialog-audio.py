"""Build optional bundled US English synthetic clips with Flite and FFmpeg.

Requires Python 3, Node.js, Flite shared libraries (slt, rms, awb), and FFmpeg.
The app does not require these tools at runtime.
"""
import ctypes
import json
import pathlib
import subprocess
import tempfile

root = pathlib.Path(__file__).resolve().parent.parent
extract = "const fs=require('node:fs'); const vm=require('node:vm'); const src=fs.readFileSync('dialog-lab.js','utf8'); console.log(JSON.stringify(vm.runInNewContext(src+';XannyDialogs.items.map(m=>({id:m.id,clips:m.variants.map(v=>v.clip)}))')))"
missions = json.loads(subprocess.check_output(["node", "-e", extract], cwd=root, text=True))
flite = ctypes.CDLL("libflite.so.1")
flite.flite_init()
flite.flite_text_to_speech.argtypes = [ctypes.c_char_p, ctypes.c_void_p, ctypes.c_char_p]
flite.flite_text_to_speech.restype = ctypes.c_float

with tempfile.TemporaryDirectory() as folder:
    temporary = pathlib.Path(folder) / "clip.wav"
    for m, voice in zip(missions, ("slt", "rms", "awb")):
        library = ctypes.CDLL("libflite_cmu_us_" + voice + ".so.1")
        register = getattr(library, "register_cmu_us_" + voice)
        register.argtypes = [ctypes.c_char_p]
        register.restype = ctypes.c_void_p
        handle = register(None)
        assert handle
        for i, text in enumerate(m["clips"], 1):
            plain = text.translate(str.maketrans({"’": "'", "“": '"', "”": '"'}))
            duration = flite.flite_text_to_speech(plain.encode(), handle, str(temporary).encode())
            assert 8 < duration < 60
            out = root / f'xanny-{m["id"]}-{i}.mp3'
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(temporary), "-af",
                            "atempo=0.94", "-codec:a", "libmp3lame", "-b:a", "32k", str(out)], check=True)
            print(out.name, round(duration / .94, 1))
