export default {
  id: 'ch6-2',
  code: 'CH6-2',
  chapter: 6,
  title: '一維無限深位勢井、離散能階與費米能',
  date: '2026-11-09',
  duration: '52:24',
  youtubeId: 'acilQI4DxVM',
  youtubeUrl: 'https://www.youtube.com/watch?v=acilQI4DxVM',
  overview:
    '本集接續第六章「自由電子費米氣體」，完整推導一維無限深位勢井（長度 $L$）中電子的駐波解與離散能階。課程先以 Fig. 2 建立駐波與節點圖像，接著用白話例子解釋量子力學的算符（operator）概念，從動量算符 $\\hat{P} = -i\\hbar\\frac{\\partial}{\\partial x}$ 寫出一維薛丁格方程式 Eq. (1)。代入邊界條件 $\\psi_n(0) = \\psi_n(L) = 0$ 與正弦駐波猜測解後，依序推得波長量子化 Eq. (2) 與離散能階 $E_n = \\frac{\\hbar^2}{2m}(\\frac{n\\pi}{L})^2$ Eq. (3)。後半段將 $N$ 個電子（以 $N=6$ 為例）依包立不相容原理填入能階，介紹能量簡併（energy degenerate）與費米能（Fermi energy, $E_F$）Eq. (4)，最後以 1 莫耳金原子的亞佛加厥數量級說明為何金屬的 $E_F$ 高達數萬 K。',
  examHighlights: [
    {
      tag: '易錯提醒',
      title: '區分戴帽子的算符與數值，一維偏微分可改寫為全微分',
      detail: '板書特別用 $\\hat{H}$、$\\hat{P}$ 標示算符（operator）以區別一般數值（如能量 $E_n$）；且因為本問題只在一維 $x$ 方向上討論，$\\psi_n(x)$ 不是 $y, z$ 的函數，故 $\\frac{\\partial^2 \\psi_n}{\\partial x^2}$ 可改寫為 $\\frac{d^2 \\psi_n}{dx^2}$。',
      timestamp: '12:26',
      seconds: 746,
    },
    {
      tag: '必考推導',
      title: '完整推導一維離散能階 Eq. (1) → (2) → (3)',
      detail: '從 $-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi_n}{dx^2} = E_n\\psi_n$ 出發，利用邊界條件 $\\psi_n(0)=\\psi_n(L)=0$ 猜測 $\\psi_n(x)=A\\sin(\\frac{2\\pi}{\\lambda_n}x)$，求得 $L=\\frac{1}{2}n\\lambda_n$、$\\lambda_n=\\frac{2L}{n}$，二次微分代回即得 $E_n = \\frac{\\hbar^2}{2m}(\\frac{n\\pi}{L})^2$。',
      timestamp: '29:56',
      seconds: 1796,
    },
    {
      tag: '核心觀念',
      title: '主量子數 n 從 1 開始，基態能量不等於零',
      detail: '一維盒中 $n = 1, 2, 3, \\dots$ 不能從 0 開始（$n=0$ 會讓波函數處處為 0），因此電子的最低能量 $E_1 = \\frac{\\hbar^2}{2m}(\\frac{\\pi}{L})^2 \\neq 0$，且各能階依 $n^2$ 呈 $1, 4, 9, \\dots$ 比例跳升。',
      timestamp: '30:28',
      seconds: 1828,
    },
    {
      tag: '必考觀念',
      title: '費米能 E_F 的嚴格定義必須限定在基態（T = 0 K）',
      detail: '費米能 $E_F$ 定義為 $N$ 個電子在基態（ground state，亦即 $T = 0\\text{ K}$）下最高被佔據能階（topmost filled level）的能量。忽略軌道量子數時每個 $n$ 可容納自旋上下 2 個電子，故 $n_F = N/2$，$E_F = \\frac{\\hbar^2}{2m}(\\frac{N\\pi}{2L})^2$。',
      timestamp: '45:58',
      seconds: 2758,
    },
    {
      tag: '物理直覺',
      title: '一般金屬材料的費米能非常巨大（等效數萬 K）',
      detail: '以 1 莫耳金原子（$1\\text{ mole Au atoms}$）為例，$N = 6.02 \\times 10^{23}$，代入 Eq. (4) 後還會再平方，使金屬的費米能高達數萬 K 的能量尺度（遠高於室溫）。',
      timestamp: '50:23',
      seconds: 3023,
    },
    {
      tag: '下節預告',
      title: '有限溫度（非基態）的電子分布',
      detail: '真實環境不可能處於絕對零度，熱能會讓電子有機會激發到高能階。週四下一節（CH6-3）將進一步討論非基態（$T > 0$）下的費米能與電子佔據機率。',
      timestamp: '51:46',
      seconds: 3106,
    },
  ],
  sections: [
    {
      id: 'ch6-2-s1',
      title: '一維無限深位勢井模型與駐波圖像（Fig. 2）',
      timestampStart: '00:26',
      timestampEnd: '05:46',
      plainExplanation: [
        '延續上一集結尾的標題，本集正式求解「一維空間的離散能階（Energy levels in one dimension）」。想像把一顆質量為 $m$ 的單一電子，關進一條長度為 $L$ 的直線區間 $0 \\le x \\le L$ 中，左右兩端各有一道「無限高的牆壁（infinite barriers）」，電子完全無法逃出牆外。',
        '這樣被兩端鎖死的電子，它的波函數 $\\psi_n(x)$ 長什麼樣子？就像你在普通物理學過的兩端固定弦駐波（standing wave）一樣：牆壁（$x=0$ 與 $x=L$）的位置永遠是**節點（node）**，振幅必須為 $0$。',
        '老師先在黑板上畫出課本 **Fig. 2**：最低能量的基態 $n=1$ 剛好形成半個波長（沒有額外節點）；當主量子數 $n > 1$ 時，兩端之間會多出額外節點（$n=2$ 多 $1$ 個，$n=3$ 多 $2$ 個，規律是 $n-1$ 個內部節點）。',
        '圖的縱軸代表能量 $E$，單位先設定為 $\\frac{\\hbar^2}{2m}\\left(\\frac{\\pi}{L}\\right)^2$。在這個單位下，$n=1, 2, 3$ 三條虛線的高度分別是 **$1, 4, 9$**。接下來我們就要從薛丁格方程式一步步推導出為什麼能量是這樣跳的。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '問題設定（00:42–02:41 板書）',
          text: '**Energy levels in one dimension**\n- An electron with mass **$m$** is confined to a length **$L$** by **infinite barriers** ($0 \\le x \\le L$).\n- The wave function **$\\psi_n(x)$** is a solution of the **Schrödinger equation**.\n- 主量子數（principal quantum number）：$n = 1, 2, 3, \\dots$',
        },
        {
          type: 'diagram',
          label: '一維無限深位勢井駐波波函數與能階（Fig. 2）',
          svg: `<svg viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:600px;display:block;margin:0 auto;">
  <defs>
    <marker id="arrow-62s1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Title -->
  <text x="315" y="24" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#0f172a">Wave functions in 1D infinite potential well (Fig. 2)</text>
  <!-- Infinite walls -->
  <line x1="150" y1="275" x2="150" y2="48" stroke="#0f172a" stroke-width="3"/>
  <line x1="460" y1="275" x2="460" y2="48" stroke="#0f172a" stroke-width="3"/>
  <line x1="150" y1="275" x2="460" y2="275" stroke="#0f172a" stroke-width="2.5"/>
  <!-- Shaded barrier hint -->
  <rect x="136" y="48" width="14" height="227" fill="#e2e8f0"/>
  <rect x="460" y="48" width="14" height="227" fill="#e2e8f0"/>
  <!-- Axis labels -->
  <text x="150" y="294" text-anchor="middle" font-family="serif" font-size="15" font-weight="bold" fill="#0f172a">0</text>
  <text x="460" y="294" text-anchor="middle" font-family="serif" font-size="15" font-style="italic" font-weight="bold" fill="#0f172a">L</text>
  <text x="305" y="308" text-anchor="middle" font-family="serif" font-size="14" fill="#475569">x (position)</text>
  <!-- Y-axis label -->
  <text x="46" y="165" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155" transform="rotate(-90 46 165)">E in units of ħ²/(2m)·(π/L)²</text>
  <!-- Energy level dashed lines: n=1 (y=235), n=2 (y=170), n=3 (y=88) -->
  <line x1="150" y1="235" x2="460" y2="235" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6,5"/>
  <line x1="150" y1="170" x2="460" y2="170" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6,5"/>
  <line x1="150" y1="88" x2="460" y2="88" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6,5"/>
  <!-- Left tick numbers -->
  <text x="128" y="240" text-anchor="end" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0f172a">1</text>
  <text x="128" y="175" text-anchor="end" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0f172a">4</text>
  <text x="128" y="93" text-anchor="end" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0f172a">9</text>
  <!-- Right n labels -->
  <text x="486" y="240" font-family="serif" font-size="14" font-weight="bold" fill="#0369a1">n = 1</text>
  <text x="486" y="175" font-family="serif" font-size="14" font-weight="bold" fill="#0f766e">n = 2</text>
  <text x="486" y="93" font-family="serif" font-size="14" font-weight="bold" fill="#b45309">n = 3</text>
  <!-- n=1 sine wave (half wavelength): y = 235 - 26*sin(pi*t) -->
  <path d="M 150 235 Q 305 182 460 235" fill="none" stroke="#0284c7" stroke-width="2.6"/>
  <!-- n=2 sine wave (1 full wavelength): node at x=305 -->
  <path d="M 150 170 Q 227.5 112 305 170 Q 382.5 228 460 170" fill="none" stroke="#0d9488" stroke-width="2.6"/>
  <circle cx="305" cy="170" r="4" fill="#dc2626"/>
  <text x="305" y="156" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">node</text>
  <!-- n=3 sine wave (1.5 wavelengths): nodes at 253.3 and 356.7 -->
  <path d="M 150 88 Q 201.7 32 253.3 88 Q 305 144 356.7 88 Q 408.3 32 460 88" fill="none" stroke="#d97706" stroke-width="2.6"/>
  <circle cx="253.3" cy="88" r="4" fill="#dc2626"/>
  <circle cx="356.7" cy="88" r="4" fill="#dc2626"/>
  <text x="253.3" y="106" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#dc2626">node</text>
  <text x="356.7" y="106" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="bold" fill="#dc2626">node</text>
</svg>`,
          caption: '重繪自老師 02:35–04:05 板書 Fig. 2：無限高障壁迫使兩端 x = 0, L 必為節點，n = 1, 2, 3 分別有 0, 1, 2 個內部節點，能量依 n² 比例為 1, 4, 9。',
        },
      ],
      teacherTips: [
        '記住駐波兩端（牆壁上）一定是節點（node），波函數振幅必須為 0；當 $n > 1$ 時會多出 $n-1$ 個內部節點。',
        '注意老師板書與課本寫的波函數符號是 $\\psi_n(x)$（語音辨識容易誤聽成 $\\phi_n$）。',
      ],
      quiz: [
        {
          id: 'ch6-2-q1',
          question: '在一維無限深位勢井（$0 \\le x \\le L$）中，第 $n=3$ 態的駐波波函數 $\\psi_3(x)$ 在牆壁「內部」（不含 $x=0$ 與 $x=L$）共有幾個節點（node）？',
          options: ['0 個', '1 個', '2 個', '3 個'],
          answerIndex: 2,
          explanation: '從 Fig. 2 可直接看出：$n=1$ 有 0 個內部節點，$n=2$ 有 1 個內部節點（在 $x=L/2$），$n=3$ 有 2 個內部節點（在 $x=L/3$ 與 $2L/3$），一般規律為 $n-1$ 個。',
        },
        {
          id: 'ch6-2-q2',
          question: '在 Fig. 2 中，縱軸能量以 $\\frac{\\hbar^2}{2m}(\\frac{\\pi}{L})^2$ 為單位時，$n=1, 2, 3$ 三個能階的數值分別為何？',
          options: ['1, 2, 3', '1, 4, 9', '1, 3, 5', '2, 4, 6'],
          answerIndex: 1,
          explanation: '因為能量正比於 $n^2$，所以 $n=1, 2, 3$ 對應的能量單位分別為 $1^2=1$、$2^2=4$、$3^2=9$。',
        },
        {
          id: 'ch6-2-q3',
          question: '為什麼電子在 $x=0$ 與 $x=L$ 兩處的波函數振幅必須為 0？',
          options: [
            '因為兩端有無限高的位能障壁（infinite barriers），電子無法穿出牆外',
            '因為電子在牆壁處速度最快',
            '因為這裡忽略了電子的質量',
            '因為 $n$ 必須是偶數',
          ],
          answerIndex: 0,
          explanation: '無限高的障壁將電子完全限制在 $0 \\le x \\le L$ 內，如同兩端固定的駐波弦，牆壁上不能有振幅，故必為節點 $\\psi_n(0)=\\psi_n(L)=0$。',
        },
      ],
    },
    {
      id: 'ch6-2-s2',
      title: '算符概念、動量算符與一維薛丁格方程式 Eq. (1)',
      timestampStart: '05:46',
      timestampEnd: '17:22',
      plainExplanation: [
        '為了照顧非物理系背景的同學，老師特地花幾分鐘用白話解釋什麼是「**算符（operator）**」。想像你自訂一個「符號算符（sign operator）」，用方框 $\\square$ 表示，它的功能是把函數裡所有的正負號都反過來；當它作用在某個函數 $f(x)$ 上，就會輸出符號翻轉後的新函數。所以算符的本質很單純：**對一個函數執行特定數學操作的指令**。',
        '在量子力學中，薛丁格方程式寫成 $\\hat{H}\\psi_n = E_n\\psi_n$。老師刻意在 $H$ 與 $P$ 上面戴一頂小帽子（hat），用來區分「算符（$\\hat{H}, \\hat{P}$）」和「一般數值（能量 $E_n$）」。哈密頓算符（Hamiltonian operator）$\\hat{H}$ 作用在波函數 $\\psi_n$ 上，會吐出這顆電子的能量數值 $E_n$ 乘以原本的波函數。',
        '古典力學裡總能量包含位能與動能；現在我們忽略位能（井內視作自由運動 $V=0$），於是哈密頓算符只剩下動能項 $\\hat{H} = \\frac{\\hat{P}^2}{2m}$（把 $p=mv$ 代入就是熟悉的 $\\frac{1}{2}mv^2$）。',
        '量子力學規定動量算符是 $\\hat{P} = -i\\hbar\\frac{\\partial}{\\partial x}$，也就是「對位置做一次微分再乘上 $-i\\hbar$」。平方後 $(-i\\hbar)^2 = (-i)^2\\hbar^2 = -\\hbar^2$，虛數單位 $i$ 消失了，變成 $-\\hbar^2\\frac{\\partial^2}{\\partial x^2}$。最後因為系統只在一維 $x$ 方向上變化（不依賴 $y, z$），可以把偏微分符號 $\\partial$ 改寫為全微分符號 $d$，就得到課本的 **Eq. (1)**！',
      ],
      boardContent: [
        {
          type: 'note',
          label: '算符直覺比喻（07:41–08:36 板書）',
          text: '**Sign operator** 範例：定義方框 $\\square$ 為反轉函數正負號的算符，作用在 $f(x)$ 上會把函數中所有項目的符號翻轉。同樣地，**Hamiltonian operator $\\hat{H}$** 作用在 $\\psi_n$ 上，代表擷取系統的總能量：\n$$\\hat{H}\\psi_n = E_n \\psi_n$$\n（戴帽子的 $\\hat{H}, \\hat{P}$ 為**算符**；未戴帽子的 $E_n$ 為**能量數值**。）',
        },
        {
          type: 'equation',
          label: '忽略位能的哈密頓算符與動量算符',
          latex: '\\hat{H} = \\frac{\\hat{P}^2}{2m}, \\qquad \\hat{P} = -i\\hbar \\frac{\\partial}{\\partial x} \\implies \\hat{P}^2 = -\\hbar^2 \\frac{\\partial^2}{\\partial x^2}',
          note: '將 $p = mv$ 代入古典表達式 $p^2/(2m)$ 可回到 $\\frac{1}{2}mv^2$；而 $(-i)^2 = i^2 = -1$ 使虛數 $i$ 在 $\\hat{P}^2$ 中消失。',
        },
        {
          type: 'equation',
          label: '一維自由電子薛丁格方程式 — Eq. (1)',
          latex: '\\hat{H}\\psi_n = \\frac{\\hat{P}^2}{2m}\\psi_n = -\\frac{\\hbar^2}{2m}\\frac{\\partial^2 \\psi_n(x)}{\\partial x^2} = -\\frac{\\hbar^2}{2m}\\frac{d^2 \\psi_n(x)}{dx^2} = E_n \\psi_n(x) \\quad \\text{--- (1)}',
          note: '因 $\\psi_n(x)$ 僅為單一變數 $x$ 的函數（非 $y, z$ 的函數），故偏微分 $\\partial^2/\\partial x^2$ 可直接寫成全微分 $d^2/dx^2$。',
        },
      ],
      teacherTips: [
        '老師提醒：如果原本想記 $\\hat{P}^2$ 為正號就錯了，因為 $(-i)^2 = -1$，所以前面一定有一個**負號**！',
        '記得為什麼 Eq. (1) 裡沒有位能項 $V(x)$：這是因為在井內（$0 < x < L$）我們暫時忽略位能。',
      ],
      quiz: [
        {
          id: 'ch6-2-q4',
          question: '在量子力學中，一維動量算符 $\\hat{P} = -i\\hbar\\frac{\\partial}{\\partial x}$ 平方後，$\\hat{P}^2$ 的表示式為何？',
          options: [
            '$+\\hbar^2 \\frac{\\partial^2}{\\partial x^2}$',
            '$-\\hbar^2 \\frac{\\partial^2}{\\partial x^2}$',
            '$-i\\hbar^2 \\frac{\\partial^2}{\\partial x^2}$',
            '$+i\\hbar^2 \\frac{\\partial^2}{\\partial x^2}$',
          ],
          answerIndex: 1,
          explanation: '$(-i\\hbar)^2 = (-1)^2 (i)^2 \\hbar^2 = (1)(-1)\\hbar^2 = -\\hbar^2$，虛數 $i$ 會消失並留下負號，因此 $\\hat{P}^2 = -\\hbar^2 \\frac{\\partial^2}{\\partial x^2}$。',
        },
        {
          id: 'ch6-2-q5',
          question: '為什麼老師在寫下 Eq. (1) 時，把偏微分 $\\frac{\\partial^2 \\psi_n(x)}{\\partial x^2}$ 改寫成全微分 $\\frac{d^2 \\psi_n(x)}{dx^2}$？',
          options: [
            '因為本問題只在一維空間討論，$\\psi_n$ 只是 $x$ 的函數，不依賴 $y$ 或 $z$',
            '因為老師忘記偏微分怎麼寫',
            '因為位能 $V$ 為無限大',
            '因為能量 $E_n$ 是複數',
          ],
          answerIndex: 0,
          explanation: '當波函數只依賴單一空間座標 $x$ 而非多個座標（$y, z$）時，偏微分就等價於全微分，因此可寫成 $d^2\\psi_n(x)/dx^2$。',
        },
        {
          id: 'ch6-2-q6',
          question: '在方程式 $\\hat{H}\\psi_n = E_n\\psi_n$ 中，符號上方加帽子（hat）的 $\\hat{H}$ 代表什麼？',
          options: [
            '波函數的平均值',
            '算符（operator），對波函數執行特定運算操作',
            '電子的絕對位置',
            '能量單位的縮寫',
          ],
          answerIndex: 1,
          explanation: '老師特別以 hat 區分算符（如 $\\hat{H}, \\hat{P}$）與一般數值（如能量數值 $E_n$）。算符代表對函數做某種數學操作。',
        },
      ],
    },
    {
      id: 'ch6-2-s3',
      title: '邊界條件、駐波解猜測與波長量子化 Eq. (2)',
      timestampStart: '17:28',
      timestampEnd: '27:42',
      plainExplanation: [
        '有了微分方程式 Eq. (1) 之後，要怎麼解出 $\\psi_n(x)$？首先寫下**邊界條件（boundary conditions）**：在兩端牆壁上波函數必須為零，即 $\\psi_n(0) = \\psi_n(L) = 0$。',
        '接著老師教了課本最常使用的解題法——「**觀察猜測法（guess the solution）**」：暫時不管常數，觀察 Eq. (1) 可以發現，一個函數**對 $x$ 微分兩次之後，必須變回自己（差一個常數倍）**。在我們學過的函數裡，滿足這件事的只有三種：$\\sin$、$\\cos$ 與指數函數 $e^x$。',
        '配合左端邊界條件 $\\psi_n(0) = 0$，我們猜測正弦函數解：$\\psi_n(x) = A \\sin\\!\\left(\\frac{2\\pi}{\\lambda_n} x\\right)$，其中 $A$ 是常數、$\\lambda_n$ 是波長。老師分享了一個很好記的技巧：**$x$ 和 $\\lambda_n$ 都是長度單位，相除之後單位消掉，再乘上 $2\\pi$ 才是可以塞進 $\\sin$ 裡的角度（弧度）**。',
        '再把右端邊界條件 $\\psi_n(L) = 0$ 代入：要讓 $\\sin\\!\\left(\\frac{2\\pi}{\\lambda_n} L\\right) = 0$，括號裡的角度必須是 $\\pi$ 的整數倍 $n\\pi$！整理一下就得到 **Eq. (2)**：$L = \\frac{1}{2} n \\lambda_n$。這跟普物聲學裡的駐波公式完全一樣（例如 $n=1$ 時 $L = \\lambda_1/2$）。反解 $\\lambda_n = \\frac{2L}{n}$ 代回波函數，就得到乾淨的 $\\psi_n(x) = A\\sin\\!\\left(\\frac{n\\pi}{L} x\\right)$。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '邊界條件與猜測解（17:38–21:40 板書）',
          text: '- **Boundary conditions** for $\\psi_n(x)$：\n  $$\\psi_n(0) = \\psi_n(L) = 0$$\n- **We guess**：\n  $$\\psi_n(x) = A \\sin\\!\\left(\\frac{2\\pi}{\\lambda_n} \\cdot x\\right), \\quad \\text{where } A \\text{ is a constant.}$$\n  （因為二次微分後仍變回自己的常見函數只有 $\\sin$、$\\cos$、$e^x$，且 $\\sin(0)=0$ 自然滿足左端邊界條件。）',
        },
        {
          type: 'equation',
          label: '代入右端邊界條件推導波長量子化 — Eq. (2)',
          latex: '\\begin{aligned} \\text{With } \\psi_n(L) = 0 &\\implies \\sin\\!\\left(\\frac{2\\pi}{\\lambda_n} \\cdot L\\right) = 0 \\\\ &\\implies \\frac{2\\pi}{\\lambda_n} \\cdot L = n\\pi \\\\ &\\implies L = \\frac{1}{2} n \\lambda_n \\quad \\text{--- (2)} \\\\ &\\implies \\lambda_n = \\frac{2L}{n} \\end{aligned}',
          note: '整數 $n$ 使正弦函數為零；$n=1$ 時 $L = \\frac{1}{2}\\lambda_1$（半個波長），與普物駐波完全一致。',
        },
        {
          type: 'equation',
          label: '消去 λ_n 後的駐波波函數',
          latex: '\\psi_n(x) = A \\sin\\!\\left(\\frac{2\\pi}{2L/n} \\cdot x\\right) = A \\sin\\!\\left(\\frac{n\\pi}{L} \\cdot x\\right)',
          note: '接下來把這個乾淨的表示式微分兩次，代回 Eq. (1) 即可解出能量 $E_n$。',
        },
      ],
      teacherTips: [
        '記不住 $\\sin(\\frac{2\\pi}{\\lambda_n}x)$ 時用因次法：$x/\\lambda_n$ 無因次，乘以 $2\\pi$ 代表「一個波長對應 $2\\pi$ 弧度」。',
        '老師笑稱「猜解（guess）」是這本課本作者貫穿全書最常用的招式：先觀察微分兩次變回自己，再配合邊界條件鎖定正弦函數。',
      ],
      quiz: [
        {
          id: 'ch6-2-q7',
          question: '觀察一維薛丁格方程式，二階微分後能變回原函數（差一常數）的常見函數有哪三類？',
          options: [
            '$x^2, x^3, x^4$',
            '$\\sin, \\cos, e^x$',
            '$\\ln x, \\tan x, 1/x$',
            '$\\sqrt{x}, |x|, \\sin x$',
          ],
          answerIndex: 1,
          explanation: '老師在 19:43–19:56 明確指出：微分兩次後仍維持相同函數形式的只有 $\\sin$、$\\cos$ 與 exponential（$e^x$）。',
        },
        {
          id: 'ch6-2-q8',
          question: '由 Eq. (2) $L = \\frac{1}{2} n \\lambda_n$ 可知，基態（$n=1$）與第二激發態（$n=3$）的波長比 $\\lambda_1 : \\lambda_3$ 為何？',
          options: ['$1 : 3$', '$3 : 1$', '$1 : 9$', '$9 : 1$'],
          answerIndex: 1,
          explanation: '由 $\\lambda_n = \\frac{2L}{n}$ 可知波長與 $n$ 成反比，因此 $\\lambda_1 : \\lambda_3 = 1 : \\frac{1}{3} = 3 : 1$。',
        },
        {
          id: 'ch6-2-q9',
          question: '將 $\\lambda_n = \\frac{2L}{n}$ 代入 $\\psi_n(x) = A\\sin\\!\\left(\\frac{2\\pi}{\\lambda_n}x\\right)$ 後，括號內的角度化簡為何？',
          options: [
            '$\\frac{n\\pi}{L} x$',
            '$\\frac{2n\\pi}{L} x$',
            '$\\frac{n\\pi}{2L} x$',
            '$\\frac{2\\pi}{nL} x$',
          ],
          answerIndex: 0,
          explanation: '$\\frac{2\\pi}{2L/n} x = \\frac{2\\pi n}{2L} x = \\frac{n\\pi}{L} x$，分子與分母的 2 剛好約掉。',
        },
      ],
    },
    {
      id: 'ch6-2-s4',
      title: '微分代入求離散能階 Eq. (3)',
      timestampStart: '27:42',
      timestampEnd: '32:23',
      plainExplanation: [
        '現在我們手上有 $\\psi_n(x) = A\\sin\\!\\left(\\frac{n\\pi}{L}x\\right)$，只要對它連續微分兩次，代回 Eq. (1)，就能把能量 $E_n$ 解出來。',
        '一步一步做（絕不跳步）：',
        '第一次微分時，鏈鎖律把裡面的係數 $\\frac{n\\pi}{L}$ 拉出來，$\\sin$ 變成 $\\cos$；第二次微分時，再拉出一次 $\\frac{n\\pi}{L}$，同時 $\\cos$ 變成 $-\\sin$。所以 $\\frac{d^2\\psi_n}{dx^2} = -\\left(\\frac{n\\pi}{L}\\right)^2 \\psi_n(x)$。',
        '把這個結果代回 Eq. (1)：$-\\frac{\\hbar^2}{2m}\\left[-\\left(\\frac{n\\pi}{L}\\right)^2 \\psi_n(x)\\right] = E_n \\psi_n(x)$。負負得正，兩邊的 $\\psi_n(x)$ 消掉，就得到了本集最重要的核心公式 **Eq. (3)**：$E_n = \\frac{\\hbar^2}{2m}\\left(\\frac{n\\pi}{L}\\right)^2$。',
        '這個公式完美解釋了 Fig. 2 的兩個關鍵特徵：第一，能量**正比於 $n^2$**，所以當以 $\\frac{\\hbar^2}{2m}(\\frac{\\pi}{L})^2$ 為單位時，能階高度剛好是 $1, 4, 9, \\dots$；第二，**$n$ 從 $1$ 開始而不是從 $0$ 開始**，代表被關在一維盒中的電子，它的基態能量**不等於零**！',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '一階與二階微分完整推導（27:52–29:56 板書）',
          latex: '\\begin{aligned} \\frac{d\\psi_n}{dx} &= A \\left(\\frac{n\\pi}{L}\\right) \\cos\\!\\left(\\frac{n\\pi}{L} x\\right) \\\\ \\frac{d^2\\psi_n}{dx^2} &= -A \\left(\\frac{n\\pi}{L}\\right)^2 \\sin\\!\\left(\\frac{n\\pi}{L} x\\right) = -\\left(\\frac{n\\pi}{L}\\right)^2 \\psi_n(x) \\end{aligned}',
          note: '老師在黑板上特別圈出 $\\psi_n(x)$ 與 $\\frac{d^2\\psi_n}{dx^2}$ 兩處，提示兩者共同代入 Eq. (1)。',
        },
        {
          type: 'equation',
          label: '一維無限深位勢井的離散能階 — Eq. (3)',
          latex: 'E_n = \\frac{\\hbar^2}{2m} \\left(\\frac{n\\pi}{L}\\right)^2 \\qquad (n = 1, 2, 3, \\dots) \\quad \\text{--- (3)}',
          note: '當 $n=1$ 時，$E_1 = \\frac{\\hbar^2}{2m}(\\frac{\\pi}{L})^2$ 即為 Fig. 2 縱軸的基本能量單位；$n=2, 3$ 分別為 $4 E_1$ 與 $9 E_1$。',
        },
        {
          type: 'table',
          label: '前三個能階彙整表',
          headers: ['主量子數 n', '波長 λ_n', '內部節點數', '能量 E_n（以 E_1 為單位）'],
          rows: [
            ['n = 1（基態）', '2L', '0', '1（不為 0）'],
            ['n = 2', 'L', '1', '4'],
            ['n = 3', '2L/3', '2', '9'],
          ],
        },
      ],
      teacherTips: [
        '常考觀念陷阱：一維盒中電子的最低能量 $E_1$ **不等於 0**，因為 $n$ 從 1 開始而非 0（若 $n=0$，則 $\\psi_0(x)=0$ 處處為零，電子不存在）。',
        'Eq. (3) 只是「單一顆電子」在能階 $n$ 上的能量；接下來要看塞進 $N$ 顆電子時怎麼分布。',
      ],
      quiz: [
        {
          id: 'ch6-2-q10',
          question: '如果將一維無限深位勢井的長度 $L$ 縮短為原來的一半（$L \\to L/2$），基態能量 $E_1$ 會變為原來的幾倍？',
          options: ['1/2 倍', '2 倍', '4 倍', '1/4 倍'],
          answerIndex: 2,
          explanation: '由 Eq. (3) $E_n = \\frac{\\hbar^2}{2m}(\\frac{n\\pi}{L})^2$ 可知能量與 $L^2$ 成反比，因此 $L$ 減半時能量變為 $1/(1/2)^2 = 4$ 倍。',
        },
        {
          id: 'ch6-2-q11',
          question: '對 $\\psi_n(x) = A\\sin(\\frac{n\\pi}{L}x)$ 微分兩次代回 Eq. (1) 時，原本 Eq. (1) 前面的負號去哪裡了？',
          options: [
            '與二階微分 $\\frac{d^2}{dx^2}\\sin = -\\sin$ 產生的負號負負得正消掉了',
            '因為老師忽略了負號',
            '因為能量 $E_n$ 是負數',
            '因為 $n$ 平方後變負數',
          ],
          answerIndex: 0,
          explanation: '兩次微分使 $\\sin$ 變為 $-\\sin$，與 Eq. (1) 前面的 $-\\frac{\\hbar^2}{2m}$ 相乘後負負得正，得到正的動能 $E_n$。',
        },
        {
          id: 'ch6-2-q12',
          question: '為什麼一維無限深位勢井中電子的基態能量不為零？',
          options: [
            '因為位勢井內有很強的磁場',
            '因為主量子數 $n$ 從 1 開始（不能為 0），代入 Eq. (3) 得 $E_1 > 0$',
            '因為電子具有自旋',
            '因為 $\\hbar = 0$',
          ],
          answerIndex: 1,
          explanation: '如果 $n=0$，則波函數 $\\psi_0(x) = A\\sin(0) = 0$ 處處為零，沒有物理意義；因此最小整數是 $n=1$，對應非零基態能量 $E_1 = \\frac{\\hbar^2}{2m}(\\frac{\\pi}{L})^2$。',
        },
      ],
    },
    {
      id: 'ch6-2-s5',
      title: '填入 N 個電子、簡併態與費米能 Eq. (4)',
      timestampStart: '32:23',
      timestampEnd: '52:24',
      plainExplanation: [
        '前面的 Eq. (3) 只有討論「一顆電子」。現在真實金屬裡不可能只有一顆電子，如果我們想在這個一維盒裡填入 **$N$ 個電子**，該怎麼排？',
        '上一集我們學過，電子是費米子（fermions），填能階必須遵守**包立不相容原理（Pauli exclusion principle）**。為了簡化，老師先**忽略軌道量子數**（不討論 $s, p, d, \\dots$ 軌域），只保留兩個量子數：主量子數 $n = 1, 2, 3, \\dots$ 與自旋磁量子數 $m_s = +\\frac{1}{2}$（spin up $\\uparrow$）或 $-\\frac{1}{2}$（spin down $\\downarrow$）。',
        '老師用 **$N = 6$ 個電子、絕對零度 $T = 0\\text{ K}$** 為例：第 1 顆填進 $(n=1, m_s=+1/2)$，第 2 顆填進 $(n=1, m_s=-1/2)$；到這裡 $n=1$ 已經滿了，第 3 顆必須往上升到 $n=2$！依此類推，6 顆電子剛好把 $n=1, 2, 3$ 全部填滿（佔據數 occupancy 皆為 1），而從 $n=4$ 開始全部是空的（occupancy 為 0）。',
        '同一個 $n$ 裡面的 spin up 與 spin down 兩個量子態，因為在 $L$ 固定時能量只取決於 $n$，它們擁有完全相同的能量，這叫做**能量簡併（energy degenerate）**。老師順帶補充：若某個電子吸熱被激發到空能階（如 $n=4$），因為上下自旋能量相同沒有偏好，在量子力學裡它會是 spin up 與 spin down 的疊加態。',
        '接著老師正式定義超重要的名詞——**費米能（Fermi energy, $E_F$）**：**在 $N$ 個電子系統的基態（ground state，亦即 $T = 0\\text{ K}$）下，最高被佔據能階（topmost filled level）的能量**。以剛剛 $N=6$ 的例子，最高填滿到 $n_F = 3$。因為每個 $n$ 可塞 $2$ 個電子，所以 $n_F = \\frac{N}{2}$，代入 Eq. (3) 就得到 **Eq. (4)**：$E_F = \\frac{\\hbar^2}{2m}\\left(\\frac{N\\pi}{2L}\\right)^2$。',
        '最後老師給了一個震撼的數量級直覺：如果取 **1 莫耳金原子（$1\\text{ mole Au atoms}$）**，$N = 6.02 \\times 10^{23}$，放進 Eq. (4) 還要再**平方**！所以一般材料的費米能非常巨大（換算成溫度單位可達**數萬 K**）。而真實環境不可能在 $T=0\\text{ K}$，電子有機會受熱激發到高能階，這就是週四下一節（CH6-3）要討論的主題。',
      ],
      boardContent: [
        {
          type: 'table',
          label: 'N = 6 個電子在 T = 0 K 的填能階表（42:20 板書完整重排）',
          headers: ['n（主量子數）', 'm_s（磁量子數）', 'Occupancy（佔據數）', '備註'],
          rows: [
            ['1', '+1/2', '1', '與下一列 energy degenerate（簡併）'],
            ['1', '-1/2', '1', '與上一列 energy degenerate（簡併）'],
            ['2', '+1/2', '1', '能量為 4 E_1（簡併）'],
            ['2', '-1/2', '1', '能量為 4 E_1（簡併）'],
            ['3', '+1/2', '1', '能量為 9 E_1 = E_F（最高填滿能階 n_F = 3）'],
            ['3', '-1/2', '1', '能量為 9 E_1 = E_F（最高填滿能階 n_F = 3）'],
            ['4', '+1/2', '0', '基態時未佔據（空態）'],
            ['4', '-1/2', '0', '基態時未佔據（空態）'],
          ],
        },
        {
          type: 'diagram',
          label: '6 個電子填入一維能階與費米能 E_F 示意圖（T = 0 K）',
          svg: `<svg viewBox="0 0 600 265" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:600px;display:block;margin:0 auto;">
  <text x="300" y="25" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#0f172a">N = 6 個電子在 T = 0 K 填滿一維能階（忽略軌道量子數）</text>
  <!-- Energy arrow -->
  <defs>
    <marker id="arrow-62s5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <line x1="85" y1="240" x2="85" y2="48" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow-62s5)"/>
  <text x="64" y="60" font-family="serif" font-size="17" font-style="italic" font-weight="bold" fill="#0f172a">E</text>
  <!-- n=4 (empty) -->
  <line x1="145" y1="76" x2="365" y2="76" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="128" y="81" text-anchor="end" font-family="serif" font-size="14" font-weight="bold" fill="#64748b">n = 4</text>
  <text x="385" y="81" font-family="sans-serif" font-size="12" fill="#64748b">16 E₁（空，occupancy = 0）</text>
  <!-- Fermi level E_F highlight band at n=3 -->
  <line x1="115" y1="126" x2="515" y2="126" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,4"/>
  <line x1="145" y1="126" x2="365" y2="126" stroke="#0f172a" stroke-width="2.5"/>
  <text x="128" y="131" text-anchor="end" font-family="serif" font-size="14" font-weight="bold" fill="#dc2626">n = 3</text>
  <!-- Electrons on n=3 -->
  <text x="220" y="121" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#0284c7">↑</text>
  <text x="290" y="121" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#0d9488">↓</text>
  <text x="385" y="120" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#dc2626">9 E₁ = E_F (n_F = 3)</text>
  <text x="385" y="139" font-family="sans-serif" font-size="11" fill="#b91c1c">topmost filled level</text>
  <!-- n=2 -->
  <line x1="145" y1="176" x2="365" y2="176" stroke="#0f172a" stroke-width="2.5"/>
  <text x="128" y="181" text-anchor="end" font-family="serif" font-size="14" font-weight="bold" fill="#0f172a">n = 2</text>
  <text x="220" y="171" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#0284c7">↑</text>
  <text x="290" y="171" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#0d9488">↓</text>
  <text x="385" y="181" font-family="sans-serif" font-size="12" fill="#334155">4 E₁（energy degenerate）</text>
  <!-- n=1 -->
  <line x1="145" y1="224" x2="365" y2="224" stroke="#0f172a" stroke-width="2.5"/>
  <text x="128" y="229" text-anchor="end" font-family="serif" font-size="14" font-weight="bold" fill="#0f172a">n = 1</text>
  <text x="220" y="219" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#0284c7">↑</text>
  <text x="290" y="219" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#0d9488">↓</text>
  <text x="385" y="229" font-family="sans-serif" font-size="12" fill="#334155">1 E₁（energy degenerate）</text>
  <!-- Legend -->
  <text x="220" y="250" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#0284c7">m_s = +1/2</text>
  <text x="290" y="250" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#0d9488">m_s = -1/2</text>
</svg>`,
          caption: '重繪自老師 38:50–46:50 講解：每個 n 能階因自旋簡併最多容納 2 個電子，6 個電子在基態（T = 0 K）填滿 n = 1, 2, 3，故費米能 E_F = E_3 = 9 E_1。',
        },
        {
          type: 'note',
          label: '費米能定義（44:18–48:49 板書）',
          text: '**The Fermi energy $E_F$ is defined as the energy of the topmost filled level in the ground state of $N$ electrons.**\n- Ground state $\\equiv$ **the state at $T = 0\\text{ K}$**.（老師特別提醒：讀金屬領域論文幾乎都會看到 $E_F$。）',
        },
        {
          type: 'equation',
          label: '一維自由電子氣體的費米能 — Eq. (4)',
          latex: 'E_F = \\frac{\\hbar^2}{2m} \\left(\\frac{n_F \\pi}{L}\\right)^2 = \\frac{\\hbar^2}{2m} \\left(\\frac{N\\pi}{2L}\\right)^2 \\quad \\text{--- (4)}',
          note: '因每個 $n$ 能階可容納自旋上下 2 個電子，故 $n_F = \\frac{N}{2}$。板書數量級提醒：1 mole Au atoms 有 $N = 6.02 \\times 10^{23}$，代入平方後 $E_F$ 極為巨大（等效溫度達數萬 K）。',
        },
      ],
      teacherTips: [
        '記住：每個 $n$ 能階的 2 個狀態（$m_s = +\\frac{1}{2}$ 與 $-\\frac{1}{2}$）具有相同能量，稱為「energy degenerate（能量簡併）」。',
        '若題目沒寫清楚，記得「費米能」預設指 $T = 0\\text{ K}$ 基態時最高填滿能階的能量；真實材料在室溫（$T > 0$）下的行為將在 CH6-3 討論。',
      ],
      quiz: [
        {
          id: 'ch6-2-q13',
          question: '忽略軌道量子數，在一維無限深位勢井中填入 $N = 10$ 個電子，於絕對零度 $T = 0\\text{ K}$ 基態下，最高被填滿的主量子數 $n_F$ 為何？',
          options: ['$n_F = 3$', '$n_F = 5$', '$n_F = 10$', '$n_F = 20$'],
          answerIndex: 1,
          explanation: '因每個 $n$ 能階可依自旋向上（$+1/2$）與向下（$-1/2$）容納 2 個電子，故 $n_F = N/2 = 10/2 = 5$。',
        },
        {
          id: 'ch6-2-q14',
          question: '關於老師板書中的「energy degenerate（能量簡併）」，下列敘述何者正確？',
          options: [
            '代表兩個不同的量子態（如同一個 $n$ 的 $m_s = +1/2$ 與 $-1/2$）具有相同的能量',
            '代表電子的能量隨著時間慢慢衰減到零',
            '代表兩個電子可以擁有完全相同的 $n$ 與相同的 $m_s$',
            '代表該能階不允許任何電子佔據',
          ],
          answerIndex: 0,
          explanation: '「degenerate（簡併）」指的是不同的量子態擁有相同的能量；在 $L$ 固定時，能量只取決於 $n$，與自旋方向無關，故同一 $n$ 的自旋上下態簡併。',
        },
        {
          id: 'ch6-2-q15',
          question: '在 Eq. (4) $E_F = \\frac{\\hbar^2}{2m}(\\frac{N\\pi}{2L})^2$ 中，分母多出一個「2」的物理原因為何？',
          options: [
            '因為電子質量只有質子的一半',
            '因為每個主量子數 $n$ 能階可同時容納自旋向上與向下共 2 個電子（故 $n_F = N/2$）',
            '因為一維盒子有左右兩面牆壁',
            '因為這是動能公式 $\\frac{1}{2}mv^2$ 的 2',
          ],
          answerIndex: 1,
          explanation: '因每個 $n$ 可填入 $m_s = +1/2$ 與 $-1/2$ 兩個電子，總共 $N$ 個電子只需填到 $n_F = N/2$，代回 Eq. (3) 即產生分母的 $2$。',
        },
      ],
    },
  ],
};
