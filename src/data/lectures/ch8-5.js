export default {
  id: 'ch8-5',
  code: 'CH8-5',
  chapter: 8,
  title: '本質載子遷移率與電阻率法量測能隙',
  date: '2026-12-21',
  duration: '16:48',
  youtubeId: 'V1TIwTMLwBw',
  youtubeUrl: 'https://www.youtube.com/watch?v=V1TIwTMLwBw',
  overview:
    '本集是第八章與本學期的精簡總結課，聚焦於「本質載子遷移率（intrinsic mobility）」與「實驗量測能隙 $E_g$」兩大主題。前半段定義電子與電洞的遷移率 $\\mu_{e,h} = |v_{e,h}|/E$（Eq. 48），並與第六章 Eq. (43) 對照寫出半導體雙載子電導率 $\\sigma = ne\\mu_e + pe\\mu_h$（Eq. 49，老師特別提醒與作業 Problem 5 的雙能帶擬合相關）。接著代入第六章的漂移速度 $v = q\\tau E/m$ 得到 $\\mu_e = e\\tau_e/m_e$、$\\mu_h = e\\tau_h/m_h$（Eq. 50），並補充重要物理更正：金屬電阻率極低是因為載子濃度 $n$ 極大，而非遷移率比半導體高（例如 Cu 約 30–40 cm²/V·s，而 Si 電子約 1400 cm²/V·s）。後半段結合本質載子濃度 Eq. (45) 與 Eq. (49)，說明在大溫度範圍內指數項 $\\exp(-E_g / 2k_B T)$ 遠比前置因子 $T^{3/2}$ 主導變化，推導出 $\\ln\\rho = \\text{constant} + (1/T)(E_g / 2k_B)$。最後示範實驗上最快量測能隙的方法：量測不同溫度下的電阻率 $\\rho(T)$，改作 $\\ln\\rho$ 對 $1/T$ 的 Arrhenius 直線圖，由擬合斜率 $E_g / (2k_B)$ 直接反推能隙，並與較複雜的光學吸收法做對比。',
  examHighlights: [
    {
      tag: '作業提示',
      title: '作業 Problem 5：雙能帶（電子＋電洞）電導率模型擬合',
      detail:
        '半導體電導率 σ = n e μ_e + p e μ_h（Eq. 49）包含電子能帶與電洞能帶兩項貢獻。老師提醒這直接對應作業 Problem 5，需要用雙能帶（two-band）模型來擬合實驗數據。',
      timestamp: '00:24',
      seconds: 24,
    },
    {
      tag: '易錯勘誤',
      title: '碰撞時間 τ、遷移率 μ 與「金屬為何電阻率低」（更正課堂口誤）',
      detail:
        '由 μ_e = e τ_e / m_e、μ_h = e τ_h / m_h（Eq. 50）可知：對同一材料、n 與 m* 固定時，τ 越長代表 ρ 越小、μ 越大。**重要更正**：比較不同材料時，金屬電阻率遠低於半導體是因為**載子濃度 n 極大**（~10²² cm⁻³），而非遷移率較高！實際室溫遷移率 Cu 約 30–40 cm²/V·s，Si 電子約 1400 cm²/V·s，GaAs 約 8500 cm²/V·s。',
      timestamp: '03:58',
      seconds: 238,
    },
    {
      tag: '關鍵近似',
      title: '大溫度區間內忽略 T^(3/2) 項，由 exp(−E_g / 2k_B T) 主導',
      detail:
        '比較本質載子濃度 Eq. (45) 的溫度相依因子時，溫度變化會讓分母含 T 的指數項劇烈改變，遠大於多項式 T^(3/2) 項的貢獻。因此 σ ∝ exp(−E_g / 2k_B T)，電阻率 ρ = 1/σ ∝ exp(E_g / 2k_B T)。',
      timestamp: '09:51',
      seconds: 591,
    },
    {
      tag: '實驗必考',
      title: 'ln ρ vs. 1/T 作圖斜率為 E_g / (2k_B)（勿漏掉分母的 2）',
      detail:
        '對 ρ ∝ exp(E_g / 2k_B T) 兩邊取自然對數，得 ln ρ = constant + (1/T)·(E_g / 2k_B)。將實驗數據改畫成 ln ρ 對 1/T，線性擬合斜率即為 E_g / (2k_B)，乘以 2k_B 即可求出能隙 E_g。（口誤勘誤：影片 10:43 處 Whisper 辨識漏了分母 2，板書與 15:13 斜率均明確為 2k_B。）',
      timestamp: '15:09',
      seconds: 909,
    },
    {
      tag: '方法比較',
      title: '電阻率法 vs. 光學吸收法量測能隙 E_g',
      detail:
        '電阻率隨溫度變化量測是求取 E_g 最快且最方便的方法；另一種是第六章提過的照光量測直接／間接能隙吸收，但必須精確量測材料吸收的光量，實驗難度高出許多。',
      timestamp: '15:34',
      seconds: 934,
    },
  ],
  sections: [
    {
      id: 'ch8-5-s1',
      title: '本質載子遷移率與雙載子電導率（Eq. 48–49）',
      timestampStart: '00:04',
      timestampEnd: '01:46',
      plainExplanation: [
        '延續上一節的討論，我們來處理半導體中載子在外加電場下的傳輸特性。首先定義一個非常實用的物理量——**遷移率（mobility）** $\\mu$：它描述的是「每施加單位電場 $E$，電子或電洞能跑多快」，也就是漂移速度（drift velocity）的量值 $|v_{e,h}|$ 除以電場強度 $E$。之所以取絕對值，是因為電子帶負電、電洞帶正電，兩者在同一個電場下受力與漂移方向相反，但遷移率習慣上定義為正值。',
        '接著回想第六章自由電子金屬的電導率公式 Eq. (43)：在金屬裡只有電子負責導電，所以只有單一項貢獻。但在**半導體**中，導帶的電子（濃度 $n$）和價帶的電洞（濃度 $p$）**同時**都能攜帶電流，因此總電導率 $\\sigma$ 必須寫成兩項相加：電子貢獻加上電洞貢獻。',
        '老師特別提醒，這種「雙載子（two-band）」的想法直接對應到**作業 Problem 5**——在處理真實半導體的實驗數據時，需要同時考慮電子能帶與電洞能帶的貢獻來進行擬合。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: 'Eq. (48) 電子與電洞遷移率定義（Intrinsic mobility）',
          latex: '\\mu_{e,h} = \\frac{|v_{e,h}|}{E} \\qquad (48)',
        },
        {
          type: 'note',
          title: '符號說明',
          text: '此處 $E$ 代表外加電場（electric field），而非能量；$|v_{e,h}|$ 為電子或電洞的漂移速度大小。',
        },
        {
          type: 'equation',
          label: 'Eq. (49) 半導體雙載子電導率（對照 Ch6 Eq. 43）',
          latex: '\\sigma = n e \\mu_e + p e \\mu_h \\qquad (49)',
        },
        {
          type: 'note',
          title: '作業連結（Problem 5）',
          text: '金屬電導率只有單一電子項；半導體則有電子（$n e \\mu_e$）與電洞（$p e \\mu_h$）兩項相加，對應作業 Problem 5 的雙能帶模型數據擬合。',
        },
      ],
      quiz: [
        {
          id: 'ch8-5-q1',
          question: '在遷移率的定義 $\\mu_{e,h} = |v_{e,h}| / E$（Eq. 48）中，為什麼分子要對漂移速度取絕對值？',
          options: [
            '因為電場強度 $E$ 可能是負數或複數',
            '因為電子與電洞帶電性相反，漂移方向相反，但遷移率定義為正值',
            '因為半導體中的漂移速度只能是零或無限大',
            '為了與能隙 $E_g$ 的單位保持一致',
          ],
          answerIndex: 1,
          explanation:
            '電子帶負電、電洞帶正電，在相同外加電場下兩者受力與漂移方向相反。取絕對值 $|v_{e,h}|$ 可確保 $\\mu_e$ 與 $\\mu_h$ 皆為正值，方便在電導率 $\\sigma = n e \\mu_e + p e \\mu_h$ 中直接相加。A 錯誤，這裡的 $E$ 指電場大小；C 與 D 皆非物理定義原因。',
        },
        {
          id: 'ch8-5-q2',
          question: '相較於第六章金屬自由電子氣的電導率（Eq. 43），半導體電導率公式 $\\sigma = n e \\mu_e + p e \\mu_h$（Eq. 49）最核心的差異是什麼？',
          options: [
            '半導體的電子不帶電荷，故不包含 $e$',
            '半導體必須同時計入導帶電子與價帶電洞兩項載子貢獻',
            '半導體的電導率與載子濃度 $n, p$ 完全無關',
            '半導體的電導率永遠等於零',
          ],
          answerIndex: 1,
          explanation:
            '半導體中電子（濃度 $n$）與電洞（濃度 $p$）皆能導電，因此電導率為兩者貢獻之總和（雙能帶／雙載子模型），這也正是老師提醒作業 Problem 5 擬合數據時所用的物理概念。其餘選項明顯與公式違背。',
        },
      ],
    },
    {
      id: 'ch8-5-s2',
      title: '由漂移速度推導遷移率與碰撞時間判據（Eq. 50）',
      timestampStart: '01:46',
      timestampEnd: '06:10',
      plainExplanation: [
        '為了看清楚遷移率 $\\mu$ 到底由哪些微觀物理量決定，我們回頭翻閱第六章推導過的**漂移速度（drift velocity）**公式：$v = q \\tau E / m$。這裡的 $q$ 是載子電荷量大小（電子與電洞皆為 $e$），$m$ 是有效質量，$\\tau$ 則是**碰撞時間（collision time）**——也就是載子連續兩次碰撞之間的平均間隔時間。',
        '把 $v = q \\tau E / m$ 直接代入剛剛的定義 Eq. (48)，分子與分母的電場 $E$ 剛好消掉，立刻得到 Eq. (50)：$\\mu_e = e \\tau_e / m_e$、$\\mu_h = e \\tau_h / m_h$。這告訴我們遷移率完全由載子的有效質量與平均碰撞時間決定，與外加電場大小無關（在線性歐姆區內）。',
        '接著用物理直覺理解碰撞時間 $\\tau$：**對同一種材料**（載子濃度 $n$ 與有效質量 $m^*$ 固定），平均碰撞時間 $\\tau$ 越長，代表散射越少、**電阻率 $\\rho$ 越小**，同時從 Eq. (50) 可知**遷移率 $\\mu$ 越大**。**特別更正（課堂口誤提醒）**：若把金屬跟半導體拿來比較，金屬電阻率極低是因為自由電子濃度 $n$ 極大（約 $10^{22}\\text{ cm}^{-3}$），**不是**因為金屬遷移率比半導體高！事實上室溫銅的遷移率僅約 $30\\text{–}40\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$，反而遠低於 Si 電子（約 $1400\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$）與 GaAs 電子（約 $8500\\text{ cm}^2/(\\text{V}\\cdot\\text{s})$）。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '漂移速度公式（回顧第六章）',
          latex: 'v = \\frac{q \\cdot \\tau \\cdot E}{m}',
        },
        {
          type: 'derivation',
          label: '推導 Eq. (50)：將漂移速度代入 Eq. (48)',
          steps: [
            {
              note: '對電子與電洞分別取漂移速度量值（$q = e$）：',
              latex: '|v_e| = \\frac{e \\tau_e E}{m_e}, \\qquad |v_h| = \\frac{e \\tau_h E}{m_h}',
            },
            {
              note: '代入遷移率定義 $\\mu_{e,h} = |v_{e,h}| / E$，消去電場 $E$：',
              latex: '\\therefore \\mu_e = \\frac{e \\cdot \\tau_e}{m_e} \\; ; \\quad \\mu_h = \\frac{e \\cdot \\tau_h}{m_h} \\qquad (50)',
            },
          ],
        },
        {
          type: 'note',
          title: '板書黃筆核心結論',
          text: 'If the resistivity $\\rho$ is small, $\\tau_{e,h}$ is large, $\\mu_{e,h}$ is large.（電阻率小 $\\Rightarrow$ 碰撞時間長 $\\Rightarrow$ 遷移率大）',
        },
        {
          type: 'diagram',
          label: '物理直覺示意圖：金屬與半導體之平均碰撞時間 τ 比較',
          svg: `<svg viewBox="0 0 600 190" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:600px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-85-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-85-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <!-- Top box: Metal -->
  <rect x="20" y="18" width="560" height="68" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="36" y="42" font-family="sans-serif" font-weight="bold" font-size="13" fill="#0f172a">長碰撞時間（例：較低溫／高純度）</text>
  <text x="36" y="64" font-family="sans-serif" font-size="11.5" fill="#475569">同材料固定 n, m*：τ 長 → ρ 小、μ 大</text>
  <circle cx="245" cy="52" r="5" fill="#1e293b"/>
  <circle cx="495" cy="52" r="5" fill="#1e293b"/>
  <line x1="252" y1="52" x2="485" y2="52" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-85-1)"/>
  <text x="370" y="43" text-anchor="middle" font-family="serif" font-style="italic" font-size="12.5" fill="#1d4ed8">long τ</text>
  <text x="530" y="56" font-family="sans-serif" font-size="11" fill="#64748b">少碰撞</text>

  <!-- Bottom box: Semiconductor -->
  <rect x="20" y="102" width="560" height="68" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="36" y="126" font-family="sans-serif" font-weight="bold" font-size="13" fill="#0f172a">短碰撞時間（例：高溫／多雜質）</text>
  <text x="36" y="148" font-family="sans-serif" font-size="11.5" fill="#475569">同材料固定 n, m*：τ 短 → ρ 大、μ 小</text>
  <circle cx="245" cy="136" r="5" fill="#1e293b"/>
  <circle cx="315" cy="136" r="5" fill="#1e293b"/>
  <circle cx="395" cy="136" r="5" fill="#1e293b"/>
  <circle cx="475" cy="136" r="5" fill="#1e293b"/>
  <polyline points="252,136 308,136" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#arr-85-2)"/>
  <polyline points="322,136 388,136" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#arr-85-2)"/>
  <polyline points="402,136 468,136" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#arr-85-2)"/>
  <text x="355" y="125" text-anchor="middle" font-family="serif" font-style="italic" font-size="12.5" fill="#b45309">short τ</text>
  <text x="530" y="140" font-family="sans-serif" font-size="11" fill="#64748b">頻繁碰撞</text>
</svg>`,
        },
      ],
      quiz: [
        {
          id: 'ch8-5-q3',
          question: '由漂移速度 $v = q \\tau E / m$ 與遷移率定義 Eq. (48) 推導出的 Eq. (50)，電子的遷移率 $\\mu_e$ 表示為何？',
          options: [
            '$\\mu_e = \\dfrac{e \\tau_e E}{m_e}$',
            '$\\mu_e = \\dfrac{e \\tau_e}{m_e}$',
            '$\\mu_e = \\dfrac{m_e}{e \\tau_e}$',
            '$\\mu_e = \\dfrac{e E}{m_e \\tau_e}$',
          ],
          answerIndex: 1,
          explanation:
            '將 $|v_e| = e\\tau_e E / m_e$ 代入 $\\mu_e = |v_e|/E$ 後，外加電場 $E$ 會消去，故 $\\mu_e = e\\tau_e / m_e$。A 多保留了電場 $E$；C 取了倒數；D 的 $\\tau_e$ 與 $E$ 位置均錯誤。',
        },
        {
          id: 'ch8-5-q4',
          question: '在同一種材料中（載子濃度 $n$ 與有效質量 $m^*$ 皆固定），若電阻率 $\\rho$ 變小，代表平均碰撞時間 $\\tau$ 與遷移率 $\\mu$ 如何變化？',
          options: [
            '$\\tau$ 變短、$\\mu$ 變小',
            '$\\tau$ 變短、$\\mu$ 變大',
            '$\\tau$ 變長、$\\mu$ 變大',
            '$\\tau$ 變長、$\\mu$ 變小',
          ],
          answerIndex: 2,
          explanation:
            '同一材料 $n, m^*$ 固定時，$\\rho = m^*/(ne^2\\tau)$ 變小代表平均碰撞時間 $\\tau$ 變長；由 Eq. (50) $\\mu = e\\tau/m^*$ 可知 $\\mu \\propto \\tau$，因此遷移率 $\\mu$ 也會變大。注意：若跨材料比較「金屬 vs. 半導體」，金屬 $\\rho$ 低主要靠 $n$ 極大，不是靠 $\\mu$ 比半導體高。',
        },
      ],
    },
    {
      id: 'ch8-5-s3',
      title: '電導率與電阻率的溫度相依性（Eq. 45 + Eq. 49）',
      timestampStart: '06:10',
      timestampEnd: '12:41',
      plainExplanation: [
        '現在我們把前幾節的公式串起來，看看溫度變化如何主導半導體的導電行為。從 **Eq. (49)** $\\sigma = ne\\mu_e + pe\\mu_h$ 一眼就能看出，電導率 $\\sigma$ 隨載子濃度 $n$ 或 $p$ 改變：載子越多，導電就越好。',
        '那麼 $n$ 和 $p$ 又怎麼隨溫度 $T$ 改變呢？回顧前面推導的**本質半導體載子濃度公式 Eq. (45)**（此時 $n = p$）：式子裡出現了兩個與溫度有關的因子——前面的多項式項 $T^{3/2}$，以及後面的指數項 $\\exp\\left(-\\frac{E_g}{2 k_B T}\\right)$。',
        '當我們在一個較大的溫度區間內改變溫度 $T$ 時，因為 $T$ 位在指數函數的**分母**，指數項的增長幅度會遠遠超過多項式 $T^{3/2}$ 項。因此，$T^{3/2}$ 的影響完全可以**忽略（ignore $T^{3/2}$ term）**，整個電導率的溫度趨勢幾乎全由指數項主導：$\\sigma \\propto \\exp\\left(-\\frac{E_g}{2 k_B T}\\right)$。',
        '最後，因為第六章學過**電阻率 $\\rho$ 是電導率 $\\sigma$ 的倒數**（$\\rho = 1/\\sigma$），指數的負號會翻成正號：$\\rho \\propto \\exp\\left(\\frac{E_g}{2 k_B T}\\right)$。為了方便實驗上做直線擬合，我們在等號兩邊同時取自然對數（$\\ln$），便得到極為實用的線性關係式：$\\ln \\rho = \\text{constant} + \\frac{1}{T}\\cdot\\left(\\frac{E_g}{2 k_B}\\right)$。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: 'Eq. (45) 本質半導體載子濃度（n = p，回顧前堂板書）',
          latex: 'n = p = 2\\left(\\frac{k_B T}{2\\pi \\hbar^2}\\right)^{3/2} (m_e m_h)^{3/4} \\exp\\left(-\\frac{E_g}{2 k_B T}\\right) \\qquad (45)',
        },
        {
          type: 'derivation',
          label: '由 Eq. (45) 與 Eq. (49) 推導 ln ρ 與 1/T 的線性關係',
          steps: [
            {
              note: '由 Eq. (49) 知 $\\sigma$ 隨 $n$、$p$ 改變；由 Eq. (45) 在大溫度區間內忽略 $T^{3/2}$ 項（指數項主導）：',
              latex: '\\sigma \\propto \\exp\\left(-\\frac{E_g}{2 k_B T}\\right) \\quad \\text{(ignore } T^{3/2} \\text{ term)}',
            },
            {
              note: '電阻率為電導率之倒數（$\\rho = 1/\\sigma$，Ch6）：',
              latex: '\\Rightarrow \\rho \\propto \\exp\\left(\\frac{E_g}{2 k_B T}\\right)',
            },
            {
              note: '等號兩邊同時取自然對數 $\\ln$，前置常數項合併為 $\\text{constant}$：',
              latex: '\\Rightarrow \\ln \\rho = \\text{constant} + \\frac{1}{T} \\cdot \\left(\\frac{E_g}{2 k_B}\\right)',
            },
          ],
        },
        {
          type: 'note',
          title: '板書與口語勘誤提醒',
          text: '影片約 10:43 處語音辨識漏掉分母的 $2$，但黑板板書與 15:13 斜率計算皆明確寫為 $\\exp\\left(-\\frac{E_g}{2k_B T}\\right)$ 與 $\\frac{E_g}{2k_B}$。計算與考試務必保留分母的 $2$！',
        },
      ],
      quiz: [
        {
          id: 'ch8-5-q5',
          question: '在本質半導體中，從 Eq. (45) 推導電導率 $\\sigma$ 隨溫度的主要變化趨勢時，為何可以忽略前面的 $T^{3/2}$ 項？',
          options: [
            '因為波茲曼常數 $k_B$ 等於零，使 $T^{3/2}$ 項為零',
            '因為在較大的溫度區間內，溫度變化時指數項 $\\exp(-E_g / 2k_B T)$ 的變化遠比 $T^{3/2}$ 劇烈且主導整體趨勢',
            '因為 $T^{3/2}$ 已經在 Eq. (49) 中與 $\\mu_e$ 精確對消',
            '因為半導體的能隙 $E_g$ 與 $T^{3/2}$ 互為倒數',
          ],
          answerIndex: 1,
          explanation:
            '由於溫度 $T$ 位在指數項的分母，稍微改變 $T$ 就會讓 $\\exp(-E_g / 2k_B T)$ 呈指數級劇烈變化，遠超過冪次項 $T^{3/2}$ 的緩慢變化，因此大溫度區間下由指數項完全主導。A、C、D 皆非事實。',
        },
        {
          id: 'ch8-5-q6',
          question: '由 $\\sigma \\propto \\exp\\left(-\\dfrac{E_g}{2 k_B T}\\right)$ 取倒數並對兩邊取自然對數後，應得到下列何式？',
          options: [
            '$\\ln \\rho = \\text{constant} - \\dfrac{1}{T} \\cdot \\left(\\dfrac{E_g}{2 k_B}\\right)$',
            '$\\ln \\rho = \\text{constant} + \\dfrac{1}{T} \\cdot \\left(\\dfrac{E_g}{k_B}\\right)$',
            '$\\ln \\rho = \\text{constant} + \\dfrac{1}{T} \\cdot \\left(\\dfrac{E_g}{2 k_B}\\right)$',
            '$\\ln \\rho = \\text{constant} + T \\cdot \\left(\\dfrac{E_g}{2 k_B}\\right)$',
          ],
          answerIndex: 2,
          explanation:
            '電阻率 $\\rho = 1/\\sigma$，故指數負號變正號為 $\\exp\\left(+\\frac{E_g}{2 k_B T}\\right)$；再取自然對數即得 $\\ln \\rho = \\text{constant} + \\frac{1}{T}\\left(\\frac{E_g}{2 k_B}\\right)$。A 符號錯誤；B 漏掉分母的 $2$；D 把 $1/T$ 誤寫為 $T$。',
        },
      ],
    },
    {
      id: 'ch8-5-s4',
      title: '實驗量測能隙 $E_g$：電阻率 Arrhenius 作圖法 vs. 光學吸收法',
      timestampStart: '12:41',
      timestampEnd: '16:48',
      plainExplanation: [
        '拿一塊半導體材料實際去量測它的電阻率隨溫度的變化，你會得到兩欄原始數據：一欄是溫度 $T$，一欄是電阻率 $\\rho$。如果直接畫 $\\rho$ 對 $T$ 的關係圖，會看到電阻率隨溫度上升呈**指數遞減**（也就是隨著 $T$ 變小或 $1/T$ 變大而指數暴增，曲線標記 $\\sim \\exp(1/T)$）。',
        '但曲線很難直接肉眼讀出物理常數！這時候只要在 Excel 或繪圖軟體裡把數據轉換一下：對電阻率欄位取**自然對數 $\\ln \\rho$**，對溫度欄位取**倒數 $1/T$**，然後重新畫一張 $\\ln \\rho$ 對 $1/T$ 的圖。在某一段本質區間（intrinsic region）裡，你會看到數據點排成一條漂亮的**直線**。',
        '對這條直線做線性擬合（linear fit），根據上一節推導出的方程式，這條直線的**斜率（slope）**就是 $\\dfrac{E_g}{2 k_B}$。只要把斜率乘上 $2 k_B$，立刻就能算出這塊半導體的能隙 $E_g$！',
        '老師在課堂尾聲特別比較了兩種量測能隙的方法：**電阻率溫度相依性量測**是求得能隙 $E_g$ **最快、最簡便**的方法；另一種方法是第六章提過的**照光法（光學吸收法）**，透過觀察直接能隙或間接能隙吸收邊緣來定出能隙，但實驗上必須精確量測材料吸收了多少光，裝置與操作相對困難複雜許多。',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: '板書重繪：Experimentally — 由 ρ(T) 曲線轉換為 ln ρ vs. 1/T 求斜率與能隙',
          svg: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-85-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <text x="32" y="26" font-family="sans-serif" font-weight="bold" font-size="13.5" fill="#0f172a">Experimentally,</text>

  <!-- Left Plot: rho vs T -->
  <line x1="65" y1="190" x2="255" y2="190" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-85-axis)"/>
  <line x1="65" y1="190" x2="65" y2="52" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-85-axis)"/>
  <text x="263" y="194" font-family="serif" font-style="italic" font-size="15" fill="#0f172a">T</text>
  <text x="53" y="56" text-anchor="end" font-family="serif" font-style="italic" font-size="15" fill="#0f172a">ρ</text>
  <!-- Exponential decay curve -->
  <path d="M 78 68 C 88 135, 118 168, 232 180" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-linecap="round"/>
  <text x="148" y="128" font-family="serif" font-size="13.5" fill="#1d4ed8">~ exp(1 / T)</text>
  <text x="160" y="218" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#64748b">原始量測數據：ρ vs. T</text>

  <!-- Double arrow transition -->
  <line x1="286" y1="118" x2="332" y2="118" stroke="#475569" stroke-width="2"/>
  <line x1="286" y1="126" x2="332" y2="126" stroke="#475569" stroke-width="2"/>
  <polyline points="326,111 340,122 326,133" fill="none" stroke="#475569" stroke-width="2" stroke-linejoin="round"/>
  <text x="313" y="102" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#475569">數據轉換</text>

  <!-- Right Plot: ln(rho) vs 1/T -->
  <line x1="380" y1="190" x2="590" y2="190" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-85-axis)"/>
  <line x1="380" y1="190" x2="380" y2="52" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-85-axis)"/>
  <text x="596" y="195" font-family="serif" font-size="14" fill="#0f172a">1/<tspan font-style="italic">T</tspan></text>
  <text x="372" y="56" text-anchor="end" font-family="serif" font-size="14" fill="#0f172a">ln <tspan font-style="italic">ρ</tspan></text>
  <!-- Experimental curve turning straight -->
  <path d="M 388 182 Q 394 166, 412 152 L 560 72" fill="none" stroke="#2563eb" stroke-width="2.2" stroke-linecap="round"/>
  <!-- Linear fit line -->
  <line x1="402" y1="158" x2="568" y2="67" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>
  <!-- Slope label -->
  <text x="458" y="88" font-family="serif" font-weight="bold" font-size="13.5" fill="#d97706">slope =</text>
  <text x="518" y="79" text-anchor="middle" font-family="serif" font-style="italic" font-size="13" fill="#d97706">E<tspan dy="3" font-size="9.5">g</tspan></text>
  <line x1="504" y1="84" x2="533" y2="84" stroke="#d97706" stroke-width="1.3"/>
  <text x="518" y="99" text-anchor="middle" font-family="serif" font-style="italic" font-size="13" fill="#d97706">2k<tspan dy="3" font-size="9.5">B</tspan></text>
  <text x="485" y="218" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#64748b">Arrhenius 作圖：ln ρ vs. 1/T 線性擬合</text>
