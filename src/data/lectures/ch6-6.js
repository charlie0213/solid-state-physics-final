export default {
  id: 'ch6-6',
  code: 'CH6-6',
  chapter: 6,
  title: '電子熱容量線性律、實驗分離與重費米子（附歐姆定律導論）',
  date: '2026-11-23',
  duration: '49:54',
  youtubeId: 'h3HdgSAw7t4',
  youtubeUrl: 'https://www.youtube.com/watch?v=h3HdgSAw7t4',
  overview:
    '本集完成自由電子氣體熱容量的最後一哩路：從上集的無因次積分 Eq. (32) 出發，在相對於費米溫度 T_F 的低溫極限下將下限替換為 −∞，利用標準積分值 π²/3 導出著名的線性電子熱容量 Eq. (34)：C_el = γT。接著展開 Sommerfeld 係數 γ，揭示它強烈相依於電子質量 m。後半段進入課本未詳寫的實驗分析：結合第 5 章聲子熱容量 C_ph ≈ AT³（適用 T < Θ_D/50），說明如何用 C/T 對 T² 作圖分離截距 γ 與斜率 A，並透過 Kittel Table 2、矽/鍺空白陷阱與重費米子材料 CeNi₂₋δ(As₁₋ₓPₓ)₂ 帶出有效質量 m* 與準粒子概念。最後簡短切入金屬電導率與歐姆定律，推導穩態漂移速度 v = −(e/m)Eτ。',
  examHighlights: [
    {
      tag: '免背提示',
      title: '標準積分 ∫₋∞^∞ x² eˣ/(eˣ+1)² dx = π²/3 不用背、不用推導',
      detail: '老師明確交代不需要背誦 π²/3 這個數值，也不必會數學系的推導過程；若考試考電子熱容量推導，題目會直接提供這個積分結果。',
      timestamp: '04:48',
      seconds: 288,
    },
    {
      tag: '觀念必考',
      title: '「低溫極限」有兩把不同的尺：T ≪ T_F 與 T < Θ_D/50',
      detail: '電子線性熱容量 C_el = γT 的低溫條件是相對於費米溫度 T_F（室溫 300 K 也算低溫，所以室溫以下永遠適用）；但聲子 T³ 律 C_ph ≈ AT³ 必須相對於德拜溫度 Θ_D（通常需 T < Θ_D/50，約 20 K 以下）才成立。',
      timestamp: '01:25',
      seconds: 85,
    },
    {
      tag: '實驗核心',
      title: 'C/T vs T² 線性作圖法：截距是 γ，斜率是 A',
      detail: '將低溫總熱容量 C_tot = γT + AT³ 兩邊同除以 T 得到 C_tot/T = γ + AT²。以 C/T 為縱軸、T² 為橫軸作圖，y 軸截距即為電子係數 γ，直線斜率即為聲子係數 A。',
      timestamp: '23:28',
      seconds: 1408,
    },
    {
      tag: '課堂 Quiz',
      title: '為什麼 Kittel Table 2 中矽（Si）與鍺（Ge）沒有 γ 值？',
      detail: 'Si 與 Ge 是半導體，低溫下沒有自由傳導電子，因此理論上 γ 嚴格為 0；如果在實驗上測到純矽有非零的 γ 值，代表樣品不純、含有雜質貢獻。',
      timestamp: '26:49',
      seconds: 1609,
    },
    {
      tag: '進階重點',
      title: 'γ 強烈依賴有效質量 m*，可判斷電子交互作用強弱',
      detail: '一般金屬的 γ 約在 1–10 mJ·mol⁻¹·K⁻²（如 Cu 為 0.695，Sc 為 10.7）；重費米子材料可高達 ~1200 mJ·mol⁻¹·K⁻²，代表 m*/m₀ ~ 10³，電子間存在極強關聯並形成重準粒子（heavy quasiparticle）。',
      timestamp: '35:48',
      seconds: 2148,
    },
    {
      tag: '符號易混',
      title: '區分兩個 τ：熱容量的 τ = k_B T 與電導率的碰撞時間 τ',
      detail: '本集前半段 Eq. (32) 中的 τ 代表熱能量 k_B T；但最後電導率單元引入的 τ 則是電子兩次碰撞之間的平均時間（time between collisions），兩者物理意義完全不同，務必依上下文區分。',
      timestamp: '48:08',
      seconds: 2888,
    },
  ],
  sections: [
    {
      id: 'ch6-6-s1',
      title: '低溫極限下限替換與電子熱容量線性律 Eq. (34)',
      timestampStart: '00:16',
      timestampEnd: '08:06',
      plainExplanation: [
        '上集推導到 **Eq. (32)**，已經只差臨門一腳！我們注意到這個積分唯一的麻煩在於下限是 $-E_F / \\tau$（其中 $\\tau = k_B T$）。',
        '這裡老師特別提醒大家不要誤解「**低溫極限（low-T limit）**」的意思：高低溫永遠取決於你拿什麼當基準。對金屬裡的自由電子氣而言，基準是高達數萬度（$\\sim 10^5\\text{ K}$）的費米溫度 $T_F$。因此就連室溫 $300\\text{ K}$ 也遠小於 $T_F$，在這個尺度下**幾乎所有日常溫度都算低溫**。',
        '當 $T \\ll T_F$ 時，分母 $\\tau = k_B T$ 遠小於分子 $E_F$，所以積分下限 $-E_F/\\tau$ 會趨近於負無窮大 $-\\infty$。一旦把下限替換為 $-\\infty$，這個定積分就成為微積分課本封底常見的標準積分，數值精確等於 $\\pi^2 / 3$。',
        '代回 Eq. (32) 就得到本節最重要的結論 **Eq. (34)**：$C_{el} = \\frac{1}{3}\\pi^2 D(E_F) k_B^2 T$。凝態物理學家習慣把前面那一串與溫度無關的常數打包成希臘字母 $\\gamma$（Sommerfeld coefficient），寫成極為簡潔的 **$C_{el} = \\gamma T$**——電子對熱容量的貢獻與溫度呈**線性正比**，而且換一種金屬測量時，公式裡唯一會改變的因子就是費米能處的狀態密度 $D(E_F)$。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '接續上集的無因次積分 — Eq. (32)',
          latex: 'C_{el} = k_B^2 T \\cdot D(E_F) \\int_{-E_F/\\tau}^{\\infty} dx \\, x^2 \\frac{e^x}{(e^x + 1)^2} \\qquad (32)',
          note: '其中 τ ≡ k_B T，x ≡ (E − E_F)/τ。',
        },
        {
          type: 'derivation',
          label: '低溫極限替換與標準積分代入 → Eq. (34)',
          steps: [
            '\\text{Low-}T\\text{ limit } (T \\ll T_F) : \\quad -\\frac{E_F}{\\tau} = -\\frac{E_F}{k_B T} = -\\frac{T_F}{T} \\to -\\infty',
            'C_{el} = k_B^2 T \\cdot D(E_F) \\underbrace{\\int_{-\\infty}^{\\infty} dx \\, x^2 \\frac{e^x}{(e^x + 1)^2}}_{=\\, \\pi^2 / 3}',
            'C_{el} = \\frac{1}{3} \\pi^2 D(E_F) k_B^2 T = \\gamma \\cdot T \\qquad (34)',
          ],
          note: '板書以橘色粉筆在大括號下方標記標準積分值 π²/3。老師強調不必背誦也不必推導，考試會直接提供。',
        },
        {
          type: 'interactive',
          widget: 'fermi-dirac',
        },
      ],
      teacherTips: [
        '考試若考電子熱容量推導，題目會給你 $\\int_{-\\infty}^{\\infty} x^2 \\frac{e^x}{(e^x+1)^2}\\,dx = \\frac{\\pi^2}{3}$，不用花時間死背。',
        '務必看懂物理結構：$\\gamma = \\frac{1}{3}\\pi^2 D(E_F) k_B^2$ 是一個材料相依但**不隨溫度改變**的常數。不同金屬之間只有 $D(E_F)$ 不同。',
      ],
      quiz: [
        {
          id: 'ch6-6-q1',
          question: '在推導 Eq. (34) 時，為何可以把積分下限 −E_F/τ 替換成 −∞？',
          options: [
            '因為在 T ≪ T_F 的條件下（包含室溫），分母 τ = k_B T 遠小於 E_F，使 −E_F/τ 趨近於 −∞',
            '因為電子能量在低溫下會變成負無窮大',
            '因為狀態密度 D(E) 在 E < 0 時無窮大',
            '因為微積分規定所有無因次積分的下限都必須是 −∞',
          ],
          answerIndex: 0,
          explanation: '金屬的費米溫度 T_F ~ 10⁵ K，因此即使在室溫下 T/T_F 仍然極小，−E_F/(k_B T) = −T_F/T 是非常大的負數，可以安全地近似為 −∞。',
        },
        {
          id: 'ch6-6-q2',
          question: '根據 Eq. (34)：C_el = (1/3)π² D(E_F) k_B² T = γT，在低溫下電子對熱容量的貢獻與溫度 T 呈什麼關係？',
          options: [
            '與 T³ 成正比',
            '與 T 成線性正比',
            '與 T² 成正比',
            '與溫度 T 無關（常數）',
          ],
          answerIndex: 1,
          explanation: 'π²/3、k_B² 與費米能處的狀態密度 D(E_F) 都不隨溫度改變，全部合併為常數 γ，因此電子熱容量 C_el = γT 與溫度 T 成線性正比。T³ 才是聲子的貢獻。',
        },
        {
          id: 'ch6-6-q3',
          question: '比較兩種不同的自由電子金屬，在 C_el = (1/3)π² D(E_F) k_B² T 中，哪一個因子會隨材料而改變？',
          options: [
            '波茲曼常數 k_B',
            '標準積分值 π²/3',
            '費米能處的狀態密度 D(E_F)',
            '溫度的一次方 T',
          ],
          answerIndex: 2,
          explanation: 'π²/3 與 k_B 都是普適物理常數；不同金屬之間唯一改變的就是費米能階上的狀態密度 D(E_F)。',
        },
      ],
    },
    {
      id: 'ch6-6-s2',
      title: '展開 Sommerfeld 係數 γ：與電子質量 m 的強烈相依性',
      timestampStart: '08:06',
      timestampEnd: '15:09',
      plainExplanation: [
        '既然 $\\gamma = \\frac{1}{3}\\pi^2 D(E_F) k_B^2$，我們就可以把前幾集推導過的三維自由電子氣公式代進去，看看 $\\gamma$ 到底藏著哪些材料資訊。',
        '先代入費米能處的狀態密度 $D(E_F) = \\frac{3N}{2E_F}$，立刻得到 $\\gamma = \\frac{\\pi^2 N}{2E_F} k_B^2$。接著再把三維自由電子氣的費米能 $E_F = \\frac{\\hbar^2}{2m}\\left(\\frac{3\\pi^2 N}{V}\\right)^{2/3}$ 代入分母。',
        '整理後可以清楚看到 $\\gamma$ 由常數、電子數 $N$、體積 $V$ 以及電子質量 $m$ 決定。老師指出一個關鍵的實驗事實：對大多數金屬材料而言，**$N$ 與 $V$ 的變化幅度其實不大**（通常不會相差到 10 倍），真正能劇烈改變 $\\gamma$ 的參數是 **質量 $m$**。',
        '你可能會疑惑：「電子不就是電子嗎？每種材料的電子質量 $m$ 應該都一樣啊！」老師在此先埋下伏筆：在真實固體中，實驗量測到的 $\\gamma$ 反映的其實是包含交互作用的「有效質量 $m^*$」，我們待會在實驗數據裡就會親眼看到它的驚人差異。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '三維自由電子氣的前置公式回顧',
          latex: 'D(E_F) = \\frac{3N}{2E_F}, \\qquad E_F = \\frac{\\hbar^2}{2m} \\left( \\frac{3\\pi^2 N}{V} \\right)^{2/3}',
          note: 'N 為總電子（軌域）數，V 為晶體體積，m 為電子質量。',
        },
        {
          type: 'derivation',
          label: '將 D(E_F) 與 E_F 依序代入 γ（完整正確推導）',
          steps: [
            '\\gamma = \\frac{1}{3} \\pi^2 D(E_F) k_B^2 = \\frac{1}{3} \\pi^2 \\left( \\frac{3N}{2E_F} \\right) k_B^2 = \\frac{\\pi^2 N}{2E_F} k_B^2',
            '\\gamma = \\frac{\\pi^2 N k_B^2}{2} \\cdot \\frac{2m}{\\hbar^2} \\left( \\frac{V}{3\\pi^2 N} \\right)^{2/3}',
            '\\gamma = \\left( \\frac{\\pi^2 N V^2}{9} \\right)^{1/3} \\frac{k_B^2}{\\hbar^2} \\, m',
          ],
          note: '因次檢驗：[k_B²] = J²/K²，[m V^{2/3}/ħ²] = (kg·m²)/(J²·s²) = J⁻¹，相乘為 J/K² = [C/T]，完全正確。',
        },
        {
          type: 'note',
          label: '板書勘誤註記（11:24–14:20）',
          text: '老師在黑板上最後一行寫成 γ = (NV²/9)^{1/3} · (1/(πħ²)) · m，有兩處小筆誤：① 漏抄了前一行的 k_B²；② π 的次方應為 π² · (π²)^{-2/3} = π^{2/3}（可併入括號內寫作 π²NV²/9 的 1/3 次方），而非 1/π。不過老師在課堂上要強調的核心物理結論「γ strongly depends on m（且與 m 成正比）」完全正確。',
        },
      ],
      teacherTips: [
        '因為大多數金屬的 $N$ 與 $V$ 量級相近，**量測 $\\gamma$ 就等於在量測該材料電子的質量 $m$**。',
        '老師提到自己在物理系六樓的實驗室就是靠量測低溫熱容量取得 $\\gamma$，進而研究材料中的電子交互作用強度。',
      ],
      quiz: [
        {
          id: 'ch6-6-q4',
          question: '將三維自由電子氣的 D(E_F) = 3N/(2E_F) 代入 γ = (1/3)π² D(E_F) k_B² 後，得到什麼結果？',
          options: [
            'γ = (π² N / 2E_F) k_B²',
            'γ = (3π² N / 2E_F) k_B²',
            'γ = (π² E_F / 2N) k_B²',
            'γ = (2π² N / 3E_F) k_B²',
          ],
          answerIndex: 0,
          explanation: '前方的 1/3 與 D(E_F) = 3N/(2E_F) 分子中的 3 約分消掉，剩下 (π²N / 2E_F) k_B²。',
        },
        {
          id: 'ch6-6-q5',
          question: '在三維自由電子模型中，Sommerfeld 係數 γ 與電子質量 m 之間是什麼關係？',
          options: [
            '與 m 成反比（γ ∝ 1/m）',
            '與 m 成正比（γ ∝ m）',
            '與 m² 成正比（γ ∝ m²）',
            '與 m 無關',
          ],
          answerIndex: 1,
          explanation: '由於 E_F ∝ 1/m，而 γ ∝ 1/E_F，因此 γ 與電子質量 m 成一次方正比（γ ∝ m）。',
        },
        {
          id: 'ch6-6-q6',
          question: '老師強調在不同金屬之間，哪一個參數最能造成 γ 的劇烈變化？',
          options: [
            '波茲曼常數 k_B',
            '晶體體積 V',
            '總電子數 N',
            '電子（有效）質量 m',
          ],
          answerIndex: 3,
          explanation: '不同金屬的 N 與 V 通常差異不到 10 倍，且只有 1/3 與 2/3 次方；唯有有效質量 m 可因強交互作用相差數百到一千倍，導致 γ 劇烈變化。',
        },
      ],
    },
    {
      id: 'ch6-6-s3',
      title: '金屬總熱容量實驗：分離電子項 γT 與聲子項 AT³',
      timestampStart: '15:09',
      timestampEnd: '28:30',
      plainExplanation: [
        '接下來老師補充一段**課本沒有寫得這麼細、但做實驗一定要懂**的重點：當你把一塊非磁性金屬拿去量測低溫熱容量時，測到的總熱容量 $C_{\\text{tot}}$ 其實包含兩個來源——**自由電子（$C_{el}$）**與**晶格骨架振動的聲子（phonon, $C_{\\text{ph}}$）**。',
        '課本第 5 章（本課程跳過未教）推導出聲子的熱容量公式非常複雜，但在足夠低的溫度 **$T < \\Theta_D / 50$** 時，所有材料的聲子熱容量都會簡化為簡單的立方律：**$C_{\\text{ph}} \\cong A T^3$**。這裡 $\\Theta_D$ 叫做**德拜溫度（Debye temperature）**，它將材料晶格振動的能量尺度換算成溫度；大多數材料的 $\\Theta_D$ 落在 $100$ 到 $1000\\text{ K}$ 之間。舉例來說，若某材料的 $\\Theta_D = 500\\text{ K}$，那麼只有在 $500/50 = 10\\text{ K}$ 以下才能放心使用 $AT^3$。',
        '把兩項相加得到 $C_{\\text{tot}} = \\gamma T + A T^3$。為了從實驗數據把 $\\gamma$ 和 $A$ 漂亮地分離出來，我們把兩邊**同除以溫度 $T$**：$\\frac{C_{\\text{tot}}}{T} = \\gamma + A T^2$。如此一來，只要以 $C/T$ 為縱軸、$T^2$ 為橫軸作圖，低溫區就會是一條直線——**截距直接讀出 $\\gamma$，斜率直接讀出 $A$**！',
        '投影片中展示了課本的鉀（Potassium, K）數據，以及老師實驗室實測的純銅（Cu）數據。注意到純銅的 $C_p/T$ vs $T^2$ 並不是一路都是直線，只在 $T^2 \\lesssim 50\\text{ K}^2$ 以下呈線性，溫度更高時就偏離了——這正是因為超過了 $T < \\Theta_D/50$ 的條件，晶格貢獻必須加上高階項 $C_{\\text{lat}} = \\beta T^3 + \\alpha T^5$。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '低溫金屬總熱容量與線性化作圖式',
          latex: 'C_{\\text{tot}} = C_{el} + C_{\\text{ph}} = \\gamma T + A T^3 \\quad \\Longrightarrow \\quad \\frac{C_{\\text{tot}}}{T} = \\gamma + A T^2',
          note: '忽略磁性等額外貢獻。C_el = γT 在 T ≪ T_F（室溫以下）皆成立；但 C_ph ≈ AT³ 僅在 T < Θ_D / 50（約 20 K 以下）成立。若溫度不夠低，需寫成 C_lat = βT³ + αT⁵。',
        },
        {
          type: 'diagram',
          label: '重繪：C/T vs T² 線性擬合示意（左：課本 K 數據；右：實驗室 Cu 數據）',
          caption: '左圖重繪課本鉀（K）的線性區間，擬合線 C/T = 2.08 + 2.57 T²；右圖重繪純銅（Cu）實測曲線，當 T² 超過約 50 K² 時開始偏離低溫線性（T > Θ_D/50，需加入 αT⁵ 高階項）。',
          svg: `<svg viewBox="0 0 680 230" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect width="680" height="230" fill="#ffffff" rx="8"/>
  <!-- Left Plot: Potassium -->
  <g transform="translate(55, 25)">
    <text x="120" y="-6" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">Potassium (K) — 課本低溫區</text>
    <line x1="0" y1="160" x2="240" y2="160" stroke="#334155" stroke-width="1.5"/>
    <line x1="0" y1="160" x2="0" y2="10" stroke="#334155" stroke-width="1.5"/>
    <!-- Ticks Y: 2.0 to 3.0 -->
    <text x="-8" y="164" text-anchor="end" font-size="10" fill="#475569">2.0</text>
    <text x="-8" y="89" text-anchor="end" font-size="10" fill="#475569">2.5</text>
    <text x="-8" y="14" text-anchor="end" font-size="10" fill="#475569">3.0</text>
    <line x1="-4" y1="85" x2="0" y2="85" stroke="#334155"/>
    <line x1="-4" y1="10" x2="0" y2="10" stroke="#334155"/>
    <!-- Ticks X: 0 to 0.3 -->
    <text x="0" y="176" text-anchor="middle" font-size="10" fill="#475569">0</text>
    <text x="80" y="176" text-anchor="middle" font-size="10" fill="#475569">0.1</text>
    <text x="160" y="176" text-anchor="middle" font-size="10" fill="#475569">0.2</text>
    <text x="240" y="176" text-anchor="middle" font-size="10" fill="#475569">0.3</text>
    <line x1="80" y1="160" x2="80" y2="164" stroke="#334155"/>
    <line x1="160" y1="160" x2="160" y2="164" stroke="#334155"/>
    <line x1="240" y1="160" x2="240" y2="164" stroke="#334155"/>
    <text x="120" y="194" text-anchor="middle" font-size="11" fill="#1e293b">T² (K²)</text>
    <text x="-38" y="85" text-anchor="middle" font-size="11" fill="#1e293b" transform="rotate(-90 -38 85)">C/T (mJ/mol·K²)</text>
    <!-- Line: C/T = 2.08 + 2.57 T^2 => T^2=0: 2.08 (y=148); T^2=0.3: 2.851 (y=32.35) -->
    <line x1="0" y1="148" x2="240" y2="32.4" stroke="#2563eb" stroke-width="2"/>
    <circle cx="0" cy="148" r="4" fill="#dc2626"/>
    <text x="8" y="146" font-size="10" font-weight="600" fill="#dc2626">截距 γ = 2.08</text>
    <text x="105" y="54" font-size="10" fill="#2563eb" font-weight="600">C/T = 2.08 + 2.57 T²</text>
    <text x="130" y="68" font-size="10" fill="#475569">(斜率 A = 2.57)</text>
    <!-- Sample dots along line -->
    <circle cx="48" cy="124.8" r="2.5" fill="#0f172a"/>
    <circle cx="72" cy="113.3" r="2.5" fill="#0f172a"/>
    <circle cx="96" cy="101.7" r="2.5" fill="#0f172a"/>
    <circle cx="128" cy="86.3" r="2.5" fill="#0f172a"/>
    <circle cx="160" cy="70.9" r="2.5" fill="#0f172a"/>
    <circle cx="192" cy="55.5" r="2.5" fill="#0f172a"/>
    <circle cx="224" cy="40.1" r="2.5" fill="#0f172a"/>
  </g>
  <!-- Right Plot: Copper -->
  <g transform="translate(390, 25)">
    <text x="120" y="-6" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">Pure Copper (Cu) — 實驗室實測示意</text>
    <line x1="0" y1="160" x2="240" y2="160" stroke="#334155" stroke-width="1.5"/>
    <line x1="0" y1="160" x2="0" y2="10" stroke="#334155" stroke-width="1.5"/>
    <!-- Ticks Y: 0 to 6 -->
    <text x="-8" y="164" text-anchor="end" font-size="10" fill="#475569">0</text>
    <text x="-8" y="114" text-anchor="end" font-size="10" fill="#475569">2</text>
    <text x="-8" y="64" text-anchor="end" font-size="10" fill="#475569">4</text>
    <text x="-8" y="14" text-anchor="end" font-size="10" fill="#475569">6</text>
    <!-- Ticks X: 0 to 100 -->
    <text x="0" y="176" text-anchor="middle" font-size="10" fill="#475569">0</text>
    <text x="120" y="176" text-anchor="middle" font-size="10" fill="#475569">50</text>
    <text x="240" y="176" text-anchor="middle" font-size="10" fill="#475569">100</text>
    <line x1="120" y1="160" x2="120" y2="10" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>
    <text x="120" y="194" text-anchor="middle" font-size="11" fill="#1e293b">T² (K²)</text>
    <text x="-30" y="85" text-anchor="middle" font-size="11" fill="#1e293b" transform="rotate(-90 -30 85)">Cₚ/T (mJ/mol·K²)</text>
    <!-- Linear region T^2 < 50 -->
    <line x1="0" y1="142.6" x2="120" y2="103" stroke="#dc2626" stroke-width="2.5"/>
    <!-- Upward deviation for T^2 > 50 (alpha T^4 in C/T) -->
    <path d="M 120 103 Q 175 80 240 48" fill="none" stroke="#0f172a" stroke-width="2.2"/>
    <circle cx="0" cy="142.6" r="3.5" fill="#dc2626"/>
    <text x="6" y="154" font-size="9.5" fill="#dc2626" font-weight="600">γ ≈ 0.695</text>
    <text x="58" y="28" text-anchor="middle" font-size="10" fill="#dc2626" font-weight="600">線性區 (T &lt; Θ_D/50)</text>
    <text x="182" y="28" text-anchor="middle" font-size="10" fill="#334155">偏離線性</text>
    <text x="182" y="42" text-anchor="middle" font-size="9.5" fill="#64748b">(需加 αT⁵ 項)</text>
  </g>
</svg>`,
        },
        {
          type: 'table',
          label: '課本 Table 2 精選金屬電子熱容量常數 γ（單位：mJ·mol⁻¹·K⁻²）',
          headers: ['元素', '實驗觀測 γ_obs', '自由電子理論 γ_free', '熱有效質量比 m_th / m', '備註'],
          rows: [
            ['Li', '1.63', '0.749', '2.18', '鹼金屬'],
            ['Na', '1.38', '1.094', '1.26', '鹼金屬'],
            ['K', '2.08', '1.668', '1.25', '課本圖表範例'],
            ['Cu', '0.695', '0.505', '1.38', '老師強調數值很小（< 1）'],
            ['Ag', '0.646', '0.645', '1.00', '幾乎等於自由電子理論值'],
            ['Au', '0.729', '0.642', '1.14', '貴金屬'],
            ['Al', '1.35', '0.912', '1.48', '三價簡單金屬'],
            ['Sc', '10.7', '—', '—', '純金屬中最大之一（~10）'],
            ['Y', '10.2', '—', '—', '過渡金屬（~10）'],
            ['La', '10.', '—', '—', '過渡/稀土金屬（~10）'],
            ['Si / Ge', '空白（0）', '—', '—', '半導體：無自由電子，測到非零代表有雜質'],
          ],
          note: '資料摘自 Kittel 課本 Table 2（N. Phillips & N. Pearlman 整理）。老師於 26:49 特別抽考 Si 為何沒有 γ 值。',
        },
      ],
      teacherTips: [
        '記住**兩把溫度尺**：問「$C_{el} = \\gamma T$ 在室溫成立嗎？」答案是**成立**（因為室溫 $\\ll T_F$）；問「$C_{\\text{ph}} = AT^3$ 在室溫成立嗎？」答案是**不成立**（因為室溫遠高於 $\\Theta_D/50$）。',
        '課堂 Quiz：若某人拿一塊矽（Si）去量低溫熱容量，擬合出非零的截距 $\\gamma$，這代表那塊矽不純（有雜質貢獻）。',
      ],
      quiz: [
        {
          id: 'ch6-6-q7',
          question: '某金屬的德拜溫度 Θ_D = 500 K，依課堂介紹的經驗準則，聲子熱容量大致在什麼溫度以下才會遵守 C_ph ≈ AT³？',
          options: [
            '500 K 以下',
            '250 K 以下',
            '50 K 以下',
            '10 K 以下',
          ],
          answerIndex: 3,
          explanation: '德拜 T³ 近似的經驗條件是 T < Θ_D / 50。代入 Θ_D = 500 K 得 500 / 50 = 10 K。',
        },
        {
          id: 'ch6-6-q8',
          question: '實驗上將低溫金屬熱容量數據整理成縱軸 C/T、橫軸 T² 作圖，圖中直線的「截距」與「斜率」分別代表什麼？',
          options: [
            '截距為聲子係數 A，斜率為電子係數 γ',
            '截距為電子係數 γ，斜率為聲子係數 A',
            '截距為費米能 E_F，斜率為德拜溫度 Θ_D',
            '截距為 0，斜率為 γ + A',
          ],
          answerIndex: 1,
          explanation: '由 C_tot = γT + AT³ 兩邊同除 T 得 C_tot/T = γ + AT²。對應直線方程式 y = b + mx，y 軸截距是 γ，斜率是 A。',
        },
        {
          id: 'ch6-6-q9',
          question: '在 Kittel Table 2 中，為什麼矽（Si）與鍺（Ge）的 γ 值欄位是空白的？',
          options: [
            '因為它們太硬，無法用儀器測量熱容量',
            '因為它們是半導體，低溫下沒有自由電子貢獻，理論上 γ = 0（測到非零代表含雜質）',
            '因為它們的 γ 值大於 1000 mJ·mol⁻¹·K⁻²，表格寫不下',
            '因為它們是非磁性材料',
          ],
          answerIndex: 1,
          explanation: 'Si 與 Ge 為半導體，沒有自由電子氣體的線性熱容量貢獻，純樣品的 γ 應為 0；若實驗測到非零截距，代表樣品中含有雜質。',
        },
      ],
    },
    {
      id: 'ch6-6-s4',
      title: '有效質量 m*、準粒子與重費米子系統（含實驗限制）',
      timestampStart: '28:30',
      timestampEnd: '40:51',
      plainExplanation: [
        '回到剛才埋下的伏筆：在論文與課本裡，我們會區分兩個質量符號——**裸電子質量 $m_0$（bare electron mass）**是真空中孤立自由電子的質量；而**有效質量 $m^*$（effective mass）**則是電子在真實固體裡運動時「看起來」的質量。',
        '為什麼電子質量會變大？除了週期表下方重元素有較多電子以外，更重要的是在低溫的固體裡，**電子彼此之間其實「看得見」，存在交互作用（interactions）**！老師用一個直觀的類比：根據愛因斯坦的質能等效 $E = mc^2$，當我們量測熱容量時，量到的不只是電子本身，還包含了電子之間的交互作用能量，這些能量在 $\\gamma$ 裡就會以「變重的質量 $m^*$」呈現出來。',
        '一般純金屬（例如 Kittel Table 2 中最高的 Sc、Y、La），$\\gamma$ 最大也就在 **$10\\text{ mJ}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-2}$** 左右，銅甚至不到 $1$（$0.695$）。但在強關聯電子化合物中，情況完全改觀！投影片展示論文 Chen et al. (*Sci. Rep.* 9, 12307, 2019) 的材料 $\\text{CeNi}_{2-\\delta}(\\text{As}_{1-x}\\text{P}_x)_2$，在極低溫（$T \\to 0.3\\text{ K}$，$T^2 \\approx 0.09\\text{ K}^2$）時，**$C/T$ 高達 $1200\\text{ mJ}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-2}$**——是一般金屬的幾百到一千倍，意味著 **$m_{\\text{eff}} / m \\sim 10^3$**。',
        '在這種系統裡，我們不能再把電子當成互不理睬的單獨粒子，而必須把「**電子 + 它與周圍其他電子的強交互作用**」整體打包成一種新的粒子，稱作**準粒子（quasiparticle）**。因為它的有效質量極重，這類材料被稱為**重費米子（heavy fermions）**。',
        '最後老師也提醒了熱容量量測（原理：$C = \\Delta Q / \\Delta T$）的一個重要實驗限制：必須有夠大的樣品質量才量得到微弱的熱量變化。因此**熱容量只能量測可以用鑷子夾取的塊材（bulk），無法量測薄膜（thin film）或單層石墨烯（graphene）**——因為如果把薄膜長在基板上，量到的訊號幾乎 100% 來自基板，薄膜的貢獻完全被淹沒。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '熱有效質量比與熱容量基本定義',
          latex: '\\frac{m_{\\text{th}}}{m} = \\frac{m^*}{m_0} = \\frac{\\gamma_{\\text{obs}}}{\\gamma_{\\text{free}}}, \\qquad C = \\frac{\\Delta Q}{\\Delta T}',
          note: '透過量測 γ_obs 與自由電子理論值 γ_free 的比值，可直接評估材料中電子交互作用的強弱。',
        },
        {
          type: 'diagram',
          label: '概念圖解：從裸電子到重準粒子（Heavy Quasiparticle）',
          caption: '強電子關聯系統中，單一裸電子 |e⁻⟩ 與周圍電子交互作用雲（interaction cloud）結合，表現出如同單一粒子但有效質量極大（m*/m₀ ~ 10³）的準粒子 |qp⁻⟩。',
          svg: `<svg viewBox="0 0 640 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect width="640" height="165" fill="#ffffff" rx="8"/>
  <!-- Left: Bare Electron -->
  <g transform="translate(130, 75)">
    <rect x="-85" y="-50" width="170" height="100" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <!-- Wave/interaction arrow -->
    <path d="M -55 0 Q -48 -10 -41 0 T -27 0 T -13 0" fill="none" stroke="#f59e0b" stroke-width="2"/>
    <path d="M 13 0 Q 20 -10 27 0 T 41 0 T 55 0" fill="none" stroke="#f59e0b" stroke-width="2"/>
    <circle cx="0" cy="0" r="14" fill="#1e293b"/>
    <text x="0" y="5" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">e⁻</text>
    <text x="0" y="34" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">裸電子 |e⁻⟩</text>
    <text x="0" y="68" text-anchor="middle" font-size="10.5" fill="#475569">質量 m₀（γ ~ 1–10 mJ/mol·K²）</text>
  </g>
  <!-- Arrow -->
  <g transform="translate(275, 75)">
    <line x1="-25" y1="0" x2="35" y2="0" stroke="#0f172a" stroke-width="2.5"/>
    <polygon points="35,-7 50,0 35,7" fill="#0f172a"/>
    <text x="10" y="-14" text-anchor="middle" font-size="10.5" font-weight="600" fill="#b45309">強電子交互作用</text>
    <text x="10" y="20" text-anchor="middle" font-size="9.5" fill="#64748b">E = mc² 反映於質量</text>
  </g>
  <!-- Right: Quasiparticle -->
  <g transform="translate(470, 75)">
    <rect x="-110" y="-50" width="220" height="100" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
    <!-- Dressing cloud -->
    <ellipse cx="0" cy="0" rx="70" ry="26" fill="#bfdbfe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>
    <ellipse cx="0" cy="0" rx="46" ry="19" fill="#93c5fd" fill-opacity="0.6"/>
    <circle cx="0" cy="0" r="14" fill="#1e3a8a"/>
    <text x="0" y="5" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">e⁻</text>
    <text x="0" y="39" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">重準粒子 |qp⁻⟩</text>
    <text x="0" y="68" text-anchor="middle" font-size="10.5" fill="#1d4ed8" font-weight="600">有效質量 m* ~ 10³ m₀（γ ~ 1200 mJ/mol·K²）</text>
  </g>
</svg>`,
        },
        {
          type: 'note',
          label: '重費米子實例與論文出處',
          text: '投影片引用 Chen et al., Sci. Rep. 9, 12307 (2019)，量測 CeNi₂₋δ(As₁₋ₓPₓ)₂ 不同摻雜濃度 x 的 C/T vs T（橫軸對數刻度 0.3–200 K）。老師說明：雖然圖中橫軸是 T 而非 T²，但在極低溫（如 T = 0.3 K 時 T² = 0.09 K²）已極接近 T² = 0 的截距，可見 γ 值高達 ~1200 mJ·mol⁻¹·K⁻²。',
        },
      ],
      teacherTips: [
        '記住數量級比較：**一般金屬 $\\gamma \\sim 1$–$10\\text{ mJ}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-2}$**；**重費米子 $\\gamma \\sim 1000\\text{ mJ}\\cdot\\text{mol}^{-1}\\cdot\\text{K}^{-2}$**（大上百到一千倍）。',
        '熱容量是研究強關聯材料的強力工具，但實務限制是**只能量塊材（bulk），不能量薄膜（thin film）或石墨烯（graphene）**。',
      ],
      quiz: [
        {
          id: 'ch6-6-q10',
          question: '若某金屬化合物在極低溫測得 γ ≈ 1200 mJ·mol⁻¹·K⁻²（一般金屬約 1–10），這代表什麼物理意義？',
          options: [
            '該材料的聲子振動頻率幾乎為零',
            '該材料是純半導體，幾乎沒有自由電子',
            '電子之間存在非常強的交互作用，形成有效質量 m* ~ 10³ m₀ 的重費米子準粒子',
            '該材料的電子體積比一般金屬大 1000 倍',
          ],
          answerIndex: 2,
          explanation: '因 γ 正比於有效質量 m*，當 γ 比一般金屬高出兩個到三個數量級時，代表 m*/m₀ ~ 10³，即強電子關聯形成的重準粒子（heavy fermions）。',
        },
        {
          id: 'ch6-6-q11',
          question: '老師說物理系實驗室「無法」直接量測單層石墨烯（graphene）或基板上薄膜的熱容量，主要原因是什麼？',
          options: [
            '石墨烯完全不會吸收熱量',
            '熱容量量測（C = ΔQ/ΔT）需要足夠質量；薄膜質量太小，訊號會完全被基板（substrate）淹沒',
            '薄膜在低溫下會立刻超導，使熱容量變為負值',
            '石墨烯是絕緣體，沒有 γ 值',
          ],
          answerIndex: 1,
          explanation: 'C = ΔQ/ΔT 屬於體積/質量效應量測。薄膜與石墨烯原子數太少，放在基板上一起量測時，測得的總熱容量幾乎全來自基板，無法分辨薄膜本身的貢獻。',
        },
        {
          id: 'ch6-6-q12',
          question: '在強關聯電子材料論文 CeNi₂₋δ(As₁₋ₓPₓ)₂ 的 C/T vs T 圖中，為什麼即便橫軸不是 T²，我們仍能從極低溫（如 T = 0.3 K）讀取 γ 的量級？',
          options: [
            '因為在 T = 0.3 K 時 T² = 0.09 K²，已經非常接近 T² = 0 的截距處',
            '因為重費米子材料的 C/T 與溫度無關',
            '因為對數座標下 T 等於 T²',
            '因為高溫下的峰值就是 γ',
          ],
          answerIndex: 0,
          explanation: '根據 C/T = γ + AT²，當 T² → 0 時 C/T → γ。T = 0.3 K 時 T² 僅 0.09 K²，非常接近原點，因此可用來直接估算 γ 的量級。',
        },
      ],
    },
    {
      id: 'ch6-6-s5',
      title: '金屬電導率與歐姆定律導論：古典與量子運動方程式',
      timestampStart: '40:51',
      timestampEnd: '49:47',
      plainExplanation: [
        '電子熱容量到此告一段落！記得第 6 章討論的主題是「金屬」，最後幾分鐘老師開始切入下一個重要性質：**電導率（electrical conductivity）與歐姆定律（Ohm\'s law）**。',
        '想像我們拿一塊金屬，在它身上施加一個外加電場 $\\vec{E}$，電場就會對金屬裡的電子施力 $-e\\vec{E}$ 並驅動它們移動。寫下牛頓第二定律的兩種版本：',
        '- **古典力學版本**：$\\vec{F} = \\frac{d\\vec{p}}{dt} = m \\frac{d\\vec{v}}{dt}$（假設電子質量不隨時間改變）。',
        '- **量子力學版本**：因為量子動量為 $\\vec{p} = \\hbar \\vec{k}$，所以 $-e\\vec{E} = \\vec{F} = \\hbar \\frac{d\\vec{k}}{dt}$。',
        '把兩邊對時間積分，可以得到電子速度的變化：$\\int d\\vec{v} = \\frac{\\hbar}{m} \\int d\\vec{k} = -\\frac{e}{m} \\int \\vec{E}\\,dt$。',
        '接著考慮**穩態（steady state）**：也就是外加電場 $\\vec{E}$ 不隨時間改變，可以把 $\\vec{E}$ 提到積分外面。當然，電子在金屬中加速一陣子後，必定會撞到雜質或晶格振動（聲子）而散射；我們把「開始加速到撞上東西」這段時間定義為**碰撞間隔時間 $\\tau$（time between collisions）**，於是立刻得到穩態下的電子漂移速度：$\\vec{v} = -\\frac{e}{m} \\vec{E}\\,\\tau$。這條公式將在下一集用來推導歐姆定律與電導率 $\\sigma$！',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: '外加電場驅動金屬電子示意圖',
          caption: '金屬塊內施加均勻穩態電場 E（向右），帶負電的電子（−e）受到向左的電力 F = −eE 驅動，在兩次碰撞間隔時間 τ 內獲得平均漂移速度 v = −(e/m)Eτ。',
          svg: `<svg viewBox="0 0 600 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect width="600" height="135" fill="#ffffff" rx="8"/>
  <!-- 3D-like metal block -->
  <g transform="translate(115, 32)">
    <polygon points="0,12 22,0 322,0 300,12" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
    <polygon points="300,12 322,0 322,62 300,74" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>
    <rect x="0" y="12" width="300" height="62" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
    <!-- Electric field arrow E -->
    <line x1="40" y1="30" x2="155" y2="30" stroke="#dc2626" stroke-width="2.5"/>
    <polygon points="155,24 170,30 155,36" fill="#dc2626"/>
    <text x="105" y="23" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">外加電場 E（穩態）</text>
    <!-- Electron moving opposite to E -->
    <circle cx="220" cy="54" r="9" fill="#2563eb"/>
    <text x="220" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">e⁻</text>
    <line x1="205" y1="54" x2="120" y2="54" stroke="#2563eb" stroke-width="2"/>
    <polygon points="120,49 108,54 120,59" fill="#2563eb"/>
    <text x="163" y="48" text-anchor="middle" font-size="10" font-weight="600" fill="#1d4ed8">F = −eE, 漂移速度 v</text>
    <!-- Scattering obstacle -->
    <circle cx="80" cy="54" r="5" fill="#f59e0b" stroke="#b45309" stroke-width="1.2"/>
    <text x="80" y="69" text-anchor="middle" font-size="9" fill="#92400e">散射/碰撞</text>
    <!-- tau brace -->
    <text x="255" y="46" font-size="10" fill="#475569">間隔時間 τ</text>
  </g>
</svg>`,
        },
        {
          type: 'derivation',
          label: '從古典／量子運動方程式推導穩態漂移速度',
          steps: [
            '\\text{Classical : } \\quad \\vec{F} = \\frac{d\\vec{p}}{dt} = m \\frac{d\\vec{v}}{dt}',
            '\\text{Quantum } (\\vec{p} = \\hbar\\vec{k}) : \\quad -e\\vec{E} = \\vec{F} = \\hbar \\frac{d\\vec{k}}{dt}',
            '\\int d\\vec{v} = \\frac{\\hbar}{m} \\int d\\vec{k} = -\\frac{e}{m} \\int \\vec{E}\\,dt',
            '\\text{Steady state } (\\vec{E}\\text{ const.}) : \\quad \\vec{v} = -\\frac{e}{m} \\vec{E} \\cdot \\tau',
          ],
          note: '此處 τ 為「time between collisions（兩次碰撞之間的間隔時間）」，與前面熱容量推導中定義的 τ ≡ k_B T 不同。',
        },
      ],
      teacherTips: [
        '務必把**公式 $\\vec{v} = -\\frac{e}{m}\\vec{E}\\tau$** 記下來，下一集會直接用它來算電流密度 $\\vec{J}$ 與歐姆定律。',
        '注意負號的物理意義：電子帶負電（$-e$），因此漂移速度 $\\vec{v}$ 的方向與外加電場 $\\vec{E}$ 相反。',
      ],
      quiz: [
        {
          id: 'ch6-6-q13',
          question: '在量子力學描述下，外加電場 E 作用於金屬中電子（電量 −e）的運動方程式為何？',
          options: [
            '−eE = ħ (dk/dt)',
            'eE = ħ (dk/dt)',
            '−eE = (m/ħ) (dk/dt)',
            '−eE = ħ² k² / (2m)',
          ],
          answerIndex: 0,
          explanation: '由動量 p = ħk 代入牛頓第二定律 F = dp/dt = ħ(dk/dt)，再令電力 F = −eE，即得 −eE = ħ(dk/dt)。',
        },
        {
          id: 'ch6-6-q14',
          question: '在穩態漂移速度公式 v = −(e/m)Eτ 中，符號 τ 的物理意義是什麼？',
          options: [
            '熱能量 k_B T',
            '電子在金屬中兩次碰撞之間的平均間隔時間',
            '電子的費米溫度',
            '晶格振動的週期',
          ],
          answerIndex: 1,
          explanation: '在電導率單元中，τ 代表 time between collisions（兩次碰撞之間的間隔時間），切勿與前面熱容量推導中的 τ ≡ k_B T 混淆。',
        },
        {
          id: 'ch6-6-q15',
          question: '從 ∫dv = −(e/m)∫E dt 推導出 v = −(e/m)Eτ 的步驟中，為什麼可以把電場 E 提到積分符號外面？',
          options: [
            '因為假設系統處於穩態（steady state），電場 E 不隨時間改變',
            '因為電場 E 在金屬內部恆為零',
            '因為電子速度與電場方向垂直',
            '因為低溫下 T ≪ T_F',
          ],
          answerIndex: 0,
          explanation: '穩態（steady state）條件指外加電場 E 不隨時間變化，因此可視為常數提出對時間的積分之外。',
        },
      ],
    },
  ],
};
