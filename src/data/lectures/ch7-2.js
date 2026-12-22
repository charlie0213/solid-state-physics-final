export default {
  id: 'ch7-2',
  code: 'CH7-2',
  chapter: 7,
  title: '近自由電子模型與能隙的起源（Bragg 反射與駐波）',
  date: '2026-12-03',
  duration: '48:12',
  youtubeId: '6gLbFHRSsZc',
  youtubeUrl: 'https://www.youtube.com/watch?v=6gLbFHRSsZc',
  overview:
    '本集正式進入第七章「Energy Bands（能帶）」，開場先點出全章核心結論：晶體中電子波的布拉格反射（Bragg reflection）是能隙（energy gap, E_g）產生的根本原因，無論金屬、半導體或絕緣體皆存在能隙。接著對比自由電子拋物線色散與近自由電子在第一布里淵區邊界 k = ±π/a 打開禁帶的行為；再從邊界處形成駐波出發，推導同相 ψ(+) ∝ cos(πx/a) 與反相 ψ(-) ∝ sin(πx/a) 兩組機率密度在週期離子實位能 U(x) 上的空間分布差異，並以一階微擾積分算出 E_g = U（特別勘誤課本忽略的負號）。最後以金表面 Au(111) 理論能帶圖說明金屬在特定 k 點同樣存在能隙，並重溫一維布拉格條件 k = ±G/2 = ±nπ/a。',
  examHighlights: [
    {
      tag: '全章核心結論',
      title: '能隙（energy gap）的根本成因是電子波的 Bragg 反射',
      detail: 'Bragg reflection of electron waves in crystals is the cause of energy gaps. 只要是具有週期性的晶體（不論金屬、半導體或絕緣體），都一定會出現能隙。',
      timestamp: '01:38',
      seconds: 98,
    },
    {
      tag: '必考觀念',
      title: '能帶色散曲線必須垂直於布里淵區邊界',
      detail: '在 k = ±π/a 的第一布里淵區邊界上，E_k vs. k 曲線不是尖銳折斷，而是必須垂直於邊界線（即斜率 ∂E/∂k = 0，群速度為零）。老師提醒此結論極為重要，若想深入理解證明可向張泰榕教授團隊請教。',
      timestamp: '11:46',
      seconds: 706,
    },
    {
      tag: '必考推導',
      title: 'k = ±π/a 處電子波為駐波，而非單一平面波',
      detail: '在區邊界處波函數不是 outgoing wave exp(iπx/a) 或 incoming wave exp(-iπx/a)，而是兩者的同相與反相疊加：ψ(+) = 2cos(πx/a) 與 ψ(-) = 2i sin(πx/a)（課本 Eq. (5)）。',
      timestamp: '15:50',
      seconds: 950,
    },
    {
      tag: '課本勘誤',
      title: 'Kittel 課本在能隙積分推導中漏寫負號與減項順序錯誤',
      detail: '老師強調兩處勘誤：(1) 週期位能必須寫為 U(x) = -U cos(2πx/a)（U > 0），因為 x = 0 離子實處位能是負的極小值，課本漏了負號；(2) E_g = E(ψ(-)) - E(ψ(+)) 的積分應為 ∫ dx U(x) [|ψ(-)|² - |ψ(+)|²]，課本寫成 |ψ(+)|² - |ψ(-)|² 是錯的。',
      timestamp: '37:05',
      seconds: 2225,
    },
    {
      tag: '關鍵結果',
      title: 'E_g = U：能隙大小等於晶體週期位能的振幅分量',
      detail: '在 U(x) = -U cos(2πx/a) 的簡單近似下，一階微擾算出的能隙正好等於 U（a component of the crystal potential）。金屬與絕緣體的差別不在「有沒有能隙」，而在於「費米能階 E_F 是否落在能隙之內」。',
      timestamp: '41:59',
      seconds: 2519,
    },
    {
      tag: '實例與預告',
      title: '金屬 Au(111) 在區中心仍有能隙；下節續講長推導',
      detail: '老師展示與成大物理張泰榕教授討論的 Au(111) 理論能帶圖：雖然金是金屬，但在 Γ 點（zone center）仍有一塊沒有電子態的空白能隙，只因離開 Γ 點後仍有許多能帶穿過 E_F 才保持導電。最後老師提醒下一段推導較長，且因多數同學下一節有考試而先告一段落。',
      timestamp: '45:45',
      seconds: 2745,
    },
  ],
  sections: [
    {
      id: 'ch7-2-s1',
      title: '第七章核心結論：自由電子拋物線 vs. 晶體近自由電子能帶',
      timestampStart: '00:00',
      timestampEnd: '12:43',
      plainExplanation: [
        '老師一開場就把第七章最重要的結論用紅框寫在黑板上：**晶體中電子波的布拉格反射（Bragg reflection of electron waves），就是能隙（energy gap）產生的根本原因。** 不管材料是金屬（metal）、半導體（semiconductor）還是絕緣體（insulator），只要原子排列成週期性晶體，能隙就必然存在。',
        '先回顧前一天學過的「完全自由電子（free electrons）」。在三維空間中，自由電子的能量與波向量 $k$ 滿足 $E_k = \\frac{\\hbar^2}{2m}(k_x^2 + k_y^2 + k_z^2)$。老師特別提醒，$k$ 在固態物理課本與論文裡常有三種名字，其實指的都是同一件事：**wave vector（波向量）**、**momentum space（動量空間，因為 $p = \\hbar k$）**，以及 **reciprocal space（倒空間，因為 $k = 2\\pi/\\lambda$，長度單位在分母）**。雖然名稱混用，但必須盡快習慣。',
        '因為 $E_k \\propto k^2$，自由電子的能量色散曲線（energy dispersion）是一條**連續且可以向上延伸到無限大**的拋物線（parabola），沒有任何禁區。',
        '但當我們把電子放進晶體中（課本稱作 **nearly free electrons in a crystal**，近自由電子模型），情況就變了。在第一布里淵區邊界（first Brillouin zone boundary）$k = \\pm \\pi/a$ 的地方，原本連續的拋物線會「斷開」，形成一段不允許電子擁有的能量區間，稱為 **forbidden region（禁帶）**，其寬度就是**能隙 $E_g$**。下方的曲線是第一允許能帶（1st allowed band），上方曲線是第二允許能帶（2nd allowed band）。',
        '還有一個非常容易被畫錯的細節：在 $k = \\pm \\pi/a$ 這兩條布里淵區邊界線上，能帶曲線**必須垂直於邊界（perpendicular to the zone boundary）**，也就是切線必須是水平的（斜率 $\\partial E/\\partial k = 0$），絕不是原本拋物線的斜角。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '全章核心結論（紅框重點）',
          text: '**Bragg reflection of electron waves in crystals is the cause of energy gaps.**\n無論系統是金屬、半導體或絕緣體，只要是週期性晶體，一定會產生能隙 $E_g$。',
        },
        {
          type: 'equation',
          label: '自由電子能量色散關係（3D）',
          latex: 'E_k = \\frac{\\hbar^2}{2m}\\left(k_x^2 + k_y^2 + k_z^2\\right)',
          note: 'k 同時稱為：wave vector（波向量）、momentum space（動量空間，p = ℏk）、reciprocal space（倒空間，k = 2π/λ）。',
        },
        {
          type: 'diagram',
          label: '自由電子 vs. 晶體近自由電子能帶圖（E_k vs. k）',
          svg: `<svg viewBox="0 0 640 280" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-72-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <pattern id="hatch-gap" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#ca8a04" stroke-width="1.6" stroke-opacity="0.65"/>
    </pattern>
  </defs>
  <!-- Left: Free electron -->
  <text x="145" y="28" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Free electrons（連續拋物線）</text>
  <line x1="55" y1="230" x2="235" y2="230" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-72-1)"/>
  <line x1="145" y1="245" x2="145" y2="50" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-72-1)"/>
  <text x="241" y="235" font-family="serif" font-size="16" font-style="italic" fill="#0f172a">k</text>
  <text x="135" y="47" text-anchor="end" font-family="serif" font-size="16" font-style="italic" fill="#0f172a">E_k</text>
  <path d="M 75 68 Q 145 390 215 68" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <text x="145" y="262" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#475569">E_k ∝ k²，無能隙</text>

  <!-- Right: Nearly free electrons -->
  <text x="455" y="28" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Nearly free electrons in a crystal</text>
  <line x1="315" y1="230" x2="595" y2="230" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-72-1)"/>
  <line x1="455" y1="245" x2="455" y2="50" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-72-1)"/>
  <text x="601" y="235" font-family="serif" font-size="16" font-style="italic" fill="#0f172a">k</text>
  <text x="445" y="47" text-anchor="end" font-family="serif" font-size="16" font-style="italic" fill="#0f172a">E_k</text>

  <!-- Zone boundaries -->
  <line x1="385" y1="62" x2="385" y2="235" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,4"/>
  <line x1="525" y1="62" x2="525" y2="235" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,4"/>
  <text x="385" y="250" text-anchor="middle" font-family="serif" font-size="13" fill="#334155">−π/a</text>
  <text x="455" y="249" text-anchor="middle" font-family="serif" font-size="13" fill="#334155">0</text>
  <text x="525" y="250" text-anchor="middle" font-family="serif" font-size="13" fill="#334155">π/a</text>

  <!-- Forbidden gap hatch -->
  <rect x="330" y="116" width="250" height="30" fill="url(#hatch-gap)" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="588" y="128" font-family="sans-serif" font-size="11" font-weight="bold" fill="#854d0e">forbidden</text>
  <text x="588" y="142" font-family="sans-serif" font-size="11" font-weight="bold" fill="#854d0e">region</text>

  <!-- Eg bracket -->
  <line x1="322" y1="116" x2="322" y2="146" stroke="#b45309" stroke-width="1.8"/>
  <line x1="317" y1="116" x2="327" y2="116" stroke="#b45309" stroke-width="1.8"/>
  <line x1="317" y1="146" x2="327" y2="146" stroke="#b45309" stroke-width="1.8"/>
  <text x="312" y="135" text-anchor="end" font-family="serif" font-size="14" font-style="italic" font-weight="bold" fill="#b45309">E_g</text>

  <!-- 1st allowed band (flat tangent at ±π/a) -->
  <path d="M 385 146 C 415 146, 430 230, 455 230 C 480 230, 495 146, 525 146" fill="none" stroke="#0f766e" stroke-width="2.6"/>
  <text x="455" y="176" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#0f766e">1st allowed band</text>

  <!-- 2nd allowed band (flat tangent at ±π/a) -->
  <path d="M 385 116 C 365 116, 348 92, 336 68" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <path d="M 525 116 C 545 116, 562 92, 574 68" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <text x="336" y="60" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#2563eb">2nd allowed band</text>

  <!-- Right-angle markers at zone boundary -->
  <rect x="385" y="146" width="7" height="7" fill="none" stroke="#dc2626" stroke-width="1.2"/>
  <rect x="518" y="146" width="7" height="7" fill="none" stroke="#dc2626" stroke-width="1.2"/>
  <rect x="378" y="109" width="7" height="7" fill="none" stroke="#dc2626" stroke-width="1.2"/>
  <rect x="525" y="109" width="7" height="7" fill="none" stroke="#dc2626" stroke-width="1.2"/>
  <text x="455" y="266" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#dc2626">紅框處：能帶曲線必須垂直於區邊界（斜率 = 0）</text>
</svg>`,
          caption: '重繪自老師 09:05–12:20 板書：在第一布里淵區邊界 k = ±π/a 打開能隙 E_g（forbidden region），且上下兩條允許能帶在邊界處皆必須垂直於區邊界線。',
        },
        {
          type: 'interactive',
          widget: 'band-gap',
        },
      ],
      teacherTips: [
        '在論文與課本中，wave vector、momentum space、reciprocal space 指的都是同一個 $k$ 空間，別被不同名詞搞混。',
        '畫近自由電子能帶圖時，務必記得 $k = \\pm \\pi/a$ 處的曲線切線要水平（垂直於區邊界），不要畫成尖銳折斷的拋物線。',
      ],
      quiz: [
        {
          id: 'ch7-2-q1',
          question: '根據第七章開場的核心結論，晶體中產生能隙（energy gap）的根本物理原因是什麼？',
          options: [
            '電子波在晶體中的布拉格反射（Bragg reflection）',
            '電子與電子之間的庫侖排斥作用',
            '晶格熱振動產生的高頻聲子吸收',
            '包立不相容原理禁止兩個電子有相同能量',
          ],
          answerIndex: 0,
          explanation: '老師在 01:38–02:18 紅框寫明：Bragg reflection of electron waves in crystals is the cause of energy gaps。B、C、D 皆非近自由電子模型打開能隙的根本原因。',
        },
        {
          id: 'ch7-2-q2',
          question: '為什麼在固態物理中，波向量空間 $k$ 常被同時稱為「momentum space」與「reciprocal space」？',
          options: [
            '因為 $k = p/\\hbar$ 與動量成正比，且 $k = 2\\pi/\\lambda$ 具有長度的倒數因次',
            '因為 $k$ 的單位是能量除以時間',
            '因為在晶體中所有電子的動量都是負的',
            '因為只有自由電子才有波向量 $k$，束縛電子沒有',
          ],
          answerIndex: 0,
          explanation: '老師在 04:32–05:05 明確說明：量子力學中動量 $p = \\hbar k$（故稱 momentum space），而 $k = 2\\pi/\\lambda$ 長度在分母（故稱 reciprocal space）。B、C、D 皆錯誤。',
        },
        {
          id: 'ch7-2-q3',
          question: '在第一布里淵區邊界 $k = \\pm \\pi/a$ 處，近自由電子的能帶曲線 $E_k(k)$ 應該具備什麼幾何特徵？',
          options: [
            '維持原本自由電子拋物線的斜率直接穿過邊界',
            '曲線必須垂直於布里淵區邊界線（切線斜率為零）',
            '曲線在邊界處發散趨近於無窮大',
            '曲線必須穿過原點 $E_k = 0$',
          ],
          answerIndex: 1,
          explanation: '老師在 11:51–12:22 特別強調能帶色散在區邊界處必須垂直於邊界（perpendicular to the zone boundary），絕非原本的拋物線斜率。A、C、D 皆錯。',
        },
      ],
    },
    {
      id: 'ch7-2-s2',
      title: '布里淵區邊界的駐波與兩個波函數 ψ(+)、ψ(−)',
      timestampStart: '12:43',
      timestampEnd: '20:47',
      plainExplanation: [
        '接下來老師開始回答核心問題：**為什麼在 $k = \\pm \\pi/a$ 會打開能隙？**',
        '對於自由電子，我們假設電子像行進中的平面波（plane wave）一樣移動。但在布里淵區邊界 $k = \\pm \\pi/a$ 時，電子波滿足布拉格反射條件，會不斷來回反射形成**駐波（standing wave）**。',
        '老師提醒大家可以回想第六章開頭講過的「一維箱子裡的電子（1D box）」，邊界處形成的正是駐波。因此，在 $k = \\pm \\pi/a$ 處，電子的波函數**不是**單純向右跑的 outgoing plane wave $\\exp(i\\pi x/a)$，也**不是**反彈向左跑的 incoming plane wave $\\exp(-i\\pi x/a)$。',
        '那它究竟是什麼？大一普物就教過了：**駐波是入射波與反射波的線性疊加！** 兩道波疊加有兩種相位關係：',
        '第一種是**同相（in phase）**相加，得到餘弦函數 $\\psi(+) = \\exp(i\\pi x/a) + \\exp(-i\\pi x/a) = 2\\cos(\\pi x/a)$；第二種是**反相（out of phase）**相減，得到正弦函數 $\\psi(-) = \\exp(i\\pi x/a) - \\exp(-i\\pi x/a) = 2i\\sin(\\pi x/a)$。這兩式就是課本的 Eq. (5)。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '區邊界 $k = \\pm \\pi/a$ 的物理圖像',
          text: 'At $k = \\pm \\frac{\\pi}{a}$, the wave is a **standing wave**.\nThe wavefunctions are **not** $\\exp(i\\pi x/a)$ (outgoing) or $\\exp(-i\\pi x/a)$ (incoming).',
        },
        {
          type: 'derivation',
          label: '駐波波函數推導（課本 Eq. (5)）',
          steps: [
            {
              text: '同相（in phase）疊加 outgoing 與 incoming 平面波，利用歐拉公式 $e^{i\\theta}+e^{-i\\theta}=2\\cos\\theta$：',
              latex: '\\psi(+) = \\exp(i\\pi x/a) + \\exp(-i\\pi x/a) = 2\\cos\\left(\\frac{\\pi x}{a}\\right)',
            },
            {
              text: '反相（out of phase）疊加，利用歐拉公式 $e^{i\\theta}-e^{-i\\theta}=2i\\sin\\theta$：',
              latex: '\\psi(-) = \\exp(i\\pi x/a) - \\exp(-i\\pi x/a) = 2i\\sin\\left(\\frac{\\pi x}{a}\\right) \\quad \\cdots (5)',
            },
          ],
        },
        {
          type: 'diagram',
          label: '行進平面波疊加為兩種駐波的示意',
          svg: `<svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-72-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Left box: outgoing + incoming -->
  <rect x="20" y="26" width="215" height="148" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="127" y="50" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">Bragg 反射疊加</text>
  <line x1="45" y1="88" x2="205" y2="88" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-72-2)"/>
  <text x="125" y="79" text-anchor="middle" font-family="serif" font-size="13" fill="#2563eb">exp(+iπx/a)  outgoing</text>
  <line x1="205" y1="136" x2="45" y2="136" stroke="#d97706" stroke-width="2" marker-end="url(#arr-72-2)"/>
  <text x="125" y="156" text-anchor="middle" font-family="serif" font-size="13" fill="#d97706">exp(−iπx/a)  incoming</text>

  <!-- Plus / Minus arrows -->
  <line x1="242" y1="74" x2="310" y2="62" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-72-2)"/>
  <text x="276" y="57" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f766e">in phase (+)</text>
  <line x1="242" y1="128" x2="310" y2="140" stroke="#b45309" stroke-width="2" marker-end="url(#arr-72-2)"/>
  <text x="276" y="154" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#b45309">out of phase (−)</text>

  <!-- Right top: psi(+) -->
  <rect x="320" y="22" width="300" height="72" rx="8" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.5"/>
  <text x="336" y="45" font-family="serif" font-size="14" font-weight="bold" fill="#0f766e">ψ(+) = 2 cos(πx/a)</text>
  <path d="M 336 68 Q 376 42, 416 68 T 496 68 T 576 68" fill="none" stroke="#0f766e" stroke-width="2" transform="translate(0,4)"/>
  <text x="605" y="45" text-anchor="end" font-family="sans-serif" font-size="11" fill="#0f766e">偶函數（x=0 極大）</text>

  <!-- Right bottom: psi(-) -->
  <rect x="320" y="108" width="300" height="72" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="336" y="131" font-family="serif" font-size="14" font-weight="bold" fill="#b45309">ψ(−) = 2i sin(πx/a)</text>
  <path d="M 336 160 Q 376 134, 416 160 T 496 160 T 576 160" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="5,3"/>
  <text x="605" y="131" text-anchor="end" font-family="sans-serif" font-size="11" fill="#b45309">奇函數（x=0 為零）</text>
</svg>`,
          caption: '重繪自 18:20 板書觀念：k = ±π/a 時入射與反射電子波形成駐波，依相位差分為同相 ψ(+) 與反相 ψ(−) 兩種獨立駐波態。',
        },
      ],
      teacherTips: [
        '記住符號對應：同相相加（$+$）配 $\\cos$，反相相減（$-$）配 $i\\sin$，別忘記 $2i\\sin(\\pi x/a)$ 前面的虛數單位 $i$！',
      ],
      quiz: [
        {
          id: 'ch7-2-q4',
          question: '在第一布里淵區邊界 $k = \\pm \\pi/a$ 處，電子的波函數為什麼不能再寫成單一的 $\\exp(i\\pi x/a)$？',
          options: [
            '因為該處發生布拉格反射，向右與向左傳播的波疊加成駐波',
            '因為電子的質量在區邊界變為零',
            '因為 $\\exp(i\\pi x/a)$ 在實數線上沒有定義',
            '因為自由電子完全無法到達 $k = \\pi/a$ 的狀態',
          ],
          answerIndex: 0,
          explanation: '在區邊界 $k = \\pm \\pi/a$ 處電子波滿足布拉格反射條件，入射波與反射波疊加形成駐波（standing wave），因此必須寫為 $\\exp(i\\pi x/a) \\pm \\exp(-i\\pi x/a)$。B、C、D 皆錯誤。',
        },
        {
          id: 'ch7-2-q5',
          question: '下列哪一個表示式正確對應「反相（out of phase）」疊加形成的駐波 $\\psi(-)$？',
          options: [
            '$\\psi(-) = 2\\cos(\\pi x/a)$',
            '$\\psi(-) = 2i\\sin(\\pi x/a)$',
            '$\\psi(-) = \\exp(2i\\pi x/a)$',
            '$\\psi(-) = 2\\sin(2\\pi x/a)$',
          ],
          answerIndex: 1,
          explanation: '由歐拉公式 $\\exp(i\\pi x/a) - \\exp(-i\\pi x/a) = 2i\\sin(\\pi x/a)$。A 為同相疊加 $\\psi(+)$；C 為單一平面波；D 的波向量與係數皆不符。',
        },
        {
          id: 'ch7-2-q6',
          question: '老師用第六章的哪一個模型來幫助學生聯想布里淵區邊界的駐波行為？',
          options: [
            '一維箱子（1D box）中的電子駐波',
            '三維簡諧振子（harmonic oscillator）',
            '氫原子波耳軌道模型',
            '德拜（Debye）聲子線性色散模型',
          ],
          answerIndex: 0,
          explanation: '老師在 14:33–14:59 明確提到 CH6 開頭的一維箱子（electron confined in a 1D box），用其邊界駐波圖像來提醒大家區邊界處的電子也是駐波。',
        },
      ],
    },
    {
      id: 'ch7-2-s3',
      title: '機率密度 ρ(+)、ρ(−) 與離子實位能 U(x) 的空間錯位',
      timestampStart: '20:47',
      timestampEnd: '36:06',
      plainExplanation: [
        '有了兩種駐波波函數 $\\psi(+)$ 與 $\\psi(-)$，接下來就要問：**它們在晶體裡「待的位置」有什麼不同？**',
        '根據量子力學，找到電子的**機率密度（probability density）**為波函數共軛乘以本身：$\\rho = \\psi^* \\psi = |\\psi|^2$。套用到剛才的兩組駐波：',
        '- 同相態：$\\rho(+) = |\\psi(+)|^2 \\propto \\cos^2(\\pi x/a)$',
        '- 反相態：$\\rho(-) = |\\psi(-)|^2 \\propto \\sin^2(\\pi x/a)$',
        '馬上會發現一個關鍵現象：**當 $\\cos^2$ 達到最大值時，$\\sin^2$ 剛好降到最小值（零）**，兩者完全錯開半個週期！',
        '現在把一維晶格的**離子實（ion core，帶正電的原子核）**畫出來，相鄰原子核間距為晶格常數 $a$。電子帶負電、原子核帶正電，所以當電子非常靠近 ion core 時，會受到強烈吸引，位能 $U(x)$ 變得非常低（負的位能井極小值）。（這裡暫時忽略真實情況中電子不能直接掉進原子核的細節。）',
        '接著把 $\\rho(+)$ 和 $\\rho(-)$ 疊畫在 $U(x)$ 正下方，能隙的秘密就一目了然：',
        '- **$\\rho(+) \\propto \\cos^2(\\pi x/a)$** 的波峰正好對準每個 **ion core（$x = 0, \\pm a, \\pm 2a, \\dots$）**。這表示處於 $\\psi(+)$ 態的電子大多堆積在正電原子核旁邊，因此它感受到的**位能比較低（lower potential energy）**。',
        '- **$\\rho(-) \\propto \\sin^2(\\pi x/a)$** 的波峰剛好落在**兩個原子核的正中間（$x = \\pm a/2, \\pm 3a/2, \\dots$）**，而在原子核上的機率是零。它遠離了正電核心，所以感受到的**位能比較高（higher potential energy）**。',
        '這兩種駐波態感受到的位能差，**正好就是能隙 $E_g$！**',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '機率密度定義與兩種駐波的分布',
          latex: '\\rho = \\psi^*\\psi = |\\psi|^2 \\implies \\rho(+) \\propto \\cos^2\\left(\\frac{\\pi x}{a}\\right), \\quad \\rho(-) \\propto \\sin^2\\left(\\frac{\\pi x}{a}\\right)',
          note: '當 ρ(+) 達到極大值時，ρ(−) 正好為零，兩者空間分布完全互補錯開。',
        },
        {
          type: 'diagram',
          label: '週期離子實位能 U(x) 與駐波機率密度 ρ(+)、ρ(−) 上下對照',
          svg: `<svg viewBox="0 0 640 310" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-72-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Vertical alignment guides at ion cores x = -2a, -a, 0, a, 2a -->
  <line x1="120" y1="55" x2="120" y2="275" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,4"/>
  <line x1="220" y1="55" x2="220" y2="275" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,4"/>
  <line x1="320" y1="55" x2="320" y2="275" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,4"/>
  <line x1="420" y1="55" x2="420" y2="275" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,4"/>
  <line x1="520" y1="55" x2="520" y2="275" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,4"/>

  <!-- Top panel: Potential energy U(x) -->
  <text x="328" y="34" font-family="serif" font-size="14" font-style="italic" font-weight="bold" fill="#0f172a">U(x)</text>
  <text x="364" y="34" font-family="sans-serif" font-size="12" fill="#475569">potential energy</text>
  <line x1="65" y1="68" x2="585" y2="68" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-72-3)"/>
  <line x1="320" y1="145" x2="320" y2="28" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-72-3)"/>
  <text x="592" y="72" font-family="serif" font-size="14" font-style="italic" fill="#0f172a">x</text>

  <!-- Ion core dots -->
  <circle cx="120" cy="68" r="4.5" fill="#dc2626"/>
  <circle cx="220" cy="68" r="4.5" fill="#dc2626"/>
  <circle cx="320" cy="68" r="4.5" fill="#dc2626"/>
  <circle cx="420" cy="68" r="4.5" fill="#dc2626"/>
  <circle cx="520" cy="68" r="4.5" fill="#dc2626"/>
  <text x="120" y="54" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#dc2626">ion core</text>

  <!-- Lattice spacing a -->
  <line x1="322" y1="54" x2="418" y2="54" stroke="#334155" stroke-width="1.2" marker-start="url(#arr-72-3)" marker-end="url(#arr-72-3)"/>
  <text x="370" y="49" text-anchor="middle" font-family="serif" font-size="13" font-style="italic" fill="#334155">a</text>

  <!-- Potential wells -->
  <path d="M 75 74 Q 108 74, 120 138 Q 132 74, 170 74 Q 208 74, 220 138 Q 232 74, 270 74 Q 308 74, 320 138 Q 332 74, 370 74 Q 408 74, 420 138 Q 432 74, 470 74 Q 508 74, 520 138 Q 532 74, 565 74" fill="none" stroke="#ca8a04" stroke-width="2.6"/>

  <!-- Bottom panel: rho(+) and rho(-) -->
  <text x="328" y="182" font-family="serif" font-size="15" font-style="italic" font-weight="bold" fill="#0f172a">ρ</text>
  <line x1="65" y1="265" x2="585" y2="265" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-72-3)"/>
  <line x1="320" y1="278" x2="320" y2="176" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-72-3)"/>
  <text x="592" y="269" font-family="serif" font-size="14" font-style="italic" fill="#0f172a">x</text>

  <!-- rho(+) = cos^2(pi x / a): peak at x=0, ±a, ±2a (120,220,320,420,520) -->
  <path d="M 70 265 C 95 265, 100 198, 120 198 C 140 198, 145 265, 170 265 C 195 265, 200 198, 220 198 C 240 198, 245 265, 270 265 C 295 265, 300 198, 320 198 C 340 198, 345 265, 370 265 C 395 265, 400 198, 420 198 C 440 198, 445 265, 470 265 C 495 265, 500 198, 520 198 C 540 198, 545 265, 570 265" fill="none" stroke="#0f766e" stroke-width="2.5"/>

  <!-- rho(-) = sin^2(pi x / a): peak at x=±0.5a, ±1.5a, ±2.5a (70,170,270,370,470,570) -->
  <path d="M 70 198 C 90 198, 95 265, 120 265 C 145 265, 150 198, 170 198 C 190 198, 195 265, 220 265 C 245 265, 250 198, 270 198 C 290 198, 295 265, 320 265 C 345 265, 350 198, 370 198 C 390 198, 395 265, 420 265 C 445 265, 450 198, 470 198 C 490 198, 495 265, 520 265 C 545 265, 550 198, 570 198" fill="none" stroke="#ea580c" stroke-width="2.4" stroke-dasharray="6,3"/>

  <!-- Labels for curves -->
  <text x="530" y="192" font-family="serif" font-size="13" font-weight="bold" fill="#0f766e">ρ(+) ∝ cos²(πx/a)</text>
  <text x="58" y="191" font-family="serif" font-size="13" font-weight="bold" fill="#ea580c">ρ(−) ∝ sin²(πx/a)</text>

  <!-- Bottom summary -->
  <text x="320" y="297" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#334155">在 ion core 處：ψ(+) 機率最大 → 位能較低；ψ(−) 機率為零 → 位能較高</text>
</svg>`,
          caption: '重繪自老師 31:50 板書：上方為離子實週期位能 U(x)（越靠近原子核越低），下方對齊繪出 ρ(+)（綠實線）與 ρ(−)（橘虛線）。',
        },
        {
          type: 'note',
          label: '板書結論',
          text: 'At ion cores, the potential energy of:\n- $\\psi(+)$ is **lower**（電子集中在正電離子實上）。\n- $\\psi(-)$ is **higher**（電子集中在離子實之間）。\nAnd they differ by **$E_g$**.',
        },
      ],
      teacherTips: [
        '用物理直覺秒記：負電電子最愛待在正電原子核上，所以波峰對準原子核的 $\\cos^2(\\pi x/a)$（即 $\\psi(+)$）能量一定比較低！',
      ],
      quiz: [
        {
          id: 'ch7-2-q7',
          question: '在一維晶格中（離子實位於 $x = 0, \\pm a, \\pm 2a, \\dots$），為何駐波態 $\\psi(+)$ 的位能比 $\\psi(-)$ 更低？',
          options: [
            '因為 $\\rho(+) \\propto \\cos^2(\\pi x/a)$ 在正電離子實處達到極大值',
            '因為 $\\rho(+) \\propto \\sin^2(\\pi x/a)$ 完全避開了所有原子核',
            '因為 $\\psi(+)$ 的動能永遠等於零',
            '因為 $\\psi(+)$ 不帶負電荷',
          ],
          answerIndex: 0,
          explanation: '$\\rho(+) \\propto \\cos^2(\\pi x/a)$ 在 $x = 0, \\pm a, \\dots$（離子實位置）有最大值，負電電子聚集於正電核心附近，靜電位能較低。B 敘述的是 $\\rho(-)$；C、D 皆錯誤。',
        },
        {
          id: 'ch7-2-q8',
          question: '駐波態 $\\psi(-)$ 的機率密度 $\\rho(-)$ 最大值落在哪裡？',
          options: [
            '正好重合於每個離子實原子核上',
            '落在兩個相鄰離子實的正中間（$x = \\pm a/2, \\pm 3a/2, \\dots$）',
            '均勻分布在整個晶體的每一點上',
            '只在晶體的最外層表面存在',
          ],
          answerIndex: 1,
          explanation: '$\\rho(-) \\propto \\sin^2(\\pi x/a)$ 在 $x = \\pm a/2, \\pm 3a/2, \\dots$（兩原子核正中央）為 $1$，而在原子核 $x = na$ 處為 $0$。A、C、D 皆錯誤。',
        },
        {
          id: 'ch7-2-q9',
          question: '關於離子實位能 $U(x)$ 與駐波能隙的關係，下列何者正確？',
          options: [
            '在非常靠近離子實處，電子感受到的位能 $U(x)$ 呈現負的極小值',
            '電子靠近離子實時，位能 $U(x)$ 呈現正的極大值',
            '$\\psi(+)$ 與 $\\psi(-)$ 的位能完全相同，能隙來自磁場',
            '離子實位能是常數，與位置 $x$ 無關',
          ],
          answerIndex: 0,
          explanation: '電子帶負電、離子實帶正電，互相吸引使得電子靠近離子實處的位能 $U(x)$ 很低（負的極小值）。B 符號相反；C 錯（正是兩者位能差產生 $E_g$）；D 錯（週期性變化才打開能隙）。',
        },
      ],
    },
    {
      id: 'ch7-2-s4',
      title: '一階微擾積分推導 E_g = U 與課本正負號勘誤',
      timestampStart: '36:06',
      timestampEnd: '44:27',
      plainExplanation: [
        '為了定量算出能隙 $E_g$ 有多大，老師假設週期性位能曲線 $U(x)$ 具有最簡單的餘弦形式：',
        '$$U(x) = -U\\cos\\left(\\frac{2\\pi x}{a}\\right), \\quad \\text{with } U > 0$$',
        '**老師在這裡特別喊停，指出課本寫錯了兩個地方！** 第一，課本忽略了 $U(x)$ 前面的**負號**（如果不加負號，在 $x=0$ 離子實處位能就會變成正的最大值，違背物理直覺）；第二，課本在算能隙積分時寫成 $|\\psi(+)|^2 - |\\psi(-)|^2$，正確應該用**高能量減低能量**，也就是 $|\\psi(-)|^2 - |\\psi(+)|^2$！',
        '利用三角函數倍角公式 $\\sin^2(\\pi x/a) - \\cos^2(\\pi x/a) = -\\cos(2\\pi x/a)$，負負得正後，被積函數只剩下 $2U\\cos^2(2\\pi x/a)$。老師提醒一個超實用的積分直覺：**不管 $\\cos^2$ 裡面包什麼角度，只要積過完整週期，它的平均值永遠是 $\\frac{1}{2}$！** 所以 $2U \\times \\frac{1}{2} = U$。',
        '這個看似簡短的結果非常震撼：**$E_g = U$，能隙正好就是晶體週期位能的振幅分量（a component of the crystal potential）！** 當然真實晶體的位能不會只有單一一個餘弦項，計算會複雜很多，但這已經完整解釋了為什麼所有晶體都有能隙。',
        '既然金屬、半導體、絕緣體通通都有能隙，那它們到底差在哪？**唯一的差別在於：費米能階 $E_F$ 有沒有落在能隙裡面！** 絕緣體的 $E_F$ 落在能隙裡，電子跳不過去，所以不導電；金屬的能隙開在 $E_F$ 下方或其他位置，但在 $E_F$ 上依然有許多能帶穿過，所以隨時都能導電。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '假設的一維週期性晶體位能（修正課本負號）',
          latex: 'U(x) = -U\\cos\\left(\\frac{2\\pi x}{a}\\right), \\quad \\text{with } U > 0',
          note: '⚠️ 課本勘誤：Kittel 課本此處漏寫負號；加上負號才能保證 x = 0（離子實）處 U(0) = −U 為位能極小值。',
        },
        {
          type: 'derivation',
          label: '一階能量差（能隙 $E_g$）完整推導',
          steps: [
            {
              text: '寫出高能態 $\\psi(-)$ 與低能態 $\\psi(+)$ 的一階位能差（⚠️ 課本誤寫為 $|\\psi(+)|^2 - |\\psi(-)|^2$；板書令 $a=1$ 寫作 $\\int_0^1 dx$，標準歸一化寫法為 $\\frac{1}{a}\\int_0^a dx$，結果相同）：',
              latex: 'E_g = \\int_0^1 dx\\, U(x)\\left[|\\psi(-)|^2 - |\\psi(+)|^2\\right]',
            },
            {
              text: '代入 $U(x) = -U\\cos(2\\pi x/a)$ 與歸一化後的 $|\\psi(+)|^2 = 2\\cos^2(\\pi x/a)$、$|\\psi(-)|^2 = 2\\sin^2(\\pi x/a)$（註：使一週期內平均機率密度為 $1$）：',
              latex: 'E_g = -2\\int_0^1 dx\\, U\\cos\\left(\\frac{2\\pi x}{a}\\right)\\left[\\sin^2\\left(\\frac{\\pi x}{a}\\right) - \\cos^2\\left(\\frac{\\pi x}{a}\\right)\\right]',
            },
            {
              text: '利用倍角公式 $\\sin^2(\\pi x/a) - \\cos^2(\\pi x/a) = -\\cos(2\\pi x/a)$，負負得正：',
              latex: 'E_g = 2U\\int_0^1 dx\\, \\cos^2\\left(\\frac{2\\pi x}{a}\\right)',
            },
            {
              text: '因為 $\\cos^2$ 在完整週期上的平均值恆為 $\\frac{1}{2}$：',
              latex: 'E_g = 2U \\times \\frac{1}{2} = U',
            },
          ],
        },
        {
          type: 'note',
          label: '關鍵結論（板書原文）',
          text: '**$E_g =$ a component of the crystal potential**\n能隙大小由週期性離子實所建立的晶體位能決定，因此在所有晶體（金屬、半導體、絕緣體）中都無法避免。',
        },
        {
          type: 'table',
          label: '絕緣體 vs. 金屬：差別只在 E_F 是否落在能隙內',
          headers: ['材料類型', '是否存在能隙 E_g', '費米能階 E_F 的位置', '導電行為'],
          rows: [
            ['絕緣體（Insulator）', '是（來自週期位能 U）', '落在能隙（forbidden region）之內', '不導電（電子無法躍遷）'],
            ['金屬（Metal）', '是（來自週期位能 U）', '不在能隙內（能隙在 E_F 下方或其他 k 處）', '導電（E_F 處仍有能帶穿過）'],
          ],
        },
      ],
      teacherTips: [
        '考試時如果照抄 Kittel 課本，可能會踩到負號與減項順序的陷阱！務必確認 $U(x) = -U\\cos(2\\pi x/a)$ 且 $E_g = E(-) - E(+) > 0$。',
        '小技巧：任何 $\\cos^2(n\\theta)$ 積過完整週期的平均值都是 $1/2$，記起來算得又快又準。',
      ],
      quiz: [
        {
          id: 'ch7-2-q10',
          question: '老師指出 Kittel 課本在計算一階能隙 $E_g$ 時犯了哪兩個錯誤？',
          options: [
            '漏寫位能 $U(x) = -U\\cos(2\\pi x/a)$ 的負號，且把機率密度差寫成 $|\\psi(+)|^2 - |\\psi(-)|^2$',
            '把 $\\cos$ 寫成 $\\tan$，且忘了除以電子質量 $m$',
            '把積分上限寫成無窮大，且漏掉約化普朗克常數 $\\hbar$',
            '把能隙單位寫成焦耳而非溫度',
          ],
          answerIndex: 0,
          explanation: '老師在 37:05–37:27 與 39:11–39:23 明確勘誤：課本忽略了 $U(x)$ 的負號，且在積分中將 $|\\psi(-)|^2 - |\\psi(+)|^2$ 誤寫為 $|\\psi(+)|^2 - |\\psi(-)|^2$。',
        },
        {
          id: 'ch7-2-q11',
          question: '在假設 $U(x) = -U\\cos(2\\pi x/a)$（$U > 0$）的一階微擾計算中，所得到的能隙 $E_g$ 大小為何？',
          options: [
            '$E_g = U/2$',
            '$E_g = U$',
            '$E_g = 2U$',
            '$E_g = 4U$',
          ],
          answerIndex: 1,
          explanation: '推導得 $E_g = 2U \\int_0^1 dx \\cos^2(2\\pi x/a) = 2U \\times \\frac{1}{2} = U$。A、C、D 係數皆錯誤。',
        },
        {
          id: 'ch7-2-q12',
          question: '既然金屬、半導體與絕緣體都因為晶體週期位能而存在能隙，那麼金屬之所以仍能導電的關鍵是什麼？',
          options: [
            '金屬的能隙大小嚴格等於 $0$',
            '金屬中不存在任何布里淵區邊界',
            '金屬的費米能階 $E_F$ 沒有落在能隙內，在 $E_F$ 處仍有能帶穿過',
            '金屬中的電子完全不遵守量子力學',
          ],
          answerIndex: 2,
          explanation: '老師在 43:41–44:26 強調，所有晶體都有能隙，唯一的區別在於能隙是否剛好開在費米能階 $E_F$ 上；金屬在 $E_F$ 處仍有許多能帶穿過，因此依然導電。',
        },
      ],
    },
    {
      id: 'ch7-2-s5',
      title: '真實金屬實例 Au(111) 與 7.1 布拉格條件總結',
      timestampStart: '44:27',
      timestampEnd: '48:12',
      plainExplanation: [
        '為了眼見為憑「連金屬裡面真的也有能隙」，老師在最後秀出一段與成大物理**張泰榕教授（Tay-Rong Chang）**討論的對話與理論計算圖：**Au(111)（金的 (111) 晶面）的能帶結構圖**（同時附上 ARPES 實驗對照）。',
        '大家當然都同意金（Au）是標準的金屬。把圖的橫軸先粗略想成波向量 $k$（從左邊的 zone center $\\Gamma$ 點往右邊的 zone boundary），縱軸是能量，並把能量 $E = 0$ 定為費米能階 $E_F$。',
        '仔細看 $\\Gamma$ 點（zone center）的 $E_F$ 附近：**那裡有一塊完全空白的區域（empty area）！** 這代表電子在 zone center 時，不能擁有這段區間的能量——這就是 Au(111) 在區中心的能隙。然而，只要稍微離開 zone center，在 $E_F$ 附近到處都是密密麻麻穿過費米能階的能帶，所以整體而言金依然是極佳的導體（圖中著名的 Au(111) 表面態 surface state 也正是落在這塊 gap 內）。',
        '最後老師回到投影片「7.1 Nearly Free Electron Model」快速總結一維布拉格繞射條件：$(k+G)^2 = k^2 \\implies k = \\pm \\frac{1}{2}G = \\pm n\\pi/a$。因為接下來的推導篇幅很長，而且多數同學下一節還有考試，今天的課程就先停在這裡。',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: 'Au(111) 金屬能帶結構概念示意（重繪自 48:05 討論圖核心特徵）',
          svg: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-72-5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Title -->
  <text x="320" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Au(111) 金屬能帶結構示意：區中心存在空白能隙區</text>
  <!-- Frame -->
  <rect x="110" y="42" width="420" height="156" fill="#f8fafc" stroke="#334155" stroke-width="1.6"/>
  <!-- Shaded bulk continuum bands away from Gamma -->
  <path d="M 110 42 L 265 42 C 280 90, 290 120, 260 156 L 240 198 L 110 198 Z" fill="#cbd5e1" fill-opacity="0.85"/>
  <path d="M 530 42 L 375 42 C 360 90, 350 120, 380 156 L 400 198 L 530 198 Z" fill="#cbd5e1" fill-opacity="0.85"/>
  <!-- Lower bulk band below gap -->
  <path d="M 210 198 Q 320 122, 430 198 Z" fill="#94a3b8" fill-opacity="0.75"/>
  <!-- Projected gap region at Gamma -->
  <text x="320" y="96" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#b45309">Empty area</text>
  <text x="320" y="112" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#b45309">（Γ 點能隙）</text>
  <!-- Surface state parabola indicator inside gap -->
  <path d="M 294 84 Q 320 130, 346 84" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
  <text x="320" y="130" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#dc2626">surface state</text>
  <!-- Fermi level E=0 -->
  <line x1="100" y1="84" x2="542" y2="84" stroke="#0f766e" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="548" y="88" font-family="serif" font-size="13" font-weight="bold" fill="#0f766e">E_F (E = 0)</text>
  <!-- Axis labels -->
  <text x="98" y="52" text-anchor="end" font-family="serif" font-size="14" font-style="italic" font-weight="bold" fill="#0f172a">E</text>
  <text x="320" y="218" text-anchor="middle" font-family="serif" font-size="13" font-weight="bold" fill="#334155">Γ (zone center)</text>
  <text x="122" y="218" text-anchor="start" font-family="sans-serif" font-size="11.5" fill="#475569">← zone boundary</text>
  <text x="518" y="218" text-anchor="end" font-family="sans-serif" font-size="11.5" fill="#475569">zone boundary →</text>
  <!-- Crossing notes -->
  <text x="190" y="75" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#1e293b">大量能帶穿過 E_F</text>
  <text x="450" y="75" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#1e293b">（仍可導電）</text>
</svg>`,
          caption: '概念示意圖（重繪自老師展示與張泰榕教授討論的 Au(111) 理論能帶重點）：在 zone center (Γ) 存在空白能隙區，但離開 Γ 後仍有密集能帶穿過 E_F，因此金依然是導體。',
        },
        {
          type: 'equation',
          label: '簡報 7.1 總結：一維布拉格繞射條件',
          latex: '(k + G)^2 = k^2 \\implies k = \\pm \\frac{1}{2}G = \\pm \\frac{n\\pi}{a}',
          note: '其中 G = 2πn/a 為倒晶格向量（reciprocal lattice vector），n 為整數。本節到此結束，下節將接續較長的數學推導。',
        },
      ],
      teacherTips: [
        '以後看到真實材料的能帶計算圖（例如 ARPES 或 DFT），只要記住「金屬也可以有局部能隙」，判斷是否導電要看整個布里淵區在 $E_F$ 上有沒有穿過的能帶！',
      ],
      quiz: [
        {
          id: 'ch7-2-q13',
          question: '從老師展示的 Au(111) 理論能帶結構圖中，我們可以得到什麼重要物理啟示？',
          options: [
            '即使是黃金這樣的典型金屬，在特定 $k$ 點（如 zone center）也可能存在沒有電子態的能隙，只要其他方向仍有能帶穿過 $E_F$ 就仍是導體',
            '黃金其實在室溫下是絕緣體',
            '金屬中不可能出現任何能隙或空白區域',
            '所有表面態（surface state）都必須位於導帶頂端之上',
          ],
          answerIndex: 0,
          explanation: '老師在 47:14–47:36 強調：Even for metal, there is a gap, but it is not gapped everywhere. 離開 zone center 後仍有密集能態穿過 $E_F$，因此 Au(111) 仍為導體。B、C、D 皆錯誤。',
        },
        {
          id: 'ch7-2-q14',
          question: '在簡報 7.1 Nearly Free Electron Model 中，一維晶體（晶格常數 $a$）的布拉格條件給出哪些會打開能隙的 $k$ 值？',
          options: [
            '$k = \\pm \\frac{n\\pi}{a}$',
            '$k = \\pm \\frac{2n\\pi}{a}$',
            '$k = \\pm \\frac{\\pi}{2na}$',
            '$k = 0$（僅此一點）',
          ],
          answerIndex: 0,
          explanation: '由 $(k + G)^2 = k^2$ 得 $k = \\pm \\frac{1}{2}G$，而一維倒晶格向量 $G = 2n\\pi/a$，因此 $k = \\pm n\\pi/a$（$n$ 為整數）。B 是倒晶格向量 $G$ 本身而非布里淵區邊界。',
        },
      ],
    },
  ],
};
