(() => {
  'use strict';
  let language = window.location.hostname.endsWith('.chatgpt.site') ? 'en' : 'zh';
  let topic = 'all';
  let toastTimer = null;
  let solarTimer = null;
  let themeMode = document.documentElement.dataset.themeMode || 'auto';

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const rows = $$('.paper-row');
  const search = $('#paper-search');
  const toast = $('#toast');
  const themeBtn = $('#theme-toggle');
  const themeIcon = $('#theme-icon');
  const themeLabel = $('#theme-label');
  const themeBadge = $('#theme-badge');

  const SUN_SVG =
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77"/></svg>';
  const MOON_SVG =
    '<svg viewBox="0 0 24 24"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/></svg>';

  const projects = {
    droplet: {
      eyebrow: 'DIGITAL MICROFLUIDICS · VISION & PLANNING',
      zh: {
        title: '液滴微流控芯片实验平台',
        paragraphs: [
          '面向数字微流控（DMF）自动化实验，构建集液滴视觉感知、形态定量分析与多液滴协同路径规划于一体的科研软件平台。'
        ],
        bullets: [
          '实时检测与分割：结合 YOLO 目标检测与 SAM 分割模型，识别电极阵列上的多液滴位置与边界。',
          '形态与体积估计：基于 OpenCV 亚像素轮廓分析，追踪液滴形变、接触角变化与分裂/合并状态。',
          '防冲突路径规划：在离散电极网格上引入时空约束搜索，生成多液滴并行调度的无碰撞控制序列。'
        ],
        note: '我担任软件与算法团队负责人，完成了首期软件交付。'
      },
      en: {
        title: 'Droplet Microfluidic Chip Platform',
        paragraphs: [
          'A research software platform integrating visual perception, quantitative morphological analysis, and multi-droplet path planning for automated digital microfluidic (DMF) experiments.'
        ],
        bullets: [
          'Detection & segmentation: Combines YOLO object detection and SAM segmentation to localize droplets across electrode arrays.',
          'Morphological metrology: Uses OpenCV contour analysis to track droplet deformation, splitting, merging, and volume.',
          'Collision-free routing: Spatio-temporal grid search for safe, parallel multi-droplet scheduling.'
        ],
        note: 'I led the software and algorithms team and delivered the first phase of the software.'
      }
    },
    him: {
      eyebrow: 'CLINICAL MACHINE LEARNING · LONGITUDINAL MODELING',
      zh: {
        title: '透析血流动力学不稳定性研究',
        paragraphs: [
          '围绕维持性血液透析中的血流动力学不稳定性（如透析中低血压 IDH），系统评估患者既往已完成的纵向治疗历史是否提供超越当次基线状态的增量预测信息。'
        ],
        bullets: [
          '严格时间因果边界：仅使用目标透析开始前已完整结束的历史记录，杜绝任何未来信息或同次治疗后段信号泄漏。',
          '患者级独立划分：所有模型训练、超参数选择与外部验证均严格按患者 ID 隔离。',
          '增量价值量化：在最强当次基线模型之上，通过多中心队列验证历史序列特征的可迁移性与稳健性。'
        ],
        note: '学术声明：本研究聚焦于纵向预测信息的统计评价，不据此推断生理记忆机制或直接因果效应。'
      },
      en: {
        title: 'Hemodialysis Instability Modeling',
        paragraphs: [
          'Systematically evaluating whether completed longitudinal dialysis histories provide incremental predictive information for subsequent intradialytic hemodynamic instability beyond the latest pre-treatment baseline.'
        ],
        bullets: [
          'Strict temporal causality: Uses only fully completed prior sessions without lookahead or intra-session leakage.',
          'Patient-level isolation: Enforces zero patient overlap across training, validation, and multicenter test cohorts.',
          'Incremental evaluation: Quantifies predictive gain over strong single-session baselines across independent clinical centers.'
        ],
        note: 'Protocol note: Evaluates statistical predictive information; physiological memory or causal effects are not inferred.'
      }
    },
    inkwave: {
      eyebrow: 'CLEAN-ROOM OPEN SOURCE · PIEZO INKJET WORKBENCH',
      zh: {
        title: 'InkWave（压电喷墨波形工作台）',
        paragraphs: [
          '定位“压电喷墨界的 WaveDrom”的 Clean-Room 开源交互式波形工作台（v0.2.0），面向纳米压印、印刷电子、生物打印与教学场景，提供零后端在线浏览器应用与零 DOM TypeScript 内核。'
        ],
        bullets: [
          '双范式与双向联动编辑：同轴支持连续梯形波（pwl + GL0..GLk 灰阶叠图）与通用共享壁差分（shared-wall），结合 CodeMirror 6 JSON5 源码与画布直接拖拽编辑。',
          '双精度物理仿真与实验拟合：内置 Bogy–Talke (1984) 1D 声学反射与 Helmholtz LEM (RK4) 引擎，支持 Web Worker 1D/2D 扫参热图与客户端示波器 CSV 参数拟合。',
          'DRC 规则检查与出版级矢量导出：检查电压限幅、压摆率、回零、并发跳变与分相 f_max；通过 @inkwave/cli 零浏览器依赖导出 SVG、300/600 DPI PNG、PDF、SPICE PWL、AWG 及 Python 脚本。'
        ],
        note: 'Clean-Room 与安全边界：MIT 开源许可，仅实现公开教科书范式，不含任何厂商私有协议或实验参数；在线工作台部署于 climbhilltmr.github.io/inkwave/。'
      },
      en: {
        title: 'InkWave (Piezo Inkjet Waveform Workbench)',
        paragraphs: [
          'A clean-room open-source "WaveDrom for Piezo Inkjet" workbench (v0.2.0) built for academic research, NIL pre-lab simulation, and publication figure authoring—running completely client-side on GitHub Pages with a zero-DOM TypeScript core.'
        ],
        bullets: [
          'Dual paradigms & bidirectional editing: Unifies continuous PWL trapezoids (with GL0..GLk grayscale overlay) and generic shared-wall differential waveforms across a comment-preserving JSON5 editor and draggable canvas.',
          'Dual float64 physics & calibration: Simulates Bogy–Talke (1984) 1D acoustic reflections and Helmholtz LEM (RK4), paired with Web Worker 1D/2D sweep heatmaps and client-side scope CSV calibration.',
          'DRC linter & open publication exports: Checks voltage/slew limits, return-to-baseline, concurrent edges, and f_max; exports watermark-free SVG, 300/600 DPI PNG, vector PDF, SPICE PWL, AWG, and Python scripts via @inkwave/cli.'
        ],
        note: 'Clean-room & safety notice: MIT licensed, implementing generic textbook physical paradigms with zero proprietary vendor protocols; live demo at climbhilltmr.github.io/inkwave/.'
      }
    },
    windowsRig: {
      eyebrow: 'SELF-HOSTED MCP · WINDOWS TEST RIGS',
      zh: {
        title: 'windows-rig-mcp',
        paragraphs: [
          '面向 Windows 测试真机与实验室设备的自托管 Model Context Protocol (MCP) 网关，让 Codex 或 Claude Code 通过 Tailscale 或局域网/VPN 私网安全查看真机状态、进程与文件。'
        ],
        bullets: [
          '一键部署与连接码接入：提供 Setup-Host.cmd、Setup-Client.cmd 与 Doctor.cmd 分层诊断，支持一行 rig1: 连接码或 rig-connection.json 快速配对，并支持 -NoTailscale 局域网/VPN 部署。',
          '三级权限与分离沙箱策略：默认以 Tier 1 只读模式启动（6 个只读工具）；Tier 2/3 需显式指定独立 -SandboxRoot，不将部署目录默认设为沙箱，Tier 3 需额外 -AllowTier3 授权。',
          '统一任务与无损回滚升级：围绕 deployment.json 与单一 rig-gateway 任务构建，支持带备份与失败自动回滚的就地升级，以及显示版本、会话身份和运行清单的真机操作面板。'
        ],
        note: 'MIT 开源许可，提供带 SHA-256 校验摘要的 Windows 发布包（GitHub Releases）。'
      },
      en: {
        title: 'windows-rig-mcp',
        paragraphs: [
          'A self-hosted Model Context Protocol (MCP) server for Windows test rigs and laboratory hosts, connecting Codex or Claude Code over Tailscale or LAN/VPN to inspect host status, processes, and files.'
        ],
        bullets: [
          'One-click setup & rig1: connect codes: Setup-Host.cmd, Setup-Client.cmd, and Doctor.cmd layered diagnostics support one-line rig1: connect codes, rig-connection.json, and -NoTailscale LAN/VPN binding.',
          'Tiered permissions & separated sandbox policy: Launches in Tier 1 read-only mode (6 tools); Tier 2/3 require explicit -SandboxRoot separation (plus -AllowTier3 for command execution and keyboard input).',
          'Unified task & rollback-safe upgrades: Managed via deployment.json and a single rig-gateway scheduled task with automatic backup/rollback on upgrade failures, runtime manifests, and a native operator panel.'
        ],
        note: 'MIT licensed with signed SHA-256 Windows release bundles on GitHub Releases.'
      }
    },
    mrh: {
      eyebrow: 'PROBAST / PROBAST+AI · ZERO-DEPENDENCY CLI',
      zh: {
        title: 'Medical Research Harness (mrh)',
        paragraphs: [
          '仅依赖 Python 3.10+ 标准库的开源命令行工具与编程智能体技能（v0.2.0），面向临床预测模型研究中的方法学溯源与偏倚风险审计，适合医院及生物统计离线环境部署。'
        ],
        bullets: [
          '确定性泄漏审计：基于本地元数据清单（rows.csv / folds.csv / fits.csv）检测患者跨划分重叠、时间前视泄漏与折外预处理拟合。',
          '计划与执行对账：对比研究协议预注册的拟合权限与运行时执行日志，防止选择性汇报失败或阴性实验。',
          '静态代码与文献证据：提供只读多语言静态代码检查与坐标锁定的 JATS XML 证据索引，保留不可绕过的人工科学审查边界。'
        ],
        note: '隐私与边界声明：仅处理本地行级元数据清单与 SHA-256 摘要，不读取原始患者特征表；通过软件卫生检查不代表临床有效性审批。'
      },
      en: {
        title: 'Medical Research Harness (mrh)',
        paragraphs: [
          'An open-source, zero-dependency Python 3.10+ CLI toolkit and coding-agent skill (v0.2.0) for methodological provenance and PROBAST / PROBAST+AI risk-of-bias auditing in air-gapped clinical and biostatistics environments.'
        ],
        bullets: [
          'Deterministic leakage auditing: Inspects local metadata manifests (rows.csv, folds.csv, fits.csv) for patient-level overlap, temporal lookahead, and out-of-fold preprocessing leakage.',
          'Planned-vs.-executed reconciliation: Reconciles pre-execution protocol permissions against runtime logs and multi-run registries to prevent selective reporting.',
          'Static inspection & JATS XML indexing: Includes read-only multi-language static code auditing and coordinate-locked JATS XML evidence indexing with non-bypassable human-in-the-loop gates.'
        ],
        note: 'Privacy & epistemic boundary: Operates strictly on local metadata manifests and SHA-256 digests without ingesting raw patient feature tables; software hygiene never substitutes for clinical validity approval.'
      }
    }
  };

  function getSolarState(date = new Date()) {
    if (typeof window.__COMPUTE_SOLAR__ === 'function') {
      return window.__COMPUTE_SOLAR__(date);
    }
    const nowMin = date.getHours() * 60 + date.getMinutes();
    return {
      sunriseMin: 390,
      sunsetMin: 1080,
      sunriseStr: '06:30',
      sunsetStr: '18:00',
      nowMin,
      isDaytime: nowMin >= 390 && nowMin < 1080
    };
  }

  function applyTheme(mode, notify = false) {
    themeMode = mode;
    const solar = getSolarState(new Date());
    const resolved = mode === 'auto' ? (solar.isDaytime ? 'light' : 'dark') : mode;
    const isDark = resolved === 'dark';

    const root = document.documentElement;
    root.dataset.theme = resolved;
    root.dataset.themeMode = mode;

    const csMeta = document.querySelector('meta[name="color-scheme"]');
    if (csMeta) csMeta.content = resolved;

    const tcMeta = document.getElementById('meta-theme-color');
    if (tcMeta) tcMeta.content = isDark ? '#11262e' : '#edf3f4';

    try {
      if (mode === 'auto') {
        localStorage.removeItem('qi-theme-mode');
      } else {
        localStorage.setItem('qi-theme-mode', mode);
      }
    } catch {}

    if (themeIcon) {
      themeIcon.innerHTML = isDark ? MOON_SVG : SUN_SVG;
    }

    if (themeLabel) {
      themeLabel.textContent =
        language === 'zh' ? (isDark ? '夜间' : '日间') : isDark ? 'Night' : 'Day';
    }

    if (themeBadge) {
      themeBadge.textContent = mode === 'auto' ? 'AUTO' : isDark ? 'NIGHT' : 'DAY';
    }

    const statusZh =
      mode === 'auto'
        ? `自动昼夜 · 今日日出 ${solar.sunriseStr} / 日落 ${solar.sunsetStr}（当前：${isDark ? '夜间模式' : '日间模式'}）`
        : `手动固定：${isDark ? '夜间模式' : '日间模式'}（点击切换，今日日落 ${solar.sunsetStr}）`;
    const statusEn =
      mode === 'auto'
        ? `Auto Solar · Sunrise ${solar.sunriseStr} / Sunset ${solar.sunsetStr} (Current: ${isDark ? 'Night' : 'Day'})`
        : `Pinned: ${isDark ? 'Night mode' : 'Day mode'} (Click to switch, Sunset ${solar.sunsetStr})`;

    if (themeBtn) {
      themeBtn.title = language === 'zh' ? statusZh : statusEn;
      themeBtn.setAttribute('aria-label', language === 'zh' ? statusZh : statusEn);
    }

    if (notify) {
      const msgZh =
        mode === 'auto'
          ? `已开启日出日落自动切换（日出 ${solar.sunriseStr} · 日落 ${solar.sunsetStr}）`
          : `已切换到${isDark ? '夜间' : '日间'}模式`;
      const msgEn =
        mode === 'auto'
          ? `Auto sunrise/sunset enabled (${solar.sunriseStr} – ${solar.sunsetStr})`
          : `Switched to ${isDark ? 'night' : 'day'} theme`;
      showToast(language === 'zh' ? msgZh : msgEn);
    }

    scheduleSolarCheck();
  }

  function scheduleSolarCheck() {
    clearTimeout(solarTimer);
    if (themeMode !== 'auto') return;
    const now = new Date();
    const solar = getSolarState(now);
    let minutesUntilNextChange;
    if (solar.nowMin < solar.sunriseMin) {
      minutesUntilNextChange = solar.sunriseMin - solar.nowMin;
    } else if (solar.nowMin < solar.sunsetMin) {
      minutesUntilNextChange = solar.sunsetMin - solar.nowMin;
    } else {
      minutesUntilNextChange = 1440 - solar.nowMin + solar.sunriseMin;
    }
    const delayMs = Math.max(30000, minutesUntilNextChange * 60000 - now.getSeconds() * 1000 + 1500);
    solarTimer = setTimeout(() => {
      if (themeMode === 'auto') {
        applyTheme('auto', false);
      }
    }, Math.min(delayMs, 3600000));
  }

  function cycleThemeMode() {
    const solar = getSolarState(new Date());
    const autoResolved = solar.isDaytime ? 'light' : 'dark';
    const oppositeOfAuto = autoResolved === 'light' ? 'dark' : 'light';
    let nextMode;
    if (themeMode === 'auto') {
      nextMode = oppositeOfAuto;
    } else if (themeMode === oppositeOfAuto) {
      nextMode = autoResolved;
    } else {
      nextMode = 'auto';
    }
    applyTheme(nextMode, true);
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function filterPapers() {
    const terms = search.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    rows.forEach((row) => {
      const text = row.textContent.toLocaleLowerCase();
      const matchesTopic = topic === 'all' || row.dataset.topic === topic;
      const matchesSearch = terms.every((term) => text.includes(term));
      row.hidden = !(matchesTopic && matchesSearch);
      if (!row.hidden) count++;
    });
    $('#paper-empty').hidden = count !== 0;
    $('#paper-count').textContent =
      language === 'zh' ? `当前显示 ${count} 篇论文` : `Showing ${count} ${count === 1 ? 'paper' : 'papers'}`;
  }

  function closeMenu() {
    const nav = $('#nav');
    const menu = $('#menu');
    if (nav) nav.classList.remove('open');
    if (menu) menu.setAttribute('aria-expanded', 'false');
  }

  function setLanguage(next) {
    language = next;
    document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
    document.title = next === 'zh' ? 'Qi Guo · AI 与真实世界' : 'Qi Guo · AI for the Physical World';
    document.body.classList.toggle('en', next === 'en');
    $$('[data-zh][data-en]').forEach((el) => {
      el.textContent = el.dataset[next];
    });
    search.placeholder = search.dataset[next === 'zh' ? 'placeholderZh' : 'placeholderEn'];
    $('#language').textContent = next === 'zh' ? 'EN' : '中文';
    $('#language').setAttribute('aria-label', next === 'zh' ? 'Switch to English' : '切换为中文');
    $('#menu').setAttribute('aria-label', next === 'zh' ? '切换导航' : 'Toggle navigation');
    $$('.close-dialog').forEach((el) => el.setAttribute('aria-label', next === 'zh' ? '关闭' : 'Close'));
    $('#copy-status').textContent = '';
    filterPapers();
    applyTheme(themeMode, false);
  }

  async function copyCitationText(key, triggerButton) {
    const bib = window.PUBLICATION_CITATIONS && window.PUBLICATION_CITATIONS[key];
    if (!bib) return;
    try {
      await navigator.clipboard.writeText(bib);
      const msg = language === 'zh' ? '已复制 BibTeX 引用' : 'BibTeX citation copied';
      showToast(msg);
      if (triggerButton) {
        const original = triggerButton.textContent;
        triggerButton.textContent = language === 'zh' ? '已复制 ✓' : 'Copied ✓';
        setTimeout(() => {
          triggerButton.textContent = triggerButton.dataset[language] || original;
        }, 1600);
      }
    } catch {
      $('#citation-text').value = bib;
      $('#copy-status').textContent =
        language === 'zh' ? '请使用 Ctrl/Cmd+C 手动复制' : 'Press Ctrl/Cmd+C to copy manually';
      $('#citation-dialog').showModal();
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', cycleThemeMode);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && themeMode === 'auto') {
      applyTheme('auto', false);
    }
  });

  window.addEventListener('storage', (event) => {
    if (event.key === 'qi-theme-mode') {
      const next = event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : 'auto';
      applyTheme(next, false);
    }
  });

  $('#language').addEventListener('click', () => setLanguage(language === 'zh' ? 'en' : 'zh'));

  $('#menu').addEventListener('click', () => {
    const opened = $('#nav').classList.toggle('open');
    $('#menu').setAttribute('aria-expanded', String(opened));
  });

  $$('#nav a').forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('click', (event) => {
    const nav = $('#nav');
    const menu = $('#menu');
    if (nav && nav.classList.contains('open') && !nav.contains(event.target) && !menu.contains(event.target)) {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 680) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
    if (event.key === '/' && document.activeElement !== search && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
      event.preventDefault();
      search.focus();
    }
  });

  $$('.filter').forEach((button) =>
    button.addEventListener('click', () => {
      topic = button.dataset.filter;
      $$('.filter').forEach((el) => {
        el.classList.toggle('active', el === button);
        el.setAttribute('aria-pressed', String(el === button));
      });
      filterPapers();
    })
  );

  search.addEventListener('input', filterPapers);

  $$('.cite').forEach((button) =>
    button.addEventListener('click', () => {
      $('#citation-text').value = window.PUBLICATION_CITATIONS[button.dataset.cite];
      $('#copy-status').textContent = '';
      $('#citation-dialog').showModal();
    })
  );

  $$('[data-copy-cite]').forEach((button) =>
    button.addEventListener('click', () => {
      copyCitationText(button.dataset.copyCite, button);
    })
  );

  $('#copy-citation').addEventListener('click', async () => {
    const field = $('#citation-text');
    try {
      await navigator.clipboard.writeText(field.value);
      const msg = language === 'zh' ? '已复制到剪贴板 ✓' : 'Copied to clipboard ✓';
      $('#copy-status').textContent = msg;
      showToast(msg);
    } catch {
      field.focus();
      field.select();
      $('#copy-status').textContent =
        language === 'zh' ? '引用已选中，请手动复制。' : 'Citation selected. Copy it manually.';
    }
  });

  $$('[data-project]').forEach((button) =>
    button.addEventListener('click', () => {
      const proj = projects[button.dataset.project];
      if (!proj) return;
      const data = proj[language];
      $('#project-eyebrow').textContent = proj.eyebrow;
      $('#project-title').textContent = data.title;
      const nodes = [];
      data.paragraphs.forEach((text) => {
        const p = document.createElement('p');
        p.textContent = text;
        nodes.push(p);
      });
      if (data.bullets && data.bullets.length) {
        const ul = document.createElement('ul');
        data.bullets.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          ul.appendChild(li);
        });
        nodes.push(ul);
      }
      if (data.note) {
        const note = document.createElement('div');
        note.className = 'detail-note';
        note.textContent = data.note;
        nodes.push(note);
      }
      $('#project-detail').replaceChildren(...nodes);
      $('#project-dialog').showModal();
    })
  );

  $$('.close-dialog').forEach((button) =>
    button.addEventListener('click', () => button.closest('dialog').close())
  );

  $$('dialog').forEach((dialog) =>
    dialog.addEventListener('click', (event) => {
      const rect = dialog.getBoundingClientRect();
      if (
        event.target === dialog &&
        (event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom)
      ) {
        dialog.close();
      }
    })
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            $$('#nav a').forEach((link) =>
              link.classList.toggle('active', link.hash === `#${entry.target.id}`)
            );
          }
        }),
      { rootMargin: '-15% 0px -65% 0px' }
    );
    $$('main section[id]').forEach((section) => observer.observe(section));
  }

  const siteHeader = $('.site-header');
  if (siteHeader) {
    const syncHeaderShadow = () => {
      siteHeader.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', syncHeaderShadow, { passive: true });
    syncHeaderShadow();
  }

  setLanguage(language);
})();
