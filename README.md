<div align="center">

# <img src="docs/brand-mark.png" width="30" alt=""> Qi Guo

**Machine Learning for Physical & Clinical Systems · 让 AI 走进真实的物理世界**

*Doctoral Student in Electronic Information @ SUSTech · MSc Statistics & Computational Finance @ York*

[![Academic Homepage](https://img.shields.io/badge/Academic_Homepage-climbhilltmr.github.io-205b6d?style=flat-square)](https://climbhilltmr.github.io/)
[![Publications](https://img.shields.io/badge/Publications-Selected_Papers_&_BibTeX-3e6965?style=flat-square)](https://climbhilltmr.github.io/#publications)
[![Projects](https://img.shields.io/badge/Projects-Open_Source_&_Private_R&D-506872?style=flat-square)](https://climbhilltmr.github.io/#projects)
[![Email](https://img.shields.io/badge/Email-qig@muse.ai-765e4c?style=flat-square)](mailto:qig@muse.ai)

</div>

---

### Research Focus · 研究方向

| Domain | Focus |
| :--- | :--- |
| **◎ Intelligent Sensing** | Temperature-modulated MEMS gas sensor arrays, physics-informed deep learning, and long-term drift recovery.<br>*气体传感阵列、温度调制、物理引导深度学习与长期漂移恢复* |
| **▧ Semiconductors & Physical Modeling** | Physical modeling, numerical computing, and statistical methods to study semiconductor manufacturing, spanning inkjet UV-NIL (<img src="docs/project-mask.png" width="190" height="14" alt="已隐去 / Redacted">) and physics-informed Bayesian optimization for dry etching.<br>*半导体工艺与物理建模：研究如何用物理建模、数值计算与统计方法分析半导体制造过程，聚焦喷墨 UV-NIL（<img src="docs/project-mask.png" width="165" height="14" alt="已隐去 / Redacted">）与干法刻蚀物理引导优化。* |
| **⌁ Clinical Machine Learning** | Longitudinal modeling of hemodialysis instability under strict temporal causality, PROBAST+AI auditability, and multicenter validation.<br>*血液透析血流动力学不稳定性纵向建模、时间因果边界、PROBAST+AI 溯源审计与多中心外部验证* |
| **⠿ Microfluidic & Research Systems** | Droplet computer vision (YOLO / SAM), morphological metrology, collision-free path planning, and verifiable research software.<br>*数字微流控液滴视觉检测、形态分割、防冲突路径规划与可验证科研软件系统* |

### Open-Source Tools & Libraries · 开源工具与库

- **[InkWave](https://github.com/ClimbHillTmr/inkwave)** (`v0.2.0` · [Live Workbench](https://climbhilltmr.github.io/inkwave/)) — Clean-room open-source piezo inkjet waveform workbench ("WaveDrom for Piezo Inkjet"): bidirectional JSON5 & draggable canvas editing, dual Bogy–Talke 1D / Helmholtz LEM physics engines, DRC linter, Web Worker sweep/CSV calibration, and watermark-free SVG/PDF/PNG/SPICE/AWG exports (`@inkwave/core`, `@inkwave/cli`).
- **[windows-rig-mcp](https://github.com/ClimbHillTmr/windows-rig-mcp)** — Self-hosted MCP server for Windows test rigs over Tailscale or LAN/VPN (`-NoTailscale`), featuring one-click setup with `rig1:` connect codes, Tier 1–3 permissions (read-only default, separated `-SandboxRoot`), `Doctor.cmd` diagnostics, rollback-safe upgrades, and a native operator panel.
- **[Medical Research Harness](https://github.com/ClimbHillTmr/Helper_for_Assessing_Risk_of_Bias_PROBAST)** (`v0.2.0`) — Zero-dependency Python 3.10+ CLI toolkit (`mrh`) and coding-agent skill for PROBAST / PROBAST+AI protocol locking, cohort/fold leakage auditing, fit reconciliation, static code inspection, and JATS XML evidence indexing.
- **[dot-hermes-control](https://github.com/ClimbHillTmr/dot-hermes-control)** — Agent skill and bridge interface specification for auditable remote task orchestration with Hermes via authorized server task environments.

### Private / 私有研发项目 · Inkjet UV-NIL & Semiconductor Etching

> Currently **private** repositories (no public URLs). For collaboration or technical discussion, email **[qig@muse.ai](mailto:qig@muse.ai?subject=Technical%20Inquiry%20-%20NIL%20%2F%20Semiconductor%20R%26D)**.

- **Inkjet UV-NIL Full-Stack (6 Private Repos)**: <img src="docs/project-mask.png" width="118" height="14" alt="仓库名称已隐去 / Repository name redacted"> (<img src="docs/project-mask.png" width="145" height="14" alt="项目概述已隐去 / Project summary redacted">), <img src="docs/project-mask.png" width="58" height="14" alt="仓库名称已隐去 / Repository name redacted"> (<img src="docs/project-mask.png" width="146" height="14" alt="项目概述已隐去 / Project summary redacted">), <img src="docs/project-mask.png" width="80" height="14" alt="仓库名称已隐去 / Repository name redacted"> (<img src="docs/project-mask.png" width="158" height="14" alt="项目概述已隐去 / Project summary redacted">), <img src="docs/project-mask.png" width="103" height="14" alt="仓库名称已隐去 / Repository name redacted"> (<img src="docs/project-mask.png" width="133" height="14" alt="项目概述已隐去 / Project summary redacted">), <img src="docs/project-mask.png" width="105" height="14" alt="仓库名称已隐去 / Repository name redacted"> (<img src="docs/project-mask.png" width="134" height="14" alt="项目概述已隐去 / Project summary redacted">), <img src="docs/project-mask.png" width="110" height="14" alt="仓库名称已隐去 / Repository name redacted"> (<img src="docs/project-mask.png" width="150" height="14" alt="项目概述已隐去 / Project summary redacted">).
- **Semiconductor Dry Etching (2 Private Repos)**: <img src="docs/project-mask.png" width="102" height="14" alt="仓库名称已隐去 / Repository name redacted"> (<img src="docs/project-mask.png" width="148" height="14" alt="项目概述已隐去 / Project summary redacted">) and <img src="docs/project-mask.png" width="130" height="14" alt="仓库名称已隐去 / Repository name redacted"> (<img src="docs/project-mask.png" width="150" height="14" alt="项目概述已隐去 / Project summary redacted">).

### Local Preview & Verification · 本地预览与校验

This repository serves the static bilingual homepage directly from [`docs/`](docs/) on GitHub Pages.

```bash
# Syntax-check client scripts
node --check docs/app.js && node --check docs/citations.js

# Preview locally
python3 -m http.server 8000 --directory docs
```

---

<div align="center">
  <sub><b>Stay curious. Follow the evidence.</b> · 保持好奇，尊重证据。</sub>
</div>
