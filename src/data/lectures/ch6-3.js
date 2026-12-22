export default {
  id: 'ch6-3',
  code: 'CH6-3',
  chapter: 6,
  title: '費米-狄拉克分布的溫度效應與三維自由電子氣',
  date: '2026-11-12',
  duration: '50:12',
  youtubeId: 'x5boeeTDJRs',
  youtubeUrl: 'https://www.youtube.com/watch?v=x5boeeTDJRs',
  overview:
    '本集前半段接續 CH6-2，討論有限溫度對理想電子氣佔據機率的影響（Kittel 6.2 節）。先定義費米溫度 $T_F = E_F / k_B$（一般金屬約 $50{,}000\\text{ K}$），以 Fig. 3 說明升溫如何讓原本在 $T=0\\text{ K}$ 像階梯般銳利的佔據機率在 $E_F$ 附近圓滑化，並寫下核心的費米-狄拉克分布 Eq. (5) 與化學勢 $\\mu$（$f(\\mu)=0.5$）。接著透過室溫 $300\\text{ K} \\ll T_F$ 解釋為何實驗能直接與 $T=0$ 理論能帶計算比較，並以 ARPES 實驗數據佐證。後半段正式將自由電子氣推廣至三維：寫出三維薛丁格方程式 Eq. (6)、駐波解 Eq. (7)、週期性邊界條件下的行進平面波解 Eq. (9) 與波向量量化 Eq. (10)–(11)，最後推得三維能量 $E_k = \\frac{\\hbar^2}{2m}(k_x^2+k_y^2+k_z^2)$ Eq. (12)、線動量 $\\vec{p}=\\hbar\\vec{k}$ 與電子速度 $\\vec{v}=\\hbar\\vec{k}/m_e$。',
  examHighlights: [
    {
      tag: '核心公式',
      title: '費米-狄拉克分布 Eq. (5) 必須熟記',
      detail: '熱平衡下理想電子氣在能量 $E$ 軌域的佔據機率為 $f(E) = \\frac{1}{\\exp[(E-\\mu)/k_B T] + 1}$。老師強調這是固態物理最基本的核心方程式之一（fundamental equation that you should know）。',
      timestamp: '16:45',
      seconds: 1005,
    },
    {
      tag: '必考觀念',
      title: '代入 E = μ 立刻得到 f(μ) = 0.5，且 T = 0 時 μ = E_F',
      detail: '把 $E = \\mu$ 代入 Eq. (5) 會得到 $\\frac{1}{e^0 + 1} = 0.5$。在絕對零度 $T = 0\\text{ K}$ 時，化學勢嚴格等於費米能（$\\mu = E_F$）。註：老師板書由面積直覺寫下 $T>0$ 時 $\\mu > E_F$，但嚴格 3D 自由電子氣計算中因 $D(E)\\propto\\sqrt{E}$，高溫下 $\\mu$ 實際上略小於 $E_F$，考試與讀書時應一併留意。',
      timestamp: '20:04',
      seconds: 1204,
    },
    {
      tag: '物理直覺',
      title: '為何室溫實驗數據能與 T = 0 K 的理論能帶計算比較？',
      detail: '因為一般材料的費米溫度 $T_F = E_F/k_B$ 高達數萬 K（例如 $50{,}000\\text{ K}$），室溫 $300\\text{ K}$ 遠小於 $T_F$，分布曲線幾乎與 $T=0$ 重合，只有在 $E_F$ 附近有極輕微的圓滑化（如 ARPES 20 K 與 85 K 比較所示）。',
      timestamp: '26:26',
      seconds: 1586,
    },
    {
      tag: '重要假設',
      title: '理想電子氣（ideal electron gas）代表忽略電子-電子交互作用',
      detail: '老師特別提醒：只要看到「ideal electron gas」，就代表電子與電子之間沒有庫侖交互作用，彼此像撞球（billiard balls）一樣互不干擾，費米-狄拉克分布正是建立在這個前提上。',
      timestamp: '30:39',
      seconds: 1839,
    },
    {
      tag: '核心推導',
      title: '行進平面波 Eq. (9) 與週期性條件 Eq. (10)–(11) 的檢驗',
      detail: '採用週期性邊界條件 $\\psi(x+L, y, z) = \\psi(x, y, z)$ 時，行進平面波 $\\psi_k(\\vec{r}) = \\exp(i\\vec{k}\\cdot\\vec{r})$ 要求 $k_{x,y,z} = 0, \\pm\\frac{2\\pi}{L}, \\pm\\frac{4\\pi}{L}, \\dots$（間距為 $\\frac{2\\pi}{L}$），代入 $x \\to x+L$ 會多出 $e^{i2n\\pi}=1$。',
      timestamp: '40:29',
      seconds: 2429,
    },
    {
      tag: '核心推導',
      title: '三維能量 Eq. (12)、線動量本徵值 ħk 與速度 ħk/m_e',
      detail: '將 Eq. (9) 代入三維薛丁格方程式 Eq. (6) 可直接推得 $E_k = \\frac{\\hbar^2}{2m}(k_x^2 + k_y^2 + k_z^2)$；用動量算符 $\\hat{\\vec{P}} = -i\\hbar\\vec{\\nabla}$ 作用於 $\\psi_k(\\vec{r})$ 可得本徵值 $\\hbar\\vec{k}$，進一步得到電子速度 $\\vec{v} = \\frac{\\hbar\\vec{k}}{m_e}$。',
      timestamp: '47:16',
      seconds: 2836,
    },
  ],
  sections: [
    {
      id: 'ch6-3-s1',
      title: '費米溫度與溫度對電子分布的定性影響（Fig. 3）',
      timestampStart: '02:30',
      timestampEnd: '14:29',
      plainExplanation: [
        '上一集我們知道一般金屬的費米能 $E_F$ 非常高。為了更直觀地與「環境溫度」比較，物理學家把費米能除以波茲曼常數 $k_B$，定義出一個等效溫度尺度，叫做**費米溫度（Fermi temperature）** $T_F = \\frac{E_F}{k_B}$。',
        '以一塊常見金屬 $T_F = 50{,}000\\text{ K}$ 為例，比起我們平常所在的室溫 $300\\text{ K}$，簡直是天差地遠。如果把橫軸換成能量（以 $10^4\\text{ K}$ 為單位的溫度尺度）、縱軸畫成電子佔據某個能階的**機率 $f$**，我們就能一眼看懂溫度怎麼改變電子的排隊方式。',
        '在絕對零度 $T = 0\\text{ K}$（基態）時，電子會乖乖從最低能階一路向上填滿到 $T_F$：低於 $T_F$ 的軌域佔據機率 $f = 1$（保證找得到電子），高於 $T_F$ 的機率 $f = 0$（絕對找不到電子），在 $T_F$ 處形成一道垂直落下的紅色階梯。',
        '當我們把系統加熱到 $T = 500\\text{ K}$ 時，大部分低能電子依然穩穩待在機率 $1$ 的地方，只有**非常靠近費米溫度 $T_F$ 的那一小撮電子**獲得熱能跳上去，讓原本垂直的邊角微微變圓滑（rounded）。若溫度繼續飆高到 $2.5 \\times 10^4\\text{ K}$、$5 \\times 10^4\\text{ K}$ 甚至 $10 \\times 10^4\\text{ K}$，整條分布曲線會大幅被「抹平（smeared out）」，大量電子佔據遠高於 $T_F$ 的態，原本清晰的費米邊界也就消失了。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '投影片 6.2 Effect of temperature on the Fermi-Dirac distribution',
          text: '- **Ground state**: the state of the $N$-electron system at absolute zero ($T = 0\\text{ K}$).\n- 當溫度升高時，電子氣的**動能（kinetic energy）增加**。\n- 原本在 $T = 0$ **空著的能階**開始被佔據，原本**填滿的能階**開始出現空缺（vacant）。',
        },
        {
          type: 'equation',
          label: '費米溫度（Fermi temperature）定義',
          latex: 'T_F = \\frac{E_F}{k_B} \\quad (\\text{範例：} T_F = 50{,}000\\text{ K} \\gg T_{\\text{room}} \\approx 300\\text{ K})',
          note: '這只是一種用來描述能量尺度（energy scale）的方法，並不代表金屬真的燒到五萬度。',
        },
        {
          type: 'diagram',
          label: '不同溫度下的費米-狄拉克分布曲線（Fig. 3 重繪）',
          svg: `<svg viewBox="0 0 620 330" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:620px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-63s1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <text x="320" y="24" text-anchor="middle" font-family="sans-serif" font-size="14.5" font-weight="bold" fill="#0f172a">Fermi-Dirac Distribution for T_F = 50,000 K (Fig. 3)</text>
  <!-- Grid lines -->
  <g stroke="#e2e8f0" stroke-width="1">
    <line x1="75" y1="60" x2="555" y2="60"/>
    <line x1="75" y1="100" x2="555" y2="100"/>
    <line x1="75" y1="140" x2="555" y2="140"/>
    <line x1="75" y1="180" x2="555" y2="180"/>
    <line x1="75" y1="220" x2="555" y2="220"/>
    <line x1="123" y1="45" x2="123" y2="260"/>
    <line x1="171" y1="45" x2="171" y2="260"/>
    <line x1="219" y1="45" x2="219" y2="260"/>
    <line x1="267" y1="45" x2="267" y2="260"/>
    <line x1="315" y1="45" x2="315" y2="260"/>
    <line x1="363" y1="45" x2="363" y2="260"/>
    <line x1="411" y1="45" x2="411" y2="260"/>
    <line x1="459" y1="45" x2="459" y2="260"/>
    <line x1="507" y1="45" x2="507" y2="260"/>
  </g>
  <!-- Axes -->
  <line x1="75" y1="260" x2="565" y2="260" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-63s1)"/>
  <line x1="75" y1="260" x2="75" y2="40" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-63s1)"/>
  <!-- Y ticks (0 to 1.0, each 0.2 = 40px) -->
  <text x="65" y="264" text-anchor="end" font-family="sans-serif" font-size="11.5" fill="#334155">0</text>
  <text x="65" y="224" text-anchor="end" font-family="sans-serif" font-size="11.5" fill="#334155">0.2</text>
  <text x="65" y="184" text-anchor="end" font-family="sans-serif" font-size="11.5" fill="#334155">0.4</text>
  <text x="65" y="144" text-anchor="end" font-family="sans-serif" font-size="11.5" fill="#334155">0.6</text>
  <text x="65" y="104" text-anchor="end" font-family="sans-serif" font-size="11.5" fill="#334155">0.8</text>
  <text x="65" y="64" text-anchor="end" font-family="sans-serif" font-size="11.5" fill="#334155">1.0</text>
  <text x="26" y="152" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a" transform="rotate(-90 26 152)">f(E) (probability)</text>
  <!-- X ticks (0 to 10 x 10^4 K, 1 unit = 48px, T_F = 5 -> x=315) -->
  <text x="75" y="278" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">0</text>
  <text x="123" y="278" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">1</text>
  <text x="171" y="278" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">2</text>
  <text x="219" y="278" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">3</text>
  <text x="267" y="278" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">4</text>
  <text x="315" y="278" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">5</text>
  <text x="363" y="278" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">6</text>
  <text x="411" y="278" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">7</text>
  <text x="459" y="278" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">8</text>
  <text x="507" y="278" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">9</text>
  <text x="555" y="278" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">10</text>
  <text x="315" y="297" text-anchor="middle" font-family="serif" font-size="13" font-weight="bold" fill="#dc2626">T_F = 50,000 K</text>
  <text x="315" y="315" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475569">Energy E / k_B (× 10⁴ K)</text>
  <!-- Vertical dashed line at T_F -->
  <line x1="315" y1="45" x2="315" y2="260" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5,4"/>
  <!-- Horizontal dashed line at f=0.5 (y=160) -->
  <line x1="75" y1="160" x2="555" y2="160" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5,4"/>
  <text x="82" y="155" font-family="sans-serif" font-size="10.5" fill="#475569">f(μ) = 0.5</text>
  <!-- T = 0 K step (red) -->
  <polyline points="75,60 315,60 315,260 555,260" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <!-- T = 500 K (nearly vertical, blue) -->
  <path d="M 75,60 L 302,60 C 310,60 313,80 315,160 C 317,240 320,260 328,260 L 555,260" fill="none" stroke="#0284c7" stroke-width="2" stroke-dasharray="4,2"/>
  <!-- T = 5,000 K (teal) -->
  <path d="M 75,60 L 210,60 C 260,60 288,88 315,160 C 342,232 370,256 450,259 L 555,260" fill="none" stroke="#0d9488" stroke-width="2.1"/>
  <!-- T = 2.5 x 10^4 K (amber, highlighted on board) -->
  <path d="M 75,84 C 145,94 235,122 315,160 C 395,198 475,222 555,236" fill="none" stroke="#d97706" stroke-width="2.4"/>
  <!-- T = 5 x 10^4 K (purple) -->
  <path d="M 75,160 C 195,172 340,192 555,214" fill="none" stroke="#7c3aed" stroke-width="1.8"/>
  <!-- Pivot dot at (T_F, 0.5) -->
  <circle cx="315" cy="160" r="4.5" fill="#0f172a"/>
  <!-- Labels -->
  <text x="190" y="54" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626">T = 0 K</text>
  <text x="323" y="76" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0284c7">500 K</text>
  <text x="238" y="96" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0d9488">5,000 K</text>
  <text x="108" y="114" font-family="sans-serif" font-size="11" font-weight="bold" fill="#d97706">2.5 × 10⁴ K</text>
  <text x="455" y="196" font-family="sans-serif" font-size="11" font-weight="bold" fill="#7c3aed">5 × 10⁴ K</text>
</svg>`,
          caption: '重繪自投影片 Fig. 3 與老師黑板紅／黃曲線：低溫時僅在 E_F（對應 T_F = 50,000 K）附近微微圓滑化；溫度越接近 T_F，分布越趨平緩。',
        },
        {
          type: 'interactive',
          widget: 'fermi-dirac',
          label: '互動模擬：調整溫度 T 觀察費米-狄拉克分布 f(E, T) 的圓滑化',
        },
      ],
      teacherTips: [
        '只要在 Google 或維基百科搜尋 Fermi-Dirac distribution，都能看到完全相同的曲線圖。',
        '黑板雖然把橫軸寫成溫度單位（$\\times 10^4\\text{ K}$），本質上它代表能量尺度 $E/k_B$。',
      ],
      quiz: [
        {
          id: 'ch6-3-q1',
          question: '老師定義的「費米溫度（Fermi temperature）」$T_F$ 與費米能 $E_F$ 的關係為何？',
          options: ['$T_F = E_F \\cdot k_B$', '$T_F = \\frac{E_F}{k_B}$', '$T_F = \\frac{k_B}{E_F}$', '$T_F = \\frac{E_F}{\\hbar}$'],
          answerIndex: 1,
          explanation: '費米溫度定義為 $T_F = E_F / k_B$，目的是把能量尺度換算成等效溫度尺度，方便與室溫（$300\\text{ K}$）比較。',
        },
        {
          id: 'ch6-3-q2',
          question: '對一個 $T_F = 50{,}000\\text{ K}$ 的金屬系統，當溫度從 $0\\text{ K}$ 升到 $500\\text{ K}$ 時，電子佔據機率曲線會如何變化？',
          options: [
            '整條曲線在所有能量處都均勻下降一半',
            '原本在 $T_F$ 處的垂直階梯完全沒有變化',
            '只有靠近 $T_F$ 的極窄能量區間微微變圓滑，低能區機率仍維持 1',
            '所有低能電子立刻躍遷到遠高於 $T_F$ 的能階',
          ],
          answerIndex: 2,
          explanation: '因 $500\\text{ K} \\ll 50{,}000\\text{ K}$，只有費米面附近約幾個 $k_B T$ 寬度內的電子受熱激發，深處低能電子幾乎不受影響（機率仍為 $1$）。',
        },
        {
          id: 'ch6-3-q3',
          question: '在絕對零度 $T = 0\\text{ K}$ 時，對於能量大於費米能（$E > E_F$）的軌域，電子佔據機率 $f(E)$ 為何？',
          options: ['$1$', '$0.5$', '$0$', '隨能量呈指數發散'],
          answerIndex: 2,
          explanation: '在基態（$T=0\\text{ K}$），電子依序填滿到 $E_F$ 為止，高於 $E_F$ 的能階完全沒有電子佔據，故 $f(E) = 0$。',
        },
      ],
    },
    {
      id: 'ch6-3-s2',
      title: '費米-狄拉克分布函數 Eq. (5) 與化學勢 μ',
      timestampStart: '14:29',
      timestampEnd: '25:54',
      plainExplanation: [
        '把剛剛看到的圖形寫成精確的數學函數，就是這堂課最重要的方程式之一——**費米-狄拉克分布（Fermi-Dirac distribution）Eq. (5)**。',
        '公式裡出現了一個新符號 $\\mu$，叫做**化學勢（chemical potential）**。它不是隨便填的常數，而是「為了讓全系統所有能階上的電子數加總起來，剛好等於系統總電子數 $N$」而必須選定的門檻能量。不同材料（不同電子密度 $N/V$）會有不同的 $\\mu$。',
        '從 Eq. (5) 可以立刻抓到一個超好用的特性：只要把能量 $E = \\mu$ 代進去，分子減完變成 $0$，而 $e^0 = 1$，所以 **$f(\\mu) = \\frac{1}{1+1} = 0.5$**。也就是說，能量剛好等於化學勢的那個位置，佔據機率永遠是 $50\\%$！',
        '在絕對零度 $T = 0\\text{ K}$ 時，從紅色的階梯圖可以看出，只要把門檻設在 $E_F$，底下就能剛好包住全部 $N$ 個電子，所以 **$\\mu = E_F$**。當溫度升高到 $T > 0$ 時，老師在黑板上從「為了向右積分把圓滑尾巴底下的電子算進來」的直覺推得 **$\\mu > E_F$**；這裡助教特別補一個關鍵提醒（詳見下方註記）：在三維自由電子氣的嚴格計算中，由於高能量區的可容納狀態數變多（$D(E) \\propto E^{1/2}$），$\\mu$ 在高溫時反而會略微**下降**（$\\mu < E_F$）！',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '費米-狄拉克分布函數 — Eq. (5)',
          latex: 'f(E) = \\frac{1}{\\exp\\!\\left[(E - \\mu)/k_B T\\right] + 1} \\quad \\text{--- (5)}',
          note: '適用前提：處於熱平衡（thermal equilibrium）的理想電子氣（ideal electron gas），代表能量 $E$ 軌域被電子佔據的機率。',
        },
        {
          type: 'note',
          label: '化學勢 μ 的定義（17:58–19:43 板書）',
          text: '- **$\\mu$**: **chemical potential**（化學勢），與材料系統有關（system dependent）。\n- **$\\mu$ is to be chosen that total # of electrons $= N$.**',
        },
        {
          type: 'derivation',
          label: '代入 E = μ 求佔據機率與低溫極限',
          steps: [
            {
              title: 'Step 1：將 $E = \\mu$ 代入 Eq. (5)',
              latex: 'f(\\mu) = \\frac{1}{\\exp\\!\\left[(\\mu - \\mu)/k_B T\\right] + 1} = \\frac{1}{e^0 + 1} = \\frac{1}{1 + 1} = 0.5',
              explain: '在圖形上畫一條 $f = 0.5$ 的水平虛線，與任意溫度曲線的交點橫座標就是該溫度下的化學勢 $\\mu(T)$。',
            },
            {
              title: 'Step 2：絕對零度（$T = 0\\text{ K}$）的極限行為',
              latex: '\\text{At } T = 0\\text{ K}: \\quad \\begin{cases} E < \\mu \\implies e^{-\\infty} = 0 \\implies f(E) = 1 \\\\ E > \\mu \\implies e^{+\\infty} = \\infty \\implies f(E) = 0 \\end{cases}',
              explain: '因為與基態費米能定義完全吻合，故在絕對零度下 **$\\mu = E_F$**（板書特別黃框標記）。',
            },
          ],
        },
        {
          type: 'note',
          label: '板書紀錄與物理嚴謹性補充（24:02–25:54）',
          text: '- **老師板書結論**：`$\\mu = E_F$`（at absolute zero） $\\Rightarrow$ **`$\\mu > E_F$` as `$T > 0$`**（老師是假設每個能量的軌域權重一樣，為了把右邊拖尾的面積補回來而推得 $\\mu$ 上升）。\n- **助教嚴謹註記**：在實際的 **3D 自由電子氣**中，總電子數必須乘上狀態密度 $D(E)$ 積分：$N = \\int_0^\\infty D(E)f(E)\\,dE$。因為 3D 狀態密度 $D(E) \\propto E^{1/2}$ 在高能量處比低能量處「座位更多」，熱激發到高能的電子比較容易佔位，為了保持總數 $N$ 不變，化學勢在有限溫度下其實會**略微下降**：$\\mu(T) \\approx E_F\\left[1 - \\frac{\\pi^2}{12}\\left(\\frac{T}{T_F}\\right)^2\\right] < E_F$（此修正量在 $T \\ll T_F$ 時極小）。',
        },
      ],
      teacherTips: [
        '只要記住 $f(\\mu) = 0.5$，看到任何費米-狄拉克曲線都能馬上讀出化學勢 $\\mu$ 的位置。',
        '務必區分「老師黑板簡化圖像推論（$\\mu > E_F$）」與「含 $D(E) \\propto \\sqrt{E}$ 的嚴格 3D 自由電子氣結果（$\\mu < E_F$）」。',
      ],
      quiz: [
        {
          id: 'ch6-3-q4',
          question: '在任意有限溫度 $T > 0$ 下，能量剛好等於化學勢（$E = \\mu$）的軌域被電子佔據的機率 $f(\\mu)$ 為何？',
          options: ['$0$', '$0.25$', '$0.5$', '$1$'],
          answerIndex: 2,
          explanation: '將 $E = \\mu$ 代入 Eq. (5) 得 $f(\\mu) = \\frac{1}{\\exp(0)+1} = \\frac{1}{2} = 0.5$。',
        },
        {
          id: 'ch6-3-q5',
          question: '在費米-狄拉克分布 Eq. (5) 中，化學勢 $\\mu$ 的數值是如何決定的？',
          options: [
            '所有金屬都固定為同一個通用常數',
            '由系統的總電子數 $N$ 決定，使所有能階佔據數總和等於 $N$',
            '固定等於室溫熱能 $k_B T$',
            '等於單一電子的靜止質量能 $m_e c^2$',
          ],
          answerIndex: 1,
          explanation: '板書明確定義：$\\mu$ 是 system dependent 的量，必須選擇恰當的 $\\mu$ 使全系統總電子數剛好等於 $N$。',
        },
        {
          id: 'ch6-3-q6',
          question: '下列關於絕對零度（$T = 0\\text{ K}$）下化學勢 $\\mu$ 與費米能 $E_F$ 的敘述，何者正確？',
          options: [
            '$\\mu = 0$，與 $E_F$ 無關',
            '$\\mu = 2 E_F$',
            '$\\mu = E_F$',
            '$\\mu = E_F / k_B$',
          ],
          answerIndex: 2,
          explanation: '在絕對零度 $T = 0\\text{ K}$ 時，費米-狄拉克函數成為階梯函數，只有在 $E < \\mu$ 時機率為 $1$，因此化學勢嚴格等於費米能 $\\mu = E_F$。',
        },
      ],
    },
    {
      id: 'ch6-3-s3',
      title: '室溫近似的合理性與 ARPES 實驗佐證',
      timestampStart: '25:54',
      timestampEnd: '31:09',
      plainExplanation: [
        '理解了 $T_F$ 與 $f(E)$ 之後，就能回答一個超實用的科研問題：理論物理學家算材料能帶結構（band structure）時，**永遠都假設 $T = 0\\text{ K}$**；可是實驗室的量測不可能降到絕對零度，可能是在 $10\\text{ K}$、$100\\text{ K}$ 甚至室溫 $300\\text{ K}$ 做的，這樣直接比較不會出錯嗎？',
        '答案是**幾乎不會！**因為比起數萬 K 的費米溫度 $T_F$，室溫 $300\\text{ K}$ 實在太小了，分布曲線和 $T = 0\\text{ K}$ 幾乎疊在一起。這就是為什麼理論學家不需要每次都把溫度效應塞進基本能帶計算裡。',
        '老師接著秀出一張 **ARPES（Angle-Resolved PhotoEmission Spectroscopy，角解析光電子能譜）** 的實驗圖，並強調這是地表上**唯一能直接看見材料能帶結構**的實驗工具。',
        '圖中比較了同一個材料在 $20\\text{ K}$ 與 $85\\text{ K}$ 量測到的光電子訊號（橫軸為 $E - E_F$，$0$ 代表費米能）。兩條曲線整體形狀幾乎完全一致，唯一的細微差異就在 **$E = E_F$ 附近**：$20\\text{ K}$ 的下降邊緣比 $85\\text{ K}$ 更尖銳（sharper），$85\\text{ K}$ 則稍微圓滑（rounded）——完美驗證了費米-狄拉克分布的溫度效應！最後老師也再次叮嚀：我們目前討論的都是**理想電子氣（ideal electron gas）**，意即電子彼此之間沒有交互作用，像撞球一樣互不相見。',
      ],
      boardContent: [
        {
          type: 'note',
          label: 'ARPES 實驗數據來源（投影片 27:48–29:56）',
          text: '- **ARPES**: **Angle-Resolved PhotoEmission Spectroscopy**（角解析光電子能譜）——能直接觀測能帶結構（band structure）的實驗工具。\n- 投影片引用：*ARPES data of cuprate superconductors in the superconducting state*, **Sobota et al., *Review of Modern Physics* 93, 025006 (2021)**。\n- 比較 **$20\\text{ K}$** 與 **$85\\text{ K}$**：整體特徵一致，僅在 $E - E_F = 0$ 附近，$20\\text{ K}$ 比 $85\\text{ K}$ **稍微尖銳（sharper）**。',
        },
        {
          type: 'diagram',
          label: 'ARPES 費米邊緣溫度效應示意（重繪自 28:20–29:50 講解）',
          svg: `<svg viewBox="0 0 580 230" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:580px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-63s3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <text x="295" y="22" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="bold" fill="#0f172a">ARPES Intensity near E_F: 20 K vs. 85 K (Conceptual)</text>
  <!-- Axes -->
  <line x1="75" y1="185" x2="515" y2="185" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-63s3)"/>
  <line x1="75" y1="185" x2="75" y2="42" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-63s3)"/>
  <!-- E_F vertical line -->
  <line x1="340" y1="45" x2="340" y2="185" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="340" y="203" text-anchor="middle" font-family="serif" font-size="12.5" font-weight="bold" fill="#dc2626">0 (E_F)</text>
  <text x="200" y="203" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">− (below E_F, occupied)</text>
  <text x="445" y="203" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">+ (above E_F, empty)</text>
  <text x="295" y="221" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#334155">Energy E − E_F</text>
  <text x="35" y="115" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0f172a" transform="rotate(-90 35 115)">Intensity (a.u.)</text>
  <!-- 85 K curve (slightly rounded, amber dashed) -->
  <path d="M 95,165 C 190,158 260,122 302,88 C 318,75 330,96 348,142 C 362,172 385,180 485,182" fill="none" stroke="#d97706" stroke-width="2.4" stroke-dasharray="6,3"/>
  <!-- 20 K curve (sharper peak & cutoff, blue solid) -->
  <path d="M 95,166 C 190,160 265,124 306,72 C 318,58 326,72 338,146 C 344,174 358,181 485,183" fill="none" stroke="#0284c7" stroke-width="2.4"/>
  <!-- Legend -->
  <rect x="385" y="54" width="130" height="50" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="398" y1="71" x2="424" y2="71" stroke="#0284c7" stroke-width="2.4"/>
  <text x="432" y="75" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0284c7">20 K (sharper)</text>
  <line x1="398" y1="91" x2="424" y2="91" stroke="#d97706" stroke-width="2.4" stroke-dasharray="6,3"/>
  <text x="432" y="95" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#d97706">85 K (rounded)</text>
</svg>`,
          caption: '示意圖：在費米能 E_F（橫軸 0）附近，降溫至 20 K 會讓邊緣比 85 K 更尖銳，其餘能量區的整體特徵幾乎一致。',
        },
        {
          type: 'note',
          label: '核心假設提醒：Ideal electron gas（30:39–31:09）',
          text: '- 只要看到 **ideal electron gas（理想電子氣）**，就代表**沒有電子-電子交互作用（no electron-electron interaction）**。\n- 電子彼此看不見對方，像互不吸引也不排斥的撞球（billiard balls）。',
        },
      ],
      teacherTips: [
        '做凝態實驗時別擔心 $100\\text{ K}$ 無法跟 DFT 的 $0\\text{ K}$ 計算比較，原因正是 $T \\ll T_F$。',
        '記住 ARPES 全名：Angle-Resolved PhotoEmission Spectroscopy。',
      ],
      quiz: [
        {
          id: 'ch6-3-q7',
          question: '為什麼一般金屬在室溫（$300\\text{ K}$）或 $100\\text{ K}$ 的實驗數據，通常可以直接與 $T = 0\\text{ K}$ 的理論能帶計算比較？',
          options: [
            '因為電子在室溫下完全停止熱運動',
            '因為 $T_F$ 高達數萬 K，室溫遠小於 $T_F$，費米-狄拉克分布的溫度展寬極小',
            '因為 $300\\text{ K}$ 時費米能會變成零',
            '因為理論計算已經自動扣除了所有電子-電子交互作用',
          ],
          answerIndex: 1,
          explanation: '金屬的費米溫度 $T_F$ 常見約 $50{,}000\\text{ K}$，$300\\text{ K}$ 相較之下非常小，故分布與 $T=0\\text{ K}$ 幾乎相同。',
        },
        {
          id: 'ch6-3-q8',
          question: '老師在課堂上介紹哪一種實驗工具是「能直接觀測材料能帶結構」的利器？',
          options: ['X 光繞射（XRD）', '掃描穿隧顯微術（STM）', '角解析光電子能譜（ARPES）', '拉曼光譜（Raman）'],
          answerIndex: 2,
          explanation: '老師明確介紹 ARPES（Angle-Resolved PhotoEmission Spectroscopy）是目前能直接觀測材料能帶結構的實驗工具。',
        },
        {
          id: 'ch6-3-q9',
          question: '課堂中強調「ideal electron gas（理想電子氣）」一詞代表什麼物理假設？',
          options: [
            '電子沒有質量',
            '電子之間沒有交互作用（no electron-electron interaction）',
            '電子不受包立不相容原理限制',
            '電子必須處於絕對零度',
          ],
          answerIndex: 1,
          explanation: '理想電子氣假設電子彼此間沒有庫侖交互作用，如同互不干擾的撞球（billiard balls）。',
        },
      ],
    },
    {
      id: 'ch6-3-s4',
      title: '三維自由電子氣：薛丁格方程式、駐波解與行進平面波',
      timestampStart: '31:09',
      timestampEnd: '44:01',
      plainExplanation: [
        '前半段結束了 6.2 節的溫度效應，後半段正式把一維自由電子氣推廣到真實世界的**三維空間（Free electron gas in three dimensions）**。',
        '在一維時，薛丁格方程式只對 $x$ 做二次微分；到了三維，我們必須對 $x, y, z$ 三個方向同時做偏微分再相加，這就是 **Eq. (6)**。假設電子被關在一個邊長為 $L$ 的立方體（cube with length $L$）裡，最直覺的解就是三個方向正弦駐波的乘積，寫成 **Eq. (7)**，其中 $n_x, n_y, n_z$ 都是正整數。',
        '不過在固態物理裡（例如計算聲子色散時），我們常常改用更好算的**週期性邊界條件（periodic boundary condition）**：也就是往 $x$（或 $y, z$）方向走過一個邊長 $L$ 後，波函數必須完全回到原樣 $\\psi(x+L, y, z) = \\psi(x, y, z)$。',
        '滿足這種週期性條件的基底函數就是指數形式的**行進平面波（traveling plane wave）Eq. (9)**：$\\psi_k(\\vec{r}) = \\exp(i\\vec{k}\\cdot\\vec{r})$。它要求每個方向的波向量 $k_x, k_y, k_z$ 只能取 $0, \\pm\\frac{2\\pi}{L}, \\pm\\frac{4\\pi}{L}, \\dots$（**Eq. (10)**，相鄰間距是 $\\frac{2\\pi}{L}$）。老師特別在黑板上做了一次週期性檢驗（**Eq. (11)**）：把 $x$ 換成 $x+L$，會多出一項 $e^{i2n\\pi} = 1$，波函數確實絲毫沒變！',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '三維非時變薛丁格方程式 — Eq. (6)',
          latex: '-\\frac{\\hbar^2}{2m} \\left( \\frac{\\partial^2}{\\partial x^2} + \\frac{\\partial^2}{\\partial y^2} + \\frac{\\partial^2}{\\partial z^2} \\right) \\psi_k(\\vec{r}) = E_k \\psi_k(\\vec{r}) \\quad \\text{--- (6)}',
          note: '假設電子被限制於邊長為 $L$ 的立方體（cube with length $L$）內，位勢為常數（設為 $0$）。',
        },
        {
          type: 'equation',
          label: '駐波解（Standing wave）— Eq. (7)',
          latex: '\\psi_n(\\vec{r}) = A \\sin\\!\\left(\\pi \\frac{n_x x}{L}\\right) \\sin\\!\\left(\\pi \\frac{n_y y}{L}\\right) \\sin\\!\\left(\\pi \\frac{n_z z}{L}\\right) \\quad \\text{--- (7)}',
          note: '其中 $n_x, n_y, n_z$ 為正整數（positive integers：$1, 2, 3, \\dots$）。（註：板書編號從 Eq. (7) 直接跳到 Eq. (9)，省略了原本的編號 (8)。）',
        },
        {
          type: 'diagram',
          label: '邊長為 L 的立方體與週期性邊界條件',
          svg: `<svg viewBox="0 0 560 225" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:560px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-63s4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <!-- 3D cube wireframe -->
  <g stroke="#0f172a" stroke-width="2" fill="none">
    <!-- back face -->
    <rect x="115" y="42" width="120" height="120" stroke="#94a3b8" stroke-dasharray="5,4"/>
    <!-- front face -->
    <rect x="65" y="77" width="120" height="120" fill="#e0f2fe" fill-opacity="0.35"/>
    <!-- connecting edges -->
    <line x1="65" y1="77" x2="115" y2="42"/>
    <line x1="185" y1="77" x2="235" y2="42"/>
    <line x1="185" y1="197" x2="235" y2="162"/>
    <line x1="65" y1="197" x2="115" y2="162" stroke="#94a3b8" stroke-dasharray="5,4"/>
  </g>
  <!-- Cube dimension L -->
  <text x="125" y="214" text-anchor="middle" font-family="serif" font-size="14" font-style="italic" font-weight="bold" fill="#0f172a">L</text>
  <text x="50" y="142" text-anchor="middle" font-family="serif" font-size="14" font-style="italic" font-weight="bold" fill="#0f172a">L</text>
  <text x="220" y="189" text-anchor="middle" font-family="serif" font-size="14" font-style="italic" font-weight="bold" fill="#0f172a">L</text>
  <!-- Periodic arrow from x=0 to x=L -->
  <path d="M 65,120 Q 125,95 185,120" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arr-63s4)"/>
  <text x="125" y="102" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0284c7">x → x + L</text>
  <!-- Right summary box -->
  <rect x="278" y="42" width="258" height="155" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="295" y="68" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a">Periodic Boundary Condition</text>
  <text x="295" y="92" font-family="serif" font-size="13" fill="#0284c7">ψ(x + L, y, z) = ψ(x, y, z)</text>
  <text x="295" y="114" font-family="serif" font-size="13" fill="#0284c7">ψ(x, y + L, z) = ψ(x, y, z)</text>
  <text x="295" y="136" font-family="serif" font-size="13" fill="#0284c7">ψ(x, y, z + L) = ψ(x, y, z)</text>
  <line x1="295" y1="152" x2="518" y2="152" stroke="#e2e8f0" stroke-width="1.2"/>
  <text x="295" y="172" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#334155">Plane wave: ψ_k(r) = exp(i k · r)</text>
  <text x="295" y="189" font-family="sans-serif" font-size="11" fill="#475569">k_{x,y,z} = 0, ±2π/L, ±4π/L, …</text>
</svg>`,
          caption: '邊長 L 的立方體採用週期性邊界條件後，波函數可寫成行進平面波 exp(i k · r)，波向量分量間距為 2π/L。',
        },
        {
          type: 'equation',
          label: '行進平面波解與波向量量化 — Eq. (9) & (10)',
          latex: '\\psi_k(\\vec{r}) = \\exp(i\\vec{k}\\cdot\\vec{r}) \\quad \\text{--- (9)}',
          note: '其中 $k_{x,y,z} = 0,\\; \\pm\\frac{2\\pi}{L},\\; \\pm\\frac{4\\pi}{L},\\; \\dots$ **--- Eq. (10)**，即 $k_x = \\frac{2n\\pi}{L}$（$n = 0, \\pm 1, \\pm 2, \\dots$）。（註：板書將其稱作「另一種寫駐波的方法」，嚴格而言這是改用週期性邊界條件後的**行進平面波**基底，與聲子色散推導相同。）',
        },
        {
          type: 'derivation',
          label: '週期性條件檢驗（Test periodicity）— Eq. (11)',
          steps: [
            {
              title: 'Step 1：只檢驗 $x$ 方向，將 $x$ 代換為 $x + L$ 並代入 $k_x = \\frac{2n\\pi}{L}$',
              latex: '\\exp\\!\\left[i k_x (x + L)\\right] = \\exp\\!\\left[i \\cdot 2n\\pi \\cdot \\frac{x + L}{L}\\right]',
              explain: '老師口語一度講成 $m\\pi/L$，但黑板正確寫下 $2n\\pi$（$n$ 為整數）。',
            },
            {
              title: 'Step 2：拆開分數並利用 $e^{i2n\\pi} = 1$',
              latex: '= \\exp\\!\\left[i \\frac{2n\\pi}{L} x\\right] \\cdot \\underbrace{\\exp(i 2n\\pi)}_{=\\,1} = \\exp(i k_x x) \\quad \\text{--- (11)}',
              explain: '因此波函數在每移動一個邊長 $L$ 後完全復原，通過週期性測試！',
            },
          ],
        },
      ],
      teacherTips: [
        '記住兩種邊界條件的 $k$ 間距差別：駐波 Eq. (7) 是正整數 $n\\pi/L$；週期性行進平面波 Eq. (9) 是整數 $2n\\pi/L$（含正、負與 $0$）。',
      ],
      quiz: [
        {
          id: 'ch6-3-q10',
          question: '在週期性邊界條件 $\\psi(x+L, y, z) = \\psi(x, y, z)$ 下，三維行進平面波 $\\psi_k(\\vec{r}) = \\exp(i\\vec{k}\\cdot\\vec{r})$ 所允許的波向量分量 $k_x$ 為何？',
          options: [
            '$k_x = \\frac{\\pi}{L}, \\frac{2\\pi}{L}, \\frac{3\\pi}{L}, \\dots$（僅正數）',
            '$k_x = 0, \\pm\\frac{2\\pi}{L}, \\pm\\frac{4\\pi}{L}, \\dots$',
            '$k_x = 0, \\pm\\frac{\\pi}{2L}, \\pm\\frac{3\\pi}{2L}, \\dots$',
            '任意連續實數皆可',
          ],
          answerIndex: 1,
          explanation: '由 Eq. (10)–(11)，唯有 $k_x = \\frac{2n\\pi}{L}$（$n = 0, \\pm 1, \\pm 2, \\dots$）才能讓 $\\exp(ik_x L) = \\exp(i2n\\pi) = 1$，滿足週期性邊界條件。',
        },
        {
          id: 'ch6-3-q11',
          question: '在駐波解 Eq. (7) $\\psi_n(\\vec{r}) = A\\sin(\\pi\\frac{n_x x}{L})\\sin(\\pi\\frac{n_y y}{L})\\sin(\\pi\\frac{n_z z}{L})$ 中，量子數 $n_x, n_y, n_z$ 的取值條件為何？',
          options: ['皆為正整數（$1, 2, 3, \\dots$）', '可為 $0$ 或正整數', '可為正、負整數與 $0$', '可為任意半整數'],
          answerIndex: 0,
          explanation: '若任何一個 $n_i = 0$，整個正弦乘積波函數就會處處為 $0$（無物理意義），故 $n_x, n_y, n_z$ 必須為正整數。',
        },
        {
          id: 'ch6-3-q12',
          question: '老師檢驗平面波週期性時，$\\exp[i k_x (x+L)] = \\exp(i k_x x)$ 成立的數學關鍵在於哪個恆等式？',
          options: ['$\\exp(i n\\pi) = 1$', '$\\exp(i 2n\\pi) = 1$（$n$ 為整數）', '$\\sin(n\\pi) = 1$', '$\\cos(n\\pi) = 0$'],
          answerIndex: 1,
          explanation: '將 $k_x = 2n\\pi/L$ 代入多出來的項 $\\exp(ik_x L) = \\exp(i2n\\pi)$，由歐拉公式得 $\\cos(2n\\pi) + i\\sin(2n\\pi) = 1$。',
        },
      ],
    },
    {
      id: 'ch6-3-s5',
      title: '三維自由電子能量 Eq. (12)、線動量算符與電子速度',
      timestampStart: '44:01',
      timestampEnd: '49:58',
      plainExplanation: [
        '有了三維平面波 Eq. (9) 後，剩下的計算就非常漂亮又乾淨！我們把它直接代回三維薛丁格方程式 Eq. (6)，對 $x, y, z$ 各做兩次偏微分，每次微分都會從指數上掉下一個 $i k_j$，做兩次就變成 $(i k_j)^2 = -k_j^2$，負號剛好跟外面的負號抵銷，立刻得到 **Eq. (12)**：$E_k = \\frac{\\hbar^2}{2m}(k_x^2 + k_y^2 + k_z^2)$。',
        '和一維的結果比一比，一維只有 $k_x^2$ 一項，三維則是把 $x, y, z$ 三個方向的波向量平方全部加起來（也就是向量長度平方 $k^2 = |\\vec{k}|^2$）。',
        '最後老師幫大家複習量子力學裡的**線動量算符（linear momentum operator）** $\\hat{\\vec{P}} = -i\\hbar\\vec{\\nabla}$。把它作用在行進平面波 $\\psi_k(\\vec{r}) = \\exp(i\\vec{k}\\cdot\\vec{r})$ 上，梯度算符 $\\vec{\\nabla}$ 會把 $i\\vec{k}$ 拉出來，與前面的 $-i\\hbar$ 相乘（因為 $-i \\cdot i = +1$），乾淨地吐出本徵值 **$\\hbar\\vec{k}$**。',
        '這再次印證了量子力學中自由電子的動量就是 $\\vec{p} = \\hbar\\vec{k}$。只要再把動量除以電子質量 $m_e$，立刻就能算出電子的速度：**$\\vec{v} = \\frac{\\hbar\\vec{k}}{m_e}$**！',
      ],
      boardContent: [
        {
          type: 'derivation',
          label: '將 Eq. (9) 代入 Eq. (6) 推導三維自由電子能量 — Eq. (12)',
          steps: [
            {
              title: 'Step 1：對 $\\psi_k(\\vec{r}) = \\exp[i(k_x x + k_y y + k_z z)]$ 做二次偏微分',
              latex: '\\frac{\\partial^2}{\\partial x^2}\\psi_k = (ik_x)^2 \\psi_k = -k_x^2 \\psi_k \\quad (y, z\\text{ 方向同理})',
              explain: '指數函數微分不改變自身形式，只會把係數乘出來；連續兩次偏微分產生 $(i)^2 = -1$。',
            },
            {
              title: 'Step 2：代入三維薛丁格方程式 Eq. (6)',
              latex: '-\\frac{\\hbar^2}{2m} \\left( -k_x^2 - k_y^2 - k_z^2 \\right) \\psi_k(\\vec{r}) = E_k \\psi_k(\\vec{r})',
              explain: '左右兩邊同時消去非零波函數 $\\psi_k(\\vec{r})$，並消去兩個負號。',
            },
            {
              title: 'Step 3：整理得三維自由電子能量色散關係',
              latex: 'E_k = \\frac{\\hbar^2}{2m}\\left(k_x^2 + k_y^2 + k_z^2\\right) = \\frac{\\hbar^2 k^2}{2m} \\quad \\text{--- (12)}',
              explain: '與一維相比，多了 $k_y^2$ 與 $k_z^2$ 兩項，能量呈各向同性的拋物線分布。',
            },
          ],
        },
        {
          type: 'derivation',
          label: '線動量算符作用於平面波與電子速度',
          steps: [
            {
              title: 'Step 1：寫出三維線動量算符',
              latex: '\\vec{P} = -i\\hbar\\vec{\\nabla} = -i\\hbar\\left(\\frac{\\partial}{\\partial x}\\hat{x} + \\frac{\\partial}{\\partial y}\\hat{y} + \\frac{\\partial}{\\partial z}\\hat{z}\\right)',
              explain: '倒三角形 $\\vec{\\nabla}$ 是梯度算符（gradient operator）。',
            },
            {
              title: 'Step 2：作用在 Eq. (9) 平面波上求本徵值',
              latex: '\\vec{P}\\psi_k(\\vec{r}) = -i\\hbar\\vec{\\nabla}\\exp(i\\vec{k}\\cdot\\vec{r}) = (-i\\hbar)(i\\vec{k})\\exp(i\\vec{k}\\cdot\\vec{r}) = \\hbar\\vec{k}\\,\\psi_k(\\vec{r})',
              explain: '利用 $-i \\cdot i = 1$，得到動量本徵值（eigenvalue）為 $\\vec{p} = \\hbar\\vec{k}$。',
            },
            {
              title: 'Step 3：求自由電子速度',
              latex: '\\vec{v} = \\frac{\\vec{p}}{m_e} = \\frac{\\hbar\\vec{k}}{m_e}',
              explain: '後續計算費米速度（Fermi velocity $v_F$）與電導率都會直接用到這個式子。',
            },
          ],
        },
      ],
      teacherTips: [
        '注意板書寫 $\\vec{P}$ 沒有加帽子，但強調它是動量算符（operator），作用在 $\\psi_k(\\vec{r})$ 上會吐出本徵值 $\\hbar\\vec{k}$。',
        '課程在 49:58 結束並發還期中考卷，下一節將延續三維自由電子氣計算總電子數、費米球與費米能。',
      ],
      quiz: [
        {
          id: 'ch6-3-q13',
          question: '將平面波 $\\psi_k(\\vec{r}) = \\exp(i\\vec{k}\\cdot\\vec{r})$ 代入三維薛丁格方程式 Eq. (6)，推得的能量 $E_k$（Eq. 12）為何？',
          options: [
            '$E_k = \\frac{\\hbar}{2m}(k_x + k_y + k_z)$',
            '$E_k = \\frac{\\hbar^2}{2m}(k_x^2 + k_y^2 + k_z^2)$',
            '$E_k = -\\frac{\\hbar^2}{2m}(k_x^2 + k_y^2 + k_z^2)$',
            '$E_k = \\frac{\\hbar^2}{m}(k_x^2 + k_y^2 + k_z^2)$',
          ],
          answerIndex: 1,
          explanation: '兩次偏微分產生 $-(k_x^2+k_y^2+k_z^2)$，與前方的 $-\\frac{\\hbar^2}{2m}$ 相乘負負得正，故得 $E_k = \\frac{\\hbar^2}{2m}(k_x^2+k_y^2+k_z^2)$。',
        },
        {
          id: 'ch6-3-q14',
          question: '以動量算符 $\\vec{P} = -i\\hbar\\vec{\\nabla}$ 作用在行進平面波 $\\psi_k(\\vec{r}) = \\exp(i\\vec{k}\\cdot\\vec{r})$ 上，得到的動量本徵值為何？',
          options: ['$-\\hbar\\vec{k}$', '$i\\hbar\\vec{k}$', '$\\hbar\\vec{k}$', '$\\frac{\\hbar}{\\vec{k}}$'],
          answerIndex: 2,
          explanation: '$\\vec{\\nabla}\\exp(i\\vec{k}\\cdot\\vec{r}) = i\\vec{k}\\exp(i\\vec{k}\\cdot\\vec{r})$，乘上 $-i\\hbar$ 後因 $(-i)(i) = +1$，得本徵值 $\\hbar\\vec{k}$。',
        },
        {
          id: 'ch6-3-q15',
          question: '已知自由電子的波向量為 $\\vec{k}$、質量為 $m_e$，則該電子的速度 $\\vec{v}$ 為何？',
          options: ['$\\vec{v} = \\frac{\\hbar\\vec{k}}{m_e}$', '$\\vec{v} = \\frac{\\hbar^2 k^2}{2m_e}$', '$\\vec{v} = m_e\\hbar\\vec{k}$', '$\\vec{v} = \\frac{m_e}{\\hbar\\vec{k}}$'],
          answerIndex: 0,
          explanation: '由動量 $\\vec{p} = m_e\\vec{v} = \\hbar\\vec{k}$，移項即得 $\\vec{v} = \\frac{\\hbar\\vec{k}}{m_e}$。',
        },
      ],
    },
  ],
};
