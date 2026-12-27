# Commercial License & Compliance Audit — HvH Photo Studio v4.5.0

This document audits the commercial redistribution terms of all bundled libraries, bundled offline models, and optional downloadable ONNX AI packs used in **HvH Photo Studio v4.5.0**.

> Note: This is an engineering compliance review, not formal legal advice. Consult a qualified attorney before large-scale enterprise licensing.

---

## 1. Bundled Runtime Libraries (Included in `HvH_Photo_Studio_v4.5.0_Windows.zip`)

| Package | License | Commercial Use | Obligations |
|---|---|---|---|
| `PySide6-Essentials` / `shiboken6` | LGPLv3 | Allowed (dynamic link) | Preserve license notices (`THIRD_PARTY_LICENSES/`), allow dynamic Qt DLL replacement, keep `--onedir` distribution. |
| `rawpy` / `LibRaw` | MIT (`rawpy`), LGPL 2.1 / CDDL (`LibRaw`) | Allowed | Include copyright & license notices. |
| `numpy` | BSD-3-Clause | Allowed | Include license notice. |
| `scipy` | BSD-3-Clause | Allowed | Include license notice. |
| `Pillow` | HPND (MIT-like) | Allowed | Include license notice. |
| `tifffile` | BSD-3-Clause | Allowed | Include license notice. |
| `opencv-contrib-python` | Apache 2.0 | Allowed | Include Apache 2.0 license notice. |
| `mediapipe` | Apache 2.0 | Allowed | Include Apache 2.0 license notice. |
| `onnxruntime-directml` | MIT | Allowed | Include MIT license notice. |

All license files are automatically bundled into `THIRD_PARTY_LICENSES/` by `scripts/package.py`.

---

## 2. Bundled Offline Vision Models (Included inside `hvh/assets/models/`)

| Model | Upstream Source | License | Commercial Use |
|---|---|---|---|
| `face_detection_yunet_2023mar.onnx` | OpenCV Zoo (YuNet) | MIT | Allowed |
| `face_landmarker.task` | Google MediaPipe | Apache 2.0 | Allowed |
| `selfie_multiclass.tflite` | Google MediaPipe | Apache 2.0 | Allowed |

---

## 3. Optional User-Downloaded ONNX AI Packs (NOT Bundled in Installer)

These weights are **never shipped inside `HvH_Photo_Studio_v4.5.0_Windows.zip`**; users optionally download or import `.onnx` files locally via `AI Packs & GPU Manager`.

| Pack ID | Model | License | Commercial Status & Action |
|---|---|---|---|
| `ai_denoise` | NAFNet-SIDD (`megvii-research/NAFNet`) | **MIT License** | Commercial-safe. Keep attribution in docs & UI. |
| `ai_matting` | MODNet (`ZHKKKe/MODNet`) | **Apache License 2.0** | Commercial-safe. Keep Apache 2.0 notice. |
| `ai_inpaint` | LaMa (`advimman/lama`) | **Apache License 2.0** | Commercial-safe. Keep Apache 2.0 notice. |
| `ai_sky` | SegFormer MiT-B2 (`Realcat/skywater_seg`) | **MIT (community repo)** — ⚠️ **Upstream `NVlabs/SegFormer` backbone carries Non-Commercial Research terms** | **Action required before bundling:** Keep `ai_sky` strictly as an **optional user-supplied / third-party download**. Never bundle `hvh_sky.onnx` inside paid commercial installers. For built-in commercial sky replacement, keep the classical/guided sky segmentation engine (100% commercial-clean) or retrain/swap to an Apache-2.0 / MIT backbone (e.g., `MobileNetV3` / `ConvNeXt` / `Mask2Former`-Apache2). |

---

## 4. Recommended Pre-Launch Business Checklist

1. **Private Source Split**: Keep full Python source code in a **Private** repository (`hoanghung2804/HvH-Photo-Studio`); publish only compiled installers, `update-manifest.json`, and landing page in the **Public** repo (`hoanghung2804/HvH-Photo-Studio-Releases`).
2. **Code Signing**: Sign `HvH_Photo_Studio.exe` and the Inno Setup wizard using an Authenticode certificate (`scripts/sign_release.ps1`) to eliminate Windows SmartScreen warnings.
3. **Offline Ed25519 Licensing**: Keep the Ed25519 private signing seed (`HVH_LICENSE_PRIVATE_KEY`) strictly offline / in server secrets (e.g., Cloudflare Worker or Lemon Squeezy webhook). Never commit the private seed to Git.
4. **Replace `ai_sky` if ever bundling**: Before shipping sky ONNX weights inside a paid installer, replace SegFormer MiT-B2 with a clean Apache 2.0 / MIT architecture.