</svg>`,
        },
        {
          type: 'equation',
          label: '由擬合斜率反推能隙',
          latex: '\\text{slope} = \\frac{E_g}{2 k_B} \\quad \\Longrightarrow \\quad E_g = 2 k_B \\times \\text{slope}',
        },
        {
          type: 'note',
          title: '兩種量測能隙 E_g 的實驗方法比較',
          text: '1. **電阻率法（最快）**：量測不同溫度下的電阻率 $\\rho(T)$，改作 $\\ln \\rho$ 對 $1/T$ 線性擬合，直接由斜率求得 $E_g = 2 k_B \\times \\text{slope}$。\n2. **光學吸收法（較困難）**：對樣品照光，觀察直接或間接能隙吸收（Ch6 討論過），需精確量測材料吸收的光量，實驗難度與複雜度明顯較高。',
        },
      ],
      quiz: [
        {
          id: 'ch8-5-q7',
          question: '在實驗室量測本質半導體不同溫度下的電阻率 $\\rho(T)$ 後，將數據改畫成縱軸 $\\ln \\rho$、橫軸 $1/T$ 的圖。若線性區間的擬合斜率為 $S$，則能隙 $E_g$ 為多少？',
          options: [
            '$E_g = k_B S$',
            '$E_g = 2 k_B S$',
            '$E_g = \\dfrac{S}{2 k_B}$',
            '$E_g = \\dfrac{2 k_B}{S}$',
          ],
          answerIndex: 1,
          explanation:
            '因為 $\\ln \\rho = \\text{constant} + \\frac{1}{T}\\left(\\frac{E_g}{2 k_B}\\right)$，直線斜率 $S = E_g / (2 k_B)$，移項即得 $E_g = 2 k_B S$。A 漏掉因子 $2$；C 與 D 為移項錯誤。',
        },
        {
          id: 'ch8-5-q8',
          question: '關於直接繪製半導體本質區的電阻率 $\\rho$ 對溫度 $T$ 的關係圖，下列敘述何者正確？',
          options: [
            '電阻率 $\\rho$ 隨溫度 $T$ 上升呈指數遞減（$\\sim \\exp(1/T)$）',
            '電阻率 $\\rho$ 隨溫度 $T$ 上升呈線性增加（如同典型金屬）',
            '電阻率 $\\rho$ 完全不隨溫度變化',
            '電阻率 $\\rho$ 在 $T \\to \\infty$ 時趨近於無限大',
          ],
          answerIndex: 0,
          explanation:
            '半導體隨溫度上升，熱激發產生的載子濃度呈指數暴增，導致電導率增加、電阻率 $\\rho \\propto \\exp(E_g / 2 k_B T)$ 隨 $T$ 上升而指數遞減。B 是金屬的特徵（聲子散射主導）。',
        },
        {
          id: 'ch8-5-q9',
          question: '課堂尾聲比較「電阻率法」與「光學吸收法」兩種量測半導體能隙 $E_g$ 的方式，老師指出哪一項是實務上最快且較容易執行的方法？',
          options: [
            '光學吸收法，因為完全不需要任何光源或偵測器',
            '電阻率法，只需量測不同溫度下的電阻率並做 $\\ln \\rho$ 對 $1/T$ 線性擬合即可',
            '兩者實驗難度完全相同，但電阻率法無法分辨金屬與半導體',
            '光學吸收法，因為只要用肉眼看顏色就能精確算出 $E_g$',
          ],
          answerIndex: 1,
          explanation:
            '老師明確指出，量測電阻率隨溫度變化再做 $\\ln \\rho$ vs. $1/T$ 斜率擬合是求取 $E_g$ 最快的方法；而光學吸收法（直接／間接能隙吸收）必須精確量測材料吸收的光量，實驗上困難且複雜得多。',
        },
      ],
    },
  ],
};
