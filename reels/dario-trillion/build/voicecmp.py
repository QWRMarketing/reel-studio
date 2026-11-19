import sys, glob, numpy as np, librosa
from chatterbox.models.voice_encoder import VoiceEncoder
import torch
ve = VoiceEncoder()
sd = None
try:
    from huggingface_hub import hf_hub_download
    p = hf_hub_download("ResembleAI/chatterbox", "ve.safetensors")
    from safetensors.torch import load_file
    ve.load_state_dict(load_file(p))
except Exception as e:
    try:
        p = hf_hub_download("ResembleAI/chatterbox", "ve.pt"); ve.load_state_dict(torch.load(p, map_location="cpu"))
    except Exception as e2: print("load fail", e, e2)
ve.eval()
d = sys.argv[1]
def load(f):
    w, sr = librosa.load(f, sr=16000); return w
refs = sorted(glob.glob(d + "/ref_*.wav")); cands = [d + "/" + n + ".wav" for n in ["shadow", "mentor", "focus", "anchor", "gravity"]]
E = lambda fs: ve.embeds_from_wavs([load(f) for f in fs], sample_rate=16000)
er = E(refs); ec = E(cands)
er = er / np.linalg.norm(er, axis=1, keepdims=True); ec = ec / np.linalg.norm(ec, axis=1, keepdims=True)
print("ref-ref mean sim", np.round((er @ er.T)[np.triu_indices(len(refs), 1)].mean(), 3))
cent = er.mean(0); cent /= np.linalg.norm(cent)
for f, e in zip(cands, ec):
    w = load(f); f0, vf, _ = librosa.pyin(w, fmin=50, fmax=300, sr=16000)
    print(f.split("/")[-1], "sim_to_founded", round(float(e @ cent), 3), "per-ref", np.round(er @ e, 3), "F0 med", round(float(np.nanmedian(f0)), 1), "F0 iqr", round(float(np.nanpercentile(f0, 75) - np.nanpercentile(f0, 25)), 1))
for f in refs:
    w = load(f); f0, vf, _ = librosa.pyin(w, fmin=50, fmax=300, sr=16000)
    print(f.split("/")[-1], "F0 med", round(float(np.nanmedian(f0)), 1), "iqr", round(float(np.nanpercentile(f0, 75) - np.nanpercentile(f0, 25)), 1))
