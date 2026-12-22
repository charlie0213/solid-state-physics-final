export default {
  id: 'ch6-8',
  code: 'CH6-8',
  chapter: 6,
  title: '殘餘電阻率比（RRR）、銅的平均自由徑估算、Umklapp 散射與磁場運動方程式',
  date: '2026-11-30',
  duration: '50:51',
  youtubeId: 'CwufAI_BtZI',
  youtubeUrl: 'https://www.youtube.com/watch?v=CwufAI_BtZI',
  overview:
    '本集延續 CH6-7 的金屬電阻率溫度行為，首先介紹實驗上分解電阻率的經驗規則 Matthiessen\'s rule（ρ_tot = ρ_L + ρ_imp）與衡量金屬單晶品質的關鍵指標「殘餘電阻率比（RRR = ρ_300K / ρ_4.2K）」，並解釋為何基準低溫選在液態氦沸點 4.2 K 以及為何僅適用於金屬。接著進入必考計算演練：從銅的密度、莫耳質量、電子組態 [Ar]3d¹⁰4s¹ 與室溫電阻率假設出發，一步步推算載子密度 n、碰撞時間 τ，並比較 300 K（約 7×10⁻⁶ cm）與極純銅在 4.2 K（RRR = 10⁶，可達 7 cm）的平均自由徑。後半段揭示高溫線性電阻率 ρ_L ∝ T 背後的微觀主角——Umklapp 散射（k\' = k + q + G），並以純銅（Cu）、PdCoO₂/PtCoO₂ 與實驗室 PdSn₂ 的真實量測數據驗證；最後開啟磁場效應新章節，寫下無碰撞極限下的勞倫茲力運動方程式 ħ dk/dt = −e(E + v×B)。',
  examHighlights: [
    {
      tag: '核心定義',
      title: 'Matthiessen\'s rule 與 RRR 僅適用於金屬',
      detail:
        '實驗經驗式 ρ_tot = ρ_L + ρ_imp 將金屬總電阻率拆成高溫主導的晶格振動項 ρ_L 與低溫主導的雜質／缺陷項 ρ_imp。RRR = ρ_300K / ρ_4.2K 用來判斷晶體純度，僅能用於金屬，不適用於半導體或絕緣體。',
      timestamp: '03:55',
      seconds: 235,
    },
    {
      tag: '實驗常識',
      title: '為何 RRR 低溫基準選在 4.2 K？',
      detail:
        '4.2 K 是液態氦（liquid helium）在常壓下的沸點。實驗上將四點法樣品直接浸泡進液態氦桶中即可穩定維持在 4.2 K，無須額外控溫設備，非常方便直接比對室溫與低溫電阻。',
      timestamp: '05:27',
      seconds: 327,
    },
    {
      tag: '計算必考',
      title: '平均自由徑計算：老師不會給 τ = m / (ne²ρ)，務必自行推導！',
      detail:
        '考試時若給定密度、莫耳質量、電阻率 ρ 與費米速度 v_F，老師不會提供 τ = m / (ne²ρ) 公式（CH6-7 的 Eq. 44 變形），必須能自行推導並完成 cgs ↔ SI 單位換算（如 1 μΩ·cm = 10⁻⁸ Ω·m、1 cm⁻³ = 10⁶ m⁻³），最後乘上 v_F 得到平均自由徑。',
      timestamp: '31:20',
      seconds: 1880,
    },
    {
      tag: '易錯前提',
      title: '銅的價電子組態為 3d¹⁰4s¹，每顆 Cu 貢獻 1 顆自由電子',
      detail:
        '計算銅的載子密度 n 時，必須先知道中性銅原子外層組態為 [Ar]3d¹⁰4s¹，最容易失去 4s¹ 的單一電子（形成 Cu⁺），因此 n = N_A / V（每莫耳原子對應 1 莫耳傳導電子）。',
      timestamp: '18:56',
      seconds: 1136,
    },
    {
      tag: '物理機制',
      title: 'Normal vs Umklapp 散射公式與高溫線性行為 ρ_L ∝ T',
      detail:
        '一般電子—聲子碰撞滿足 k\' = k + q；Umklapp 散射（德文「翻轉」）則因波向量跨越布里淵區邊界而交換倒晶格向量 G，滿足 k\' = k + q + G，散射角大於 90°（可近乎 180° 反向散射），主導高溫區金屬電阻率 ρ_L ∝ T。',
      timestamp: '41:28',
      seconds: 2488,
    },
    {
      tag: '前提提醒',
      title: '磁場運動方程式 ħ dk/dt = −e(E + v×B) 僅限「無碰撞」',
      detail:
        '本集末尾寫下的半經典運動方程式明確標註 Without collisions，包含電場力 −eE 與勞倫茲磁力 −e(v×B)，其中電子電荷為負號 −e。',
      timestamp: '50:34',
      seconds: 3034,
    },
  ],
  sections: [
    {
      id: 'ch6-8-s1',
      title: 'Matthiessen\'s Rule 與殘餘電阻率比（RRR）',
      timestampStart: '01:16',
      timestampEnd: '10:59',
      plainExplanation: [
        '量測金屬電阻率隨溫度的變化時，實驗物理學家發現一個非常好用的經驗分解法，稱為 **Matthiessen\'s rule（馬西森定則）**：把總電阻率 $\\rho_{\\text{tot}}$ 寫成「高溫晶格振動（聲子）項 $\\rho_L$」加上「低溫雜質與晶體缺陷項 $\\rho_{\\text{imp}}$」。',
        '在此基礎上，實驗上定義了 **殘餘電阻率比（Residual Resistivity Ratio, RRR）**，簡稱 **triple R**，也就是室溫（$300\\text{ K}$）電阻率除以 $4.2\\text{ K}$ 電阻率的比值。老師特別強調：這個指標**只能用在金屬**，不適用於半導體或絕緣體。',
        '為什麼低溫基準偏偏挑 **$4.2\\text{ K}$**？答案很務實——因為 $4.2\\text{ K}$ 是**液態氦（liquid helium）**的沸點。把接好四點法的樣品直接泡進液態氦桶，溫度自然穩定在 $4.2\\text{ K}$，根本不用複雜控溫系統就能直接讀出比值。',
        '如果拿兩塊同元素但純度不同的銅（例如雜質較多的 S1 與純度很高的 S2）來比較：高溫區由聲子振動 $\\rho_L$ 主導，兩塊樣品的晶格聲子完全相同，所以曲線會重疊；但到了低溫區，聲子幾乎凍結，只剩雜質與缺陷決定 $\\rho_{\\text{imp}}$，因此更純的 S2 底部更低、RRR 數值更大。',
        '老師也順帶分享了一個材料界的小觀察：歷史上新材料常由美國團隊搶先合成並發表（即便純度不高、RRR 較低），而後續把晶體純度做到極致、RRR 拉到極高的往往是日本團隊。不過兩者測出的本質物理性質（例如是金屬或超導體）大致相同，除非你是要拿材料去做高導電應用，否則雜質多寡通常不會改變基本物性。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: 'Matthiessen\'s Rule（經驗分解式）',
          latex: '\\rho_{\\text{tot}} = \\underbrace{\\rho_L}_{\\text{high } T} + \\underbrace{\\rho_{\\text{imp}}}_{\\text{low } T}',
          note: '逐字稿誤辨識為 Matheson\'s rule；板書寫為 Matthiesen\'s rule，標準拼法為 Matthiessen\'s rule。ρ_L 來自晶格振動（聲子），ρ_imp 來自雜質與晶體缺陷。',
        },
        {
          type: 'equation',
          label: '殘餘電阻率比（Residual Resistivity Ratio, RRR）',
          latex: '\\text{RRR} = \\frac{\\rho_{300\\text{K}}}{\\rho_{4.2\\text{K}}} \\qquad (\\text{only for metals})',
          note: '4.2 K 為常壓液態氦沸點，實驗上直接浸泡即可量測。RRR 越大代表晶體越純淨、缺陷越少。',
        },
        {
          type: 'diagram',
          label: '板書重繪：不同純度金屬樣品 S1 與 S2 的 ρ(T) 曲線',
          caption: '高溫（300 K）由相同的晶格聲子主導（ρ_L），S1 與 S2 曲線重合；低溫（4.2 K）由雜質與缺陷主導（ρ_imp），較純的 S2 電阻率更低，因此 RRR(S2) > RRR(S1)。',
          svg: `<svg viewBox="0 0 560 270" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect width="560" height="270" fill="#ffffff" rx="8"/>
  <!-- Axes -->
  <line x1="80" y1="220" x2="490" y2="220" stroke="#1e293b" stroke-width="2"/>
  <line x1="80" y1="220" x2="80" y2="32" stroke="#1e293b" stroke-width="2"/>
  <!-- Arrowheads -->
  <polygon points="490,220 480,215 480,225" fill="#1e293b"/>
  <polygon points="80,32 75,42 85,42" fill="#1e293b"/>
  <!-- Axis labels -->
  <text x="502" y="225" font-size="15" font-weight="700" fill="#1e293b">T</text>
  <text x="64" y="42" font-size="16" font-weight="700" fill="#1e293b">ρ</text>
  <!-- 4.2 K and 300 K markers -->
  <line x1="115" y1="220" x2="115" y2="227" stroke="#475569" stroke-width="1.5"/>
  <text x="115" y="244" text-anchor="middle" font-size="13" fill="#334155">4.2 K</text>
  <text x="115" y="259" text-anchor="middle" font-size="11" fill="#64748b">(液態氦沸點)</text>
  <line x1="420" y1="220" x2="420" y2="68" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="5,4"/>
  <text x="420" y="244" text-anchor="middle" font-size="13" fill="#334155">300 K</text>
  <text x="420" y="259" text-anchor="middle" font-size="11" fill="#64748b">(室溫)</text>
  <!-- Highlight ellipses for low-T and high-T regimes -->
  <ellipse cx="116" cy="166" rx="30" ry="18" fill="#fef3c7" stroke="#d97706" stroke-width="1.6" fill-opacity="0.65"/>
  <text x="46" y="170" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">ρ_imp</text>
  <ellipse cx="385" cy="95" rx="46" ry="30" transform="rotate(-32 385 95)" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6" fill-opacity="0.65"/>
  <text x="456" y="76" font-size="14" font-weight="700" fill="#0369a1">ρ_L</text>
  <text x="456" y="94" font-size="11" fill="#0369a1">聲子主導 (重合)</text>
  <!-- S1 curve (more impure, higher residual resistivity) -->
  <path d="M 85 166 Q 160 166 230 148 Q 310 128 420 68" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <text x="200" y="138" font-size="13" font-weight="700" fill="#dc2626">S1（雜質較多）</text>
  <!-- S2 curve (purer, lower residual resistivity) -->
  <path d="M 85 202 Q 165 200 240 168 Q 320 132 420 68" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <text x="235" y="188" font-size="13" font-weight="700" fill="#2563eb">S2（較純，RRR 較高）</text>
  <!-- Ratio annotation -->
  <rect x="115" y="34" width="215" height="46" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="222" y="54" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">相同元素 → 高溫聲子相同</text>
  <text x="222" y="71" text-anchor="middle" font-size="12" fill="#475569">ρ_imp(S2) &lt; ρ_imp(S1) ⇒ RRR(S2) &gt; RRR(S1)</text>
</svg>`,
        },
      ],
      teacherTips: [
        'Matthiessen\'s rule 是實驗歸納的經驗規則（empirical rule），用來快速區分聲子散射與缺陷散射。',
        '若某塊金屬在 300 K 的電阻率為 1000、4.2 K 為 100，其 RRR = 1000 / 100 = 10。',
        '記得 RRR 這個概念不能拿去衡量半導體或絕緣體的品質（它們低溫電阻率會暴增，行為與金屬完全不同）。',
      ],
      quiz: [
        {
          id: 'ch6-8-q1',
          question: '關於 Matthiessen\'s rule（ρ_tot = ρ_L + ρ_imp）的敘述，下列何者正確？',
          options: [
            '高溫區主要由雜質與晶體缺陷項 ρ_imp 主導',
            '低溫區主要由晶格振動（聲子）項 ρ_L 主導',
            '它是實驗上非常實用的經驗式，高溫由 ρ_L 主導、低溫由 ρ_imp 主導',
            '它是由量子電動力學嚴格推導出的半導體專屬公式',
          ],
          answerIndex: 2,
          explanation: '老師明確說明 Matthiessen\'s rule 是實驗物理學家歸納的經驗式（empirical），其中 ρ_L 來自晶格振動（高溫主導），ρ_imp 來自雜質與缺陷（低溫主導）。',
        },
        {
          id: 'ch6-8-q2',
          question: '實驗上定義殘餘電阻率比 RRR = ρ_300K / ρ_4.2K 時，為何選擇 4.2 K 作為低溫基準？',
          options: [
            '因為 4.2 K 是所有金屬的超導臨界溫度',
            '因為 4.2 K 是液態氦在常壓下的沸點，直接浸泡樣品即可穩定測量',
            '因為在 4.2 K 時電子的熱運動完全停止',
            '因為 4.2 K 是液態氮的沸點，取得成本最低',
          ],
          answerIndex: 1,
          explanation: '常壓下液態氦的沸點為 4.2 K，只要將接好四點法的樣品直接浸入液態氦中，不需額外控溫即可量測低溫電阻。',
        },
        {
          id: 'ch6-8-q3',
          question: '有兩塊同元素的純銅樣品 S1 與 S2，若在 4.2 K 時 S2 的電阻率明顯低於 S1，則下列判斷何者正確？',
          options: [
            'S2 的 RRR 較高，代表 S2 晶體品質較純、缺陷較少',
            'S1 的 RRR 較高，因為 S1 低溫散射較強',
            '兩者在高溫 300 K 的聲子散射 ρ_L 一定截然不同',
            'S2 必定變成了絕緣體，不能使用 RRR',
          ],
          answerIndex: 0,
          explanation: '同一元素的晶格聲子在高溫幾乎相同，故 ρ_300K 相近；低溫 ρ_4.2K 越低代表雜質越少，分母越小則 RRR = ρ_300K / ρ_4.2K 越大，晶體品質越好。',
        },
      ],
    },
    {
      id: 'ch6-8-s2',
      title: '實戰計算：估算銅（Cu）在 300 K 與 4.2 K 的平均自由徑',
      timestampStart: '11:00',
      timestampEnd: '31:50',
      plainExplanation: [
        '接下來老師帶大家做一個非常經典且**會考**的數量級估算：計算金屬銅（Cu）中的電子在室溫 $300\\text{ K}$ 的**平均自由徑（mean free path）** $\\ell_{\\text{mean}}$——也就是一顆電子在兩次碰撞之間平均可以飛多遠。',
        '解題第一步是**先算莫耳體積與載子密度 $n$**。題目給定銅在 $300\\text{ K}$ 的密度為 $8.95\\text{ g/cm}^3$、莫耳質量為 $63.5\\text{ g/mol}$，兩者相除就得到每莫耳銅的體積 $V \\approx 7.09\\text{ cm}^3/\\text{mol}$（換言之，桌上一塊約 $7\\text{ cm}^3$ 的銅塊大概就是 $1$ 莫耳）。',
        '接著需要一個化學先備知識：銅原子的外層電子組態是 $[\\text{Ar}]\\,3d^{10}4s^1$，最外層那顆 $4s^1$ 電子束縛最弱，容易游離成自由電子（這也是銅平常最穩定為 $\\text{Cu}^+$ 的原因）。因此**每顆銅原子貢獻 $1$ 顆傳導電子**，載子密度就是亞佛加厥常數 $N_A$ 除以莫耳體積 $V$，換算成 SI 單位後高達 $8.5 \\times 10^{28}\\text{ m}^{-3}$！',
        '第二步是**單位換算與求碰撞時間 $\\tau_{300\\text{K}}$**。假設銅在 $300\\text{ K}$ 的電阻率約為 $1\\ \\mu\\Omega\\cdot\\text{cm}$，務必先轉成 SI 單位 $10^{-8}\\ \\Omega\\cdot\\text{m}$。再由 CH6-7 的歐姆定律公式（Eq. 44）$\\rho = m/(ne^2\\tau)$ 移項得到 $\\tau_{300\\text{K}} = m/(ne^2\\rho_{300\\text{K}})$，代入自由電子質量 $m = 9.1 \\times 10^{-31}\\text{ kg}$ 與電量 $e = 1.6 \\times 10^{-19}\\text{ C}$，算出室溫碰撞時間約為 $4.2 \\times 10^{-14}\\text{ s}$。',
        '第三步把**費米速度 $v_F$ 乘上碰撞時間**就得到平均自由徑。銅的費米速度 $v_F \\approx 1.57 \\times 10^8\\text{ cm/s}$，因此室溫平均自由徑為 $\\ell_{\\text{mean}, 300\\text{K}} = v_F \\tau_{300\\text{K}} \\approx 7 \\times 10^{-6}\\text{ cm}$（精算為 $6.6 \\times 10^{-6}\\text{ cm}$，板書四捨五入寫 $7 \\times 10^{-6}\\text{ cm}$）。',
        '最震撼的比較在低溫：如果能提純出一塊 $\\text{RRR} = 10^6$ 的純銅元素單晶（注意：化合物幾乎不可能達到，世界頂級化合物最多約 $10^3\\text{–}10^4$），降溫到 $4.2\\text{ K}$ 後電阻率縮小 $10^6$ 倍，碰撞時間 $\\tau_{4.2\\text{K}}$ 就拉長 $10^6$ 倍變成 $4.2 \\times 10^{-8}\\text{ s}$，平均自由徑暴增到 **$7\\text{ cm}$**——竟然比實驗室手上拿的整顆晶體還要長！',
      ],
      boardContent: [
        {
          type: 'derivation',
          label: '例題：估算銅（Cu）在 300 K 的載子密度、碰撞時間與平均自由徑',
          steps: [
            '\\text{已知：}\\quad d_{\\text{Cu}} = 8.95\\ \\text{g/cm}^3, \\quad M_{\\text{Cu}} = 63.5\\ \\text{g/mol}, \\quad \\rho_{300\\text{K}} = 1\\ \\mu\\Omega\\cdot\\text{cm} = 10^{-8}\\ \\Omega\\cdot\\text{m}',
            '\\text{① 莫耳體積：}\\quad V = \\frac{63.5\\ \\text{g/mol}}{8.95\\ \\text{g/cm}^3} = 7.09\\ \\text{cm}^3/\\text{mol}',
            '\\text{② 電子組態：}\\quad \\text{Cu}: [\\text{Ar}]\\,3d^{10}\\,4s^1 \\implies \\text{每顆 Cu 貢獻 } 1 \\text{ 顆自由電子}',
            '\\text{③ 載子密度：}\\quad n = \\frac{N_A}{V} = \\frac{6.02 \\times 10^{23}/\\text{mol}}{7.09\\ \\text{cm}^3/\\text{mol}} = 8.5 \\times 10^{22}/\\text{cm}^3 = 8.5 \\times 10^{28}/\\text{m}^3',
            '\\text{④ 碰撞時間：}\\quad \\tau_{300\\text{K}} = \\frac{m}{n e^2 \\rho_{300\\text{K}}} = \\frac{9.1 \\times 10^{-31}}{8.5 \\times 10^{28} \\times (1.6 \\times 10^{-19})^2 \\times 10^{-8}} \\doteq 4.2 \\times 10^{-14}\\ \\text{s}',
            '\\text{⑤ 室溫平均自由徑（}v_F \\approx 1.57 \\times 10^8\\ \\text{cm/s}\\text{）：}\\quad \\ell_{\\text{mean}, 300\\text{K}} = v_F \\cdot \\tau_{300\\text{K}} = 7 \\times 10^{-6}\\ \\text{cm}',
          ],
          note: '助教驗算補充：1.57×10⁸ × 4.2×10⁻¹⁴ = 6.594×10⁻⁶ cm，板書取一位有效數字寫作 7×10⁻⁶ cm。另外注意口頭偶爾說「電子撞另一顆電子」，但在固態金屬中室溫主要散射來源為聲子（下一節 Umklapp）、低溫主要為雜質與缺陷。',
        },
        {
          type: 'derivation',
          label: '延伸：若極純銅晶體 RRR = 10⁶，在 4.2 K 時的平均自由徑',
          steps: [
            '\\text{If RRR} = 10^6 \\implies \\rho_{4.2\\text{K}} = \\frac{\\rho_{300\\text{K}}}{10^6} \\implies \\tau_{4.2\\text{K}} = 10^6 \\cdot \\tau_{300\\text{K}} \\doteq 4.2 \\times 10^{-8}\\ \\text{s}',
            '\\ell_{\\text{mean}, 4.2\\text{K}} = v_F \\cdot \\tau_{4.2\\text{K}} = 7\\ \\text{cm}\\;!!!',
          ],
          note: '老師強調 RRR = 10⁶ 僅可能出現在極純單一元素（如純銅）；化合物即使世界最頂級樣品，RRR 通常最高僅約 1,000～10,000。',
        },
      ],
      teacherTips: [
        '【考試重點 31:20】老師明說考試會給密度、莫耳質量、電阻率與費米速度 v_F，但**不會給你 $\\tau = m/(ne^2\\rho)$**，要求你自己從歐姆定律推導出來！',
        '單位換算陷阱：$1\\ \\mu\\Omega\\cdot\\text{cm} = 10^{-6}\\ \\Omega \\times 10^{-2}\\ \\text{m} = 10^{-8}\\ \\Omega\\cdot\\text{m}$；$1/\\text{cm}^3 = 10^6/\\text{m}^3$。',
      ],
      quiz: [
        {
          id: 'ch6-8-q4',
          question: '估算金屬銅（Cu）的自由電子載子密度 n 時，每顆銅原子被視為貢獻幾顆傳導電子？原因為何？',
          options: [
            '2 顆，因為銅離子只以 Cu²⁺ 存在',
            '1 顆，因為銅原子外層電子組態為 [Ar]3d¹⁰4s¹，最外層 4s¹ 電子易失去',
            '11 顆，因為 3d¹⁰ 與 4s¹ 全部是自由電子',
            '10 顆，因為 3d¹⁰ 軌域填滿最不穩定',
          ],
          answerIndex: 1,
          explanation: '中性銅原子外層組態為 [Ar]3d¹⁰4s¹，金屬銅中每顆原子貢獻 1 顆 4s 自由傳導電子（因此 $n = N_A / V$；注意銅離子在化學溶液中最常見的穩定價態其實是 Cu²⁺，不要與金屬的自由電子數混淆）。',
        },
        {
          id: 'ch6-8-q5',
          question: '將室溫電阻率 ρ_300K = 1 μΩ·cm 換算為 SI 單位（Ω·m），正確數值為何？',
          options: [
            '10⁻⁴ Ω·m',
            '10⁻⁶ Ω·m',
            '10⁻⁸ Ω·m',
            '10⁻¹⁰ Ω·m',
          ],
          answerIndex: 2,
          explanation: '1 μΩ = 10⁻⁶ Ω，1 cm = 10⁻² m，因此 1 μΩ·cm = 10⁻⁶ Ω × 10⁻² m = 10⁻⁸ Ω·m。',
        },
        {
          id: 'ch6-8-q6',
          question: '若一塊極純銅單晶的 RRR = 10⁶，當溫度從 300 K 降至 4.2 K 時，其碰撞時間 τ 與平均自由徑 ℓ_mean 如何變化？（假設 n 與 v_F 不變）',
          options: [
            '兩者都縮小為原來的 10⁻⁶ 倍',
            'τ 增加為 10⁶ 倍，但 ℓ_mean 不變',
            '兩者都增加為原來的 10⁶ 倍，ℓ_mean 可達約 7 cm',
            '兩者都只增加為原來的 10³ 倍',
          ],
          answerIndex: 2,
          explanation: '由 τ = m / (ne²ρ) 可知 τ ∝ 1/ρ；RRR = 10⁶ 表示 ρ 降為 10⁻⁶ 倍，故 τ 暴增 10⁶ 倍（4.2×10⁻¹⁴ s → 4.2×10⁻⁸ s），而 ℓ_mean = v_F τ 也同比例暴增至約 7 cm。',
        },
      ],
    },
    {
      id: 'ch6-8-s3',
      title: 'Umklapp 散射機制與 Normal 散射的幾何比較',
      timestampStart: '31:51',
      timestampEnd: '42:51',
      plainExplanation: [
        '搞清楚低溫由雜質主導後，我們要來回答：那**高溫區主導 $\\rho_L$ 的物理機制到底是什麼？**答案是 **Umklapp scattering（烏姆克拉普散射）**。',
        '這個詞源自德文 **umklappen**，意思是「翻轉、迴轉（turn over / U-turn）」。為了看懂它有多強，老師在黑板上畫了**兩個相鄰的布里淵區（Brillouin zones）**，各自包含一顆完全等價的費米球（equivalent Fermi spheres），球心相距一個**倒晶格向量（reciprocal lattice vector）** $\\mathbf{G}$。',
        '先看圖的下半部——這是**一般的電子—聲子碰撞（Normal collision）**。電子原本的波向量是 $\\mathbf{k}$，撞上一個波向量為 $\\mathbf{q}$ 的聲子後，獲得動量變成 $\\mathbf{k}\' = \\mathbf{k} + \\mathbf{q}$，終點依然落在原本同一個費米球上，散射夾角 $\\phi$ 通常不大，對電流方向的阻礙有限。',
        '再看圖的上半部——這就是 **Umklapp 散射**。當電子波向量 $\\mathbf{k}$ 靠近布里淵區邊界時，撞上聲子 $\\mathbf{q}$ 後會被推到**相鄰布里淵區**的費米球上。但因為兩個布里淵區完全等價，我們可以把終點「翻轉（turn over）」平移回原本的第一布里淵區，這個平移剛好對應一個倒晶格向量 $\\mathbf{G}$！因此動量守恆式變成 **$\\mathbf{k}\' = \\mathbf{k} + \\mathbf{q} + \\mathbf{G}$**。',
        '看圖就知道為什麼它這麼猛：翻轉回第一布里淵區後的 $\\mathbf{k}\'$ 與原本的 $\\mathbf{k}$ 之間夾角 $\\phi$ **大於 $90^\\circ$**，甚至接近 **$180^\\circ$ 掉頭反向散射**！這對電阻率的貢獻非常巨大，正是金屬在高溫區電阻率隨溫度線性上升（**$\\rho_L \\propto T$**）的根本原因。',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: '板書重繪：相鄰布里淵區中的 Normal 與 Umklapp 散射',
          caption: '下半部為 Normal 散射（k\' = k + q），終點仍在同一費米球內；上半部為 Umklapp 散射，聲子 q 將電子推過區界到相鄰等價費米球，再透過倒晶格向量 G 翻轉回第一布里淵區（k\' = k + q + G），散射角 φ > 90° 甚至接近 180°。',
          svg: `<svg viewBox="0 0 600 285" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect width="600" height="285" fill="#ffffff" rx="8"/>
  <defs>
    <marker id="arrDark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="arrRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="arrAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
    <marker id="arrBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Title labels -->
  <text x="170" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">第 1 布里淵區（費米球）</text>
  <text x="430" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">相鄰等價布里淵區</text>
  <!-- Two Fermi spheres -->
  <circle cx="170" cy="130" r="84" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
  <circle cx="430" cy="130" r="84" fill="#f1f5f9" stroke="#64748b" stroke-width="2" stroke-dasharray="6,3"/>
  <!-- Centers -->
  <circle cx="170" cy="130" r="3" fill="#1e293b"/>
  <circle cx="430" cy="130" r="3" fill="#64748b"/>
  <!-- LOWER HALF: Normal scattering -->
  <line x1="170" y1="130" x2="142" y2="207" stroke="#1e293b" stroke-width="2" marker-end="url(#arrDark)"/>
  <text x="142" y="172" font-size="13" font-weight="700" fill="#1e293b">k</text>
  <line x1="170" y1="130" x2="198" y2="207" stroke="#1e293b" stroke-width="2" marker-end="url(#arrDark)"/>
  <text x="191" y="172" font-size="13" font-weight="700" fill="#1e293b">k′</text>
  <line x1="142" y1="207" x2="195" y2="207" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrRed)"/>
  <text x="170" y="227" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">q（Normal）</text>
  <path d="M 161 153 A 24 24 0 0 0 179 153" fill="none" stroke="#d97706" stroke-width="1.6"/>
  <text x="170" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">φ</text>
  <!-- UPPER HALF: Umklapp scattering -->
  <line x1="170" y1="130" x2="246" y2="95" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arrBlue)"/>
  <text x="208" y="106" font-size="13" font-weight="700" fill="#2563eb">k</text>
  <!-- Phonon q jumping across zone boundary to adjacent Fermi sphere -->
  <line x1="246" y1="95" x2="352" y2="95" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arrRed)"/>
  <text x="300" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">q（跨過邊界）</text>
  <!-- Equivalent turned-over k' inside first BZ -->
  <line x1="170" y1="130" x2="94" y2="95" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arrBlue)"/>
  <text x="122" y="106" font-size="13" font-weight="700" fill="#2563eb">k′</text>
  <!-- Large angle phi -->
  <path d="M 193 119 A 26 26 0 0 0 147 119" fill="none" stroke="#d97706" stroke-width="1.8"/>
  <text x="170" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">φ &gt; 90°</text>
  <!-- Reciprocal lattice vector G dimension line -->
  <line x1="86" y1="220" x2="86" y2="258" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="346" y1="220" x2="346" y2="258" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="90" y1="252" x2="342" y2="252" stroke="#d97706" stroke-width="2.2" marker-start="url(#arrAmber)" marker-end="url(#arrAmber)"/>
  <rect x="195" y="241" width="42" height="20" fill="#ffffff"/>
  <text x="216" y="256" text-anchor="middle" font-size="14" font-weight="700" fill="#b45309">G</text>
  <!-- Summary badge on right -->
  <rect x="368" y="164" width="212" height="72" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/>
  <text x="474" y="185" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">Umklapp 翻轉等價點</text>
  <text x="474" y="205" text-anchor="middle" font-size="12" fill="#78350f">Normal: k′ = k + q</text>
  <text x="474" y="223" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Umklapp: k′ = k + q + G</text>
</svg>`,
        },
        {
          type: 'equation',
          label: 'Normal 散射 vs Umklapp 散射動量條件',
          latex: '\\begin{aligned} \\text{Lower-half (normal collision):} &\\quad \\mathbf{k}\' = \\mathbf{k} + \\mathbf{q} \\\\ \\text{Upper-half (Umklapp scattering):} &\\quad \\mathbf{k}\' = \\mathbf{k} + \\mathbf{q} + \\mathbf{G} \\end{aligned}',
          note: 'G 為倒晶格向量（reciprocal lattice vector），即相鄰等價布里淵區中心的距離。',
        },
        {
          type: 'equation',
          label: 'Umklapp 散射主導之高溫電阻率溫度相依性',
          latex: '\\rho_L \\propto T \\qquad (\\text{for Umklapp scattering at high } T)',
          note: '板書寫作 ρ_L ~ T for Umklapp scattering。幾乎所有一般金屬在高溫區都會展現線性上升的電阻率。',
        },
      ],
      teacherTips: [
        '記住 Umklapp 的德文字根 *umklappen*（「翻轉 / U-turn」），就不會忘記為什麼會多出一項倒晶格向量 $+\\mathbf{G}$。',
        '因為散射角度大於 $90^\\circ$ 甚至接近 $180^\\circ$，Umklapp 是極強的散射機制，主導高溫區 $\\rho_L \\propto T$。',
      ],
      quiz: [
        {
          id: 'ch6-8-q7',
          question: '德文名詞 Umklapp（umklappen）在固態物理散射機制中的原意為何？',
          options: [
            '完全穿透（pass through）',
            '翻轉、迴轉（turn over / U-turn）',
            '共振吸收（resonance）',
            '對稱分裂（splitting）',
          ],
          answerIndex: 1,
          explanation: 'umklappen 在德文中是「翻轉、掉頭迴轉」的意思，形容電子散射跨越布里淵區後等價翻轉回第一布里淵區的大角度反向散射過程。',
        },
        {
          id: 'ch6-8-q8',
          question: '在 Umklapp 散射中，電子初態 k、聲子波向量 q、電子末態 k\' 與倒晶格向量 G 之間滿足哪一條關係？',
          options: [
            'k\' = k + q',
            'k\' = k + q + G',
            'k\' = k · q + G',
            'k\' = G − q',
          ],
          answerIndex: 1,
          explanation: '一般 Normal 散射為 k\' = k + q；Umklapp 散射因跨越布里淵區邊界而需加上一個倒晶格向量平移回第一布里淵區，即 k\' = k + q + G。',
        },
        {
          id: 'ch6-8-q9',
          question: '當高溫區金屬的電阻率主要由 Umklapp 散射主導時，ρ_L 隨溫度 T 的典型行為為何？',
          options: [
            '與溫度無關的常數',
            '與 T 成反比（ρ_L ∝ 1/T）',
            '與 T 成線性正比（ρ_L ∝ T）',
            '隨溫度指數衰減',
          ],
          answerIndex: 2,
          explanation: '老師板書明確寫出 ρ_L ~ T for Umklapp scattering，並提醒幾乎所有金屬的高溫電阻率數據都呈線性上升趨勢。',
        },
      ],
    },
    {
      id: 'ch6-8-s4',
      title: '實驗驗證：純銅 RRR 與真實金屬的線性電阻率數據',
      timestampStart: '42:52',
      timestampEnd: '47:39',
      plainExplanation: [
        '為了讓理論落地，老師展示三組真實文獻的實驗數據，驗證前面講的 Matthiessen\'s rule、RRR 與高溫 Umklapp 線性行為。',
        '第一組是 **7 塊不同純度的純銅（Cu）樣品**（Guillet et al., arXiv:1503.01279）。把電阻率對溫度畫在一起時，所有樣品在**高溫區完全重合**（證明聲子散射 $\\rho_L$ 相同）；直到低溫區才分岔成 7 條水平線，分別停在各自的雜質電阻率 $\\rho_{\\text{imp}}$ 平台。最差樣品 A 的 RRR 是 $100$，最純樣品 G 的 RRR 高達 **$30{,}000$**！',
        '第二組是層狀金屬氧化物 **$\\text{PdCoO}_2$ 與 $\\text{PtCoO}_2$**（Nandi et al., npj Quant Mater 3, 66, 2018），其中 $\\text{PdCoO}_2$ 的殘餘電阻率極低，僅 $\\rho_{\\text{imp}}(0) \\sim 8 \\times 10^{-3}\\ \\mu\\Omega\\cdot\\text{cm}$。兩者在低溫各自平坦飽和，但在高溫區都呈現漂亮的**線性上升**（$\\rho_{zz} \\propto T$）。',
        '第三組則是老師自己研究團隊發表的成果——金屬 **$\\text{PdSn}_2$**（Chang et al., Phys. Rev. B 108, 205133, 2023）。在 $I \\perp c$、$B \\parallel c$ 的量測組態下（包含 $B = 0\\text{ T}$ 與 $B = 9\\text{ T}$），其 $\\text{RRR} = 15$，高溫區的 $\\rho_{xx}$ 同樣呈現典型的線性行為。老師說：你隨便上網搜尋任何一種金屬的電阻率數據，高溫幾乎都會看到這條由 Umklapp 散射主導的直線！',
      ],
      boardContent: [
        {
          type: 'table',
          label: '投影片整理：不同純度純銅（Cu）樣品之 RRR（Guillet et al., arXiv:1503.01279）',
          headers: ['樣品代號', 'A', 'B', 'C', 'D', 'E', 'F', 'G'],
          rows: [
            ['RRR 值', '100', '300', '863', '1,000', '3,000', '10,000', '30,000'],
            ['文獻來源 Ref.', '30', '30', '29', '30', '30', '30', '30'],
          ],
          note: '高溫區 7 條曲線幾乎完全重合；低溫區（< ~30 K）分岔，樣品 G 的雜質貢獻最低（約 5×10⁻⁵ μΩ·cm 級距）。',
        },
        {
          type: 'diagram',
          label: '實驗數據示意圖：純銅高溫重合與低溫分岔（重繪）',
          caption: '對應 Guillet et al. 的對數座標圖概念：樣品 A（RRR=100）至 G（RRR=30,000）在高溫區由相同的聲子散射主導而重疊，低溫區則依純度分岔飽和於各自的 ρ_imp。',
          svg: `<svg viewBox="0 0 560 230" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect width="560" height="230" fill="#ffffff" rx="8"/>
  <!-- Axes -->
  <line x1="72" y1="190" x2="505" y2="190" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="72" y1="190" x2="72" y2="28" stroke="#1e293b" stroke-width="1.8"/>
  <text x="290" y="216" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">溫度 T (K)（對數尺度示意）</text>
  <text x="22" y="112" transform="rotate(-90 22 112)" text-anchor="middle" font-size="13" font-weight="600" fill="#1e293b">電阻率 ρ (μΩ·cm)</text>
  <!-- Tick marks -->
  <text x="125" y="205" text-anchor="middle" font-size="11" fill="#475569">4</text>
  <text x="210" y="205" text-anchor="middle" font-size="11" fill="#475569">10</text>
  <text x="330" y="205" text-anchor="middle" font-size="11" fill="#475569">100</text>
  <text x="455" y="205" text-anchor="middle" font-size="11" fill="#475569">1000</text>
  <!-- High T overlap zone -->
  <rect x="315" y="34" width="175" height="90" rx="8" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.2"/>
  <text x="402" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">高溫區全部重合</text>
  <text x="402" y="71" text-anchor="middle" font-size="11" fill="#0369a1">Umklapp 散射主導</text>
  <!-- Curves converging at high T -->
  <path d="M 88 106 L 195 106 Q 260 106 320 82 L 465 38" fill="none" stroke="#dc2626" stroke-width="2"/>
  <path d="M 88 122 L 195 122 Q 260 120 320 82 L 465 38" fill="none" stroke="#ea580c" stroke-width="1.8"/>
  <path d="M 88 136 L 195 136 Q 265 132 320 82 L 465 38" fill="none" stroke="#ca8a04" stroke-width="1.8"/>
  <path d="M 88 150 L 195 150 Q 265 144 320 82 L 465 38" fill="none" stroke="#16a34a" stroke-width="1.8"/>
  <path d="M 88 164 L 195 164 Q 265 156 320 82 L 465 38" fill="none" stroke="#0284c7" stroke-width="1.8"/>
  <path d="M 88 178 L 195 178 Q 270 168 320 82 L 465 38" fill="none" stroke="#2563eb" stroke-width="2"/>
  <!-- Labels on left -->
  <text x="95" y="101" font-size="11" font-weight="700" fill="#dc2626">A (RRR = 100)</text>
  <text x="95" y="174" font-size="11" font-weight="700" fill="#2563eb">G (RRR = 30,000)</text>
  <!-- Note -->
  <text x="200" y="64" text-anchor="middle" font-size="11" fill="#475569">低溫區分岔 → 飽和於各自 ρ_imp</text>
</svg>`,
        },
        {
          type: 'table',
          label: '投影片其他金屬實測案例整理',
          headers: ['材料', '文獻來源', '關鍵數據與觀察'],
          rows: [
            ['PdCoO₂', 'Nandi et al., npj Quant Mater 3, 66 (2018)', 'ρ_imp(0) ~ 8×10⁻³ μΩ·cm；高溫 ρ_zz 隨 T 線性上升'],
            ['PtCoO₂', 'Nandi et al., npj Quant Mater 3, 66 (2018)', '低溫飽和於極小殘餘電阻率；高溫 ρ_zz 隨 T 線性上升'],
            ['PdSn₂', 'Chang et al., Phys. Rev. B 108, 205133 (2023)', '老師團隊論文；I ⊥ c, B ∥ c (0 T 與 9 T)，RRR = 15，高溫線性'],
          ],
        },
      ],
      teacherTips: [
        '在真實數據中判讀純度時，看高溫區是沒有用的（大家都重合），要看低溫區的殘餘電阻率平台與算出來的 RRR。',
      ],
      quiz: [
        {
          id: 'ch6-8-q10',
          question: '在 7 塊不同純度的純銅（Cu）電阻率實驗數據中，樣品 A（RRR = 100）與樣品 G（RRR = 30,000）的曲線在哪個溫區重合、在哪個溫區分岔？',
          options: [
            '低溫區重合、高溫區分岔',
            '高溫區重合、低溫區分岔',
            '在所有溫度下都完全重合',
            '在所有溫度下都完全平行分離',
          ],
          answerIndex: 1,
          explanation: '高溫區由純銅相同的晶格聲子（Umklapp 散射）主導，因此全部重合；低溫區聲子凍結後由雜質濃度決定 ρ_imp，故分岔成不同高度的平台。',
        },
        {
          id: 'ch6-8-q11',
          question: '老師舉自家團隊發表的 PdSn₂（Chang et al., PRB 2023, RRR = 15）以及 PdCoO₂/PtCoO₂ 實驗數據，最主要是為了說明什麼現象？',
          options: [
            '金屬在高溫區普遍呈現由 Umklapp 散射主導的線性電阻率 ρ ∝ T',
            '只有元素銅才能定義 RRR，化合物無法量測電阻率',
            '金屬在低溫區電阻率一定會掉到零成為超導體',
            '外加 9 T 磁場會讓金屬變成絕緣體',
          ],
          answerIndex: 0,
          explanation: '這幾組實驗數據共同展示了金屬在低溫飽和於雜質電阻率 ρ_imp，而在高溫區皆呈現典型的線性電阻率行為 ρ ∝ T（Umklapp 散射）。',
        },
      ],
    },
    {
      id: 'ch6-8-s5',
      title: '磁場中的電子運動方程式（無碰撞極限）',
      timestampStart: '47:40',
      timestampEnd: '50:51',
      plainExplanation: [
        '到目前為止，我們討論電阻率時都假設**零磁場**（$\\mathbf{B} = 0$）。在影片最後幾分鐘，老師開啟了新主題：**磁場中的運動（Motion in magnetic fields）**。',
        '先從最單純的理想狀況切入——假設電子在材料內移動時**完全沒有碰撞（without collisions）**，可以自由加速。那麼根據牛頓第二定律與德布羅意動量關係 $\\mathbf{p} = \\hbar \\mathbf{k}$，外力等於質量乘加速度 $m \\frac{d\\mathbf{v}}{dt}$，也等於動量變化率 $\\hbar \\frac{d\\mathbf{k}}{dt}$。',
        '同時施加電場 $\\mathbf{E}$ 與磁場 $\\mathbf{B}$ 時，電子（電荷 $q = -e$）受到的總外力就是**靜電力**加上**勞倫茲磁力（Lorentz force）**：$-e(\\mathbf{E} + \\mathbf{v} \\times \\mathbf{B})$。老師在寫完這條關鍵的無碰撞運動方程式後，宣布中場休息 10 分鐘，下半堂課將繼續推導磁場效應。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '無碰撞極限下電子在電磁場中的運動方程式',
          latex: '\\mathbf{F} = m \\frac{d\\mathbf{v}}{dt} = \\hbar \\frac{d\\mathbf{k}}{dt} = -e\\left(\\mathbf{E} + \\mathbf{v} \\times \\mathbf{B}\\right)',
          note: '適用前提：Without collisions（無碰撞）。括號內第一項為電場力（qE），第二項為勞倫茲磁力（qv×B）；因電子帶負電，代回 q = −e。',
        },
      ],
      teacherTips: [
        '寫向量方程式時記得把 $\\mathbf{F}, \\mathbf{v}, \\mathbf{k}, \\mathbf{E}, \\mathbf{B}$ 的向量符號標清楚，並特別留意電子電荷的負號 $-e$。',
        '牢記這條式子的前提是「無碰撞（without collisions）」。',
      ],
      quiz: [
        {
          id: 'ch6-8-q12',
          question: '在同時存在電場 E 與磁場 B 且「無碰撞」的條件下，電子的半經典運動方程式為何？',
          options: [
            'ħ dk/dt = +e(E + v × B)',
            'ħ dk/dt = −e(E + v × B)',
            'ħ dk/dt = −e(E − v × B) − mv/τ',
            'm dv/dt = −e(B × E)',
          ],
          answerIndex: 1,
          explanation: '電子電荷為 q = −e，受到的總力為 qE + q(v × B) = −e(E + v × B)；無碰撞時沒有阻力項，等於 ħ dk/dt。',
        },
        {
          id: 'ch6-8-q13',
          question: '公式 ħ dk/dt = −e(E + v × B) 必須滿足下列哪一個重要前提？',
          options: [
            '溫度必須等於 0 K',
            '電子在材料中移動時沒有碰撞（without collisions）',
            '必須是半導體材料才適用',
            '磁場 B 必須與電場 E 平行',
          ],
          answerIndex: 1,
          explanation: '老師在黑板標題與結尾特別強調 Without collisions，有碰撞時還需額外考慮鬆弛時間 τ 的阻尼項。',
        },
        {
          id: 'ch6-8-q14',
          question: '在前面討論歐姆定律與金屬電阻率 ρ 時，外加磁場 B 的條件為何？',
          options: [
            'B = 9 T',
            'B = 1 T',
            'B = 0（零磁場）',
            '任意強磁場皆相同',
          ],
          answerIndex: 2,
          explanation: '老師在 48:04 明確提醒：前面定義與討論電阻率時，電子都是在零磁場（zero field）下運動，本節末尾才開始引入外加磁場效應。',
        },
      ],
    },
  ],
};
