export default {
  id: 'ch8-2',
  code: 'CH8-2',
  chapter: 8,
  title: '運動方程式、電洞概念與有效質量推導',
  date: '2026-12-14',
  duration: '51:45',
  youtubeId: 'R-eZdx7cs48',
  youtubeUrl: 'https://www.youtube.com/watch?v=R-eZdx7cs48',
  overview:
    '本集延續第八章半導體晶體的基礎，先回應課間學生對「能隙 $E_g$ 定義」的疑問，說明為何絕緣體可忽略 $E_g$ 對波向量 $k$ 的依賴、但半導體必須將能隙視為 $E_g(k)$。接著進入「運動方程式（Equation of Motion）」，由群速度 $v_g = (1/\\hbar)\\nabla_{\\mathbf{k}}\\varepsilon(\\mathbf{k})$ 出發，結合電場對電子所做的功推導出 $\\hbar\\,d\\mathbf{k}/dt = -e\\mathbf{E} = \\mathbf{F}$，並推廣至磁場勞倫茲力 $\\hbar\\,d\\mathbf{k}/dt = -e\\,\\mathbf{v}_g \\times \\mathbf{B}$。後半堂介紹「電洞（Holes）」的動量守恆圖像與對偶關係（$k_h = -k_e$、$E_h(k_h) = -E_e(k_e)$、$m_h = -m_e$），誠實分享老師以 3d 軌域對 $m_h = -m_e$ 提出問號的實務觀點，並順帶簡介熱門前沿課題「激子（Exciton）」。最後從群速度對時間微分推導出核心公式——有效質量（Effective Mass）$1/m^* = (1/\\hbar^2)(d^2\\varepsilon/dk^2)$，說明如何透過角分辨光電子能譜（ARPES）直接量測能帶色散關係並精準決定有效質量。',
  examHighlights: [
    {
      tag: '觀念釐清',
      title: '半導體能隙是 k 的函數 E_g(k)，別死鑽課本文字漏洞',
      detail:
        '課本定義 E_g 為導帶最低點與價帶最高點之差。對於能隙極大的絕緣體，能帶起伏可忽略，定義無爭議；但對於能隙較小的半導體，能帶結構起伏非常關鍵，實際上必須視為 k-dependent 的 E_g(k)，這正是直接與間接能隙的由來。',
      timestamp: '05:08',
      seconds: 308,
    },
    {
      tag: '符號約定',
      title: '大寫 E 保留給電場，能量改寫 ε；區分色散關係 ε(k)',
      detail:
        '進入運動方程式推導後，老師明確把大寫 E 留給電場（electric field），將能量改寫為希臘字母 ε（epsilon）。ε(k) 稱為色散關係（dispersion relation），在聲子、光學與凝態物理中都極為常見。',
      timestamp: '09:28',
      seconds: 568,
    },
    {
      tag: '必熟工具',
      title: '掌握半古典運動方程式 Eq. (1)–(7)',
      detail:
        '由古典力學計算電場作功可推導出 ħ dk/dt = −eE = F（驗證晶體動量為 ħk）；關閉電場改開磁場 B 則得 ħ dk/dt = −e v_g × B。Kittel 在第八章後續進階計算會反覆用到這些工具式。',
      timestamp: '18:22',
      seconds: 1102,
    },
    {
      tag: '易錯與討論',
      title: '老師對課本 m_h = −m_e 打上黃色問號（3d 軌域直覺與曲率更正）',
      detail:
        '課本列出電洞與電子的三組負號關係（k_h = −k_e、E_h(k_h) = −E_e(k_e)、m_h = −m_v*）。老師以 3d 軌域（1 電子 vs. 9 電子＝1 電洞）質疑為何實務上電洞常較重。**重要物理更正**：有效質量嚴格由能帶曲率 $1/m^* = \\frac{1}{\\hbar^2}\\frac{d^2\\varepsilon}{dk^2}$ 決定，與「要搬動幾顆電子」無關；真實半導體中電洞較重是因為價帶頂通常比導帶底更平坦（曲率較小）。',
      timestamp: '34:15',
      seconds: 2055,
    },
    {
      tag: '研究前沿',
      title: '激子（Exciton）與二維材料 TMDCs',
      detail:
        '光激發電子跳上導帶後，與留在價帶的電洞形成相互束縛的電子–電洞對，稱為激子（exciton）。常見於過渡金屬硫族化合物（TMDCs），是近十年極為熱門的凝聚態物理研究方向。',
      timestamp: '42:07',
      seconds: 2527,
    },
    {
      tag: '核心公式',
      title: '有效質量 1/m* = (1/ħ²)(d²ε/dk²) 與 ARPES 實驗量測',
      detail:
        '有效質量由能帶色散關係 ε(k) 的二次微分（曲率）決定。老師強調 ARPES（角分辨光電子能譜）是目前最直接的能帶成像工具之一，透過 Eq. (28) 求得的有效質量比利用比熱係數 γ 間接推估更加精準（實務上亦常搭配迴旋共振與量子振盪量測）。',
      timestamp: '50:31',
      seconds: 3031,
    },
  ],
  sections: [
    {
      id: 'ch8-2-s1',
      title: '課間討論補充：能隙定義的侷限與 E_g(k) 的真實樣貌',
      timestampStart: '00:22',
      timestampEnd: '06:30',
      plainExplanation: [
        '在正式進入運動方程式之前，老師先分享了課間與同學討論的關鍵問題。歷史上，物理學家是透過**能隙大小（$E_g$）**來粗略區分三類固體材料：**金屬**在費米能階（Fermi level）附近沒有能隙；**絕緣體**的能隙極大（好幾個 $\\text{eV}$，例如課本表格中最大的鑽石約 $5\\text{ eV}$，甚至可達數十或上百 $\\text{eV}$）；**半導體**的能隙則落在約 $1\\text{ eV}$ 上下。',
        '然而，有一位同學針對課本上「能隙 $E_g$ 是**導帶最低點**與**價帶最高點**之間的能量差」這句文字提出疑問：如果能帶圖長得像真實材料一樣有許多起伏與極值，那依字面定義，豈不是要把不同位置的最高點和最低點跨區相減？',
        '老師直接畫出兩張圖對比：對於**絕緣體**來說，上下能帶之間的鴻溝極為巨大，能帶本身的起伏幅度與 $E_g$ 相比微不足道，因此隨便取最低點與最高點相減幾乎沒有誤差，也不必在意 $k$ 的位置。但對於**半導體**而言，能隙已經縮小到與能帶起伏相當的尺度，此時**能帶結構（band structure）的細節就非常關鍵**。',
        '老師的結論很務實：**在真實研究中，能隙是波向量 $k$ 的函數，記為 $E_g(k)$**——這正是為何會出現直接能隙（direct gap）與間接能隙（indirect gap）的差異。在絕緣體領域工作的人會覺得討論 $k$ 相依性是多此一舉；但在半導體領域，利用不同 $k$ 點的差異（例如間接躍遷）正是核心物理。所以不要死鑽課本文字定義的漏洞，掌握「$E_g(k)$ 隨 $k$ 變化」的物理圖像更重要。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '歷史上依能隙大小粗分三類材料',
          text: '**金屬（Metal）**：費米能階 $E_F$ 附近無能隙。\n**半導體（Semiconductor）**：$E_g \\approx 1\\text{ eV}$ 左右。\n**絕緣體（Insulator）**：$E_g$ 極大（數 $\\text{eV}$ 以上，如 Diamond $\\approx 5\\text{ eV}$，甚至數十／上百 $\\text{eV}$）。',
        },
        {
          type: 'diagram',
          label: '板書重繪：半導體 vs. 絕緣體之真實能帶起伏與能隙定義比較',
          svg: `<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:680px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-82-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="arr-82-1-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>

  <!-- Left: Semiconductor -->
  <text x="175" y="24" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="bold" fill="#0f172a">(a) 半導體：能隙小，能帶起伏很重要</text>
  <!-- Axes -->
  <line x1="40" y1="155" x2="310" y2="155" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arr-82-1)"/>
  <line x1="155" y1="215" x2="155" y2="42" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arr-82-1)"/>
  <text x="316" y="159" font-family="serif" font-style="italic" font-size="13" fill="#0f172a">k</text>
  <text x="155" y="36" text-anchor="middle" font-family="serif" font-style="italic" font-size="13" fill="#0f172a">E</text>

  <!-- Conduction bands (multi-valley) -->
  <path d="M 55 58 Q 100 112 140 60" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="M 105 68 Q 158 122 215 62" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="M 190 58 Q 245 110 295 62" fill="none" stroke="#2563eb" stroke-width="2.2"/>

  <!-- Valence bands (multi-peak) -->
  <path d="M 50 202 Q 100 120 142 200" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <path d="M 125 204 Q 178 126 226 202" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <path d="M 210 200 Q 258 118 298 198" fill="none" stroke="#dc2626" stroke-width="2.2"/>

  <!-- Highlight points -->
  <circle cx="158" cy="95" r="4" fill="#2563eb"/>
  <circle cx="178" cy="145" r="4" fill="#dc2626"/>
  <line x1="158" y1="95" x2="178" y2="145" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3"/>
  <text x="175" y="232" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#475569">需考慮 k 相依性：E_g = E_g(k)</text>

  <!-- Divider -->
  <line x1="340" y1="20" x2="340" y2="235" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>

  <!-- Right: Insulator -->
  <text x="510" y="24" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="bold" fill="#0f172a">(b) 絕緣體：能隙極大，起伏可忽略</text>
  <!-- Axes -->
  <line x1="380" y1="185" x2="645" y2="185" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arr-82-1)"/>
  <line x1="510" y1="215" x2="510" y2="42" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arr-82-1)"/>
  <text x="651" y="189" font-family="serif" font-style="italic" font-size="13" fill="#0f172a">k</text>
  <text x="510" y="36" text-anchor="middle" font-family="serif" font-style="italic" font-size="13" fill="#0f172a">E</text>

  <!-- Upper bands (flat/small ripples) -->
  <path d="M 390 56 Q 422 76 452 56 Q 485 78 518 58 Q 550 76 582 56 Q 612 75 636 58" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <path d="M 410 52 Q 440 68 470 52" fill="none" stroke="#2563eb" stroke-width="1.3" opacity="0.6"/>
  <path d="M 500 52 Q 535 72 570 52" fill="none" stroke="#2563eb" stroke-width="1.3" opacity="0.6"/>

  <!-- Lower bands (flat/small ripples) -->
  <path d="M 390 192 Q 420 172 450 192 Q 482 174 514 192 Q 548 173 580 192 Q 610 174 636 192" fill="none" stroke="#dc2626" stroke-width="2.2"/>

  <!-- Large Eg arrow -->
  <line x1="510" y1="172" x2="510" y2="75" stroke="#d97706" stroke-width="2.4" marker-start="url(#arr-82-1-amber)" marker-end="url(#arr-82-1-amber)"/>
  <text x="522" y="128" font-family="serif" font-style="italic" font-size="15" font-weight="bold" fill="#b45309">E_g（極大）</text>
  <text x="510" y="232" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#475569">k 相依性可忽略，定義無爭議</text>
</svg>`,
        },
        {
          type: 'note',
          label: '關鍵結論',
          text: '別死背或糾結課本的文字定義漏洞；做**絕緣體**研究時 $E_g$ 幾乎可視為常數，但做**半導體**研究時，$E_g = E_g(k)$ 隨波向量變化是必然且核心的物理特性。',
        },
      ],
      quiz: [
        {
          id: 'ch8-2-q1',
          question: '關於金屬、半導體與絕緣體在歷史上的能隙（E_g）分類，下列敘述何者正確？',
          options: [
            '半導體的能隙通常落在約 1 eV 上下，而絕緣體能隙可達數 eV 以上',
            '金屬在費米能階附近通常具有約 5 eV 的能隙',
            '絕緣體的能隙比半導體小，因此電子難以躍遷',
            '鑽石（Diamond）因為能隙極小，在課本表格中被歸類為金屬',
          ],
          answerIndex: 0,
          explanation:
            '金屬在費米能階附近無能隙；半導體的能隙約在 1 eV 左右；絕緣體能隙極大（數 eV 以上，如鑽石約 5 eV，甚至可達數十／百 eV）。因此只有第一個選項正確。',
        },
        {
          id: 'ch8-2-q2',
          question: '為什麼在真實研究中，我們必須將半導體的能隙視為 E_g(k)，但絕緣體通常不必如此糾結？',
          options: [
            '因為絕緣體的能帶完全沒有起伏，是一條嚴格的水平線',
            '因為半導體能隙小，能帶起伏尺度不可忽略，k 相依性決定直接或間接躍遷',
            '因為量子力學只在半導體中成立，在絕緣體中失效',
            '因為絕緣體內部沒有波向量 k 的概念',
          ],
          answerIndex: 1,
          explanation:
            '絕緣體同樣有能帶起伏與波向量 k，只是其能隙 E_g 極大，相較之下能帶起伏可以忽略；半導體能隙小，能帶起伏對 E_g 的影響非常顯著，才會衍生直接與間接能隙的差異。',
        },
        {
          id: 'ch8-2-q3',
          question: '課本定義能隙 E_g 為「導帶最低點與價帶最高點的能量差」，老師對這句話的建議態度為何？',
          options: [
            '應嚴格套用字面意義，永遠把不同區域的極值直接相減且不需考慮 k',
            '這句定義完全錯誤，考試時只要寫「無法定義」即可',
            '了解文字定義會有侷限，別死鑽字眼漏洞，建立 E_g(k) 的物理圖像更重要',
            '只有當溫度為室溫 300 K 時這句定義才成立',
          ],
          answerIndex: 2,
          explanation:
            '老師特別提醒學生不要跟課本的文字定義鑽牛角尖，因為它只是一個簡化描述；在真實的半導體物理裡，直接與間接能隙本質上就是 E_g 隨 k 變化的結果。',
        },
      ],
    },
    {
      id: 'ch8-2-s2',
      title: '運動方程式（一）：群速度與電場作用下的功',
      timestampStart: '06:30',
      timestampEnd: '19:25',
      plainExplanation: [
        '接著我們正式進入**運動方程式（Equation of Motion）**。首先定義電子在晶體中的**群速度（group velocity, $v_g$）**：把電子當作一個波包（wave packet），它的整體移動速度由角頻率對波向量的微分決定，即 $v_g = d\\omega/dk$。配合量子力學的基本關係 $\\omega = \\varepsilon/\\hbar$，我們得到 $v_g = (1/\\hbar)(d\\varepsilon/dk)$。',
        '這邊要注意一個老師特別交代的**符號約定**：因為接下來馬上要外加電場（electric field），為了避免混淆，老師把大寫 $E$ 保留給電場，改用希臘字母 **$\\varepsilon$（epsilon）**來代表能量。在三維空間裡，對 $k$ 的微分會推廣成對波向量 $\\mathbf{k}$ 的梯度運算子 $\\nabla_{\\mathbf{k}}$（倒三角符號）。而能量作為波向量的函數 $\\varepsilon(\\mathbf{k})$ 有一個超級重要的名字，叫做**色散關係（dispersion relation）**——無論是凝態物理的聲子、電子，還是光學領域，都會不斷聽到這個詞。',
        '接下來，老師用**兩種方法**來計算同一個物理量：當我們外加一個電場 $E$，在極短時間 $\\delta t$ 內對電子所做的**功 $\\delta\\varepsilon$**。',
        '**方法一（古典力學）**：功等於力乘以位移。電子帶負電（電荷 $-e$），所以受力 $F = -eE$；在時間 $\\delta t$ 內的位移是 $\\Delta x = v_g\\,\\delta t$。兩者相乘得到 Eq. (2)。',
        '**方法二（微積分與色散關係）**：如果電場讓電子的波向量改變了一點點 $\\delta k$，那能量變化就是斜率乘以水平變化量：$\\delta\\varepsilon = (d\\varepsilon/dk)\\,\\delta k$。再把 Eq. (1) 的 $d\\varepsilon/dk = \\hbar v_g$ 代進去，就得到 Eq. (3)。',
        '最後，把 Eq. (2) 和 Eq. (3) 相等（同一個功 $\\delta\\varepsilon$），兩邊消去群速度 $v_g$，移項取微分極限後，就乾淨俐落地推導出 Eq. (5)：**$\\hbar\\,dk/dt = -eE = F$**！老師笑說，這個推導你看起來也許覺得沒什麼新東西，但它其實是 Kittel 從古典力學的功出發，再次向你證明「在晶體中，**$\\hbar k$ 扮演的就是動量（crystal momentum）的角色**」，因為外力等於動量對時間的變化率 $F = dp/dt$。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: 'Eq. (1)：群速度（Group velocity）與色散關係',
          latex: 'v_g = \\frac{d\\omega}{dk}, \\quad \\text{where } \\omega = \\frac{\\varepsilon}{\\hbar} \\implies v_g = \\frac{1}{\\hbar}\\frac{d\\varepsilon}{dk} \\quad \\text{or} \\quad \\mathbf{v}_g = \\frac{1}{\\hbar}\\nabla_{\\mathbf{k}}\\varepsilon(\\mathbf{k}) \\qquad (1)',
          note: '保留大寫 $E$ 給電場，改用 $\\varepsilon$ 表示能量。$\\varepsilon(\\mathbf{k})$ 稱為色散關係（dispersion relation）；$\\nabla_{\\mathbf{k}}$ 為對 $\\mathbf{k}$ 的梯度（倒三角算子）。',
        },
        {
          type: 'derivation',
          label: '外加電場 E 在時間 δt 內對電子所做的功 δϵ',
          steps: [
            {
              desc: '方法一：由古典力學「功 = 力 × 位移」（電子電荷為 $-e$，位移 $\\Delta x = v_g\\,\\delta t$）',
              latex: '\\delta\\varepsilon = F\\,\\Delta x = -eE \\cdot v_g\\,\\delta t \\qquad (2)',
            },
            {
              desc: '方法二：由微積分連鎖律，並代入 Eq. (1) 的 $d\\varepsilon/dk = \\hbar v_g$',
              latex: '\\delta\\varepsilon = \\left(\\frac{d\\varepsilon}{dk}\\right)\\delta k \\overset{(1)}{=} \\hbar v_g\\,\\delta k \\qquad (3)',
            },
            {
              desc: '比較 Eq. (2) 與 Eq. (3)，兩邊消去 $v_g$',
              latex: '\\delta k = -\\frac{eE}{\\hbar}\\,\\delta t \\qquad (4)',
            },
            {
              desc: '將 $\\delta t$ 移到左側取極限為微分，並將 $\\hbar$ 乘到左側',
              latex: '\\hbar\\frac{dk}{dt} = -eE = F \\qquad (5)',
            },
          ],
        },
        {
          type: 'note',
          label: '物理直覺',
          text: '比較牛頓第二定律 $F = dp/dt$ 與 Eq. (5) 的 $F = d(\\hbar k)/dt$，這證明了在晶體能帶中，**$\\hbar k$ 的時間變化率恰好等於外力 $F$**（與第六章學過的晶體動量概念完全一致）。',
        },
      ],
      quiz: [
        {
          id: 'ch8-2-q4',
          question: '在本集運動方程式推導中，老師為何將能量符號改寫為 ε 而非原本常用的 E？',
          options: [
            '因為 ε 專指電洞的能量，E 專指電子的能量',
            '因為要將大寫 E 保留給電場（electric field），避免符號混淆',
            '因為只有當考慮相對論效應時才使用 ε',
            '因為 ε 代表無因次的能量比值 E_g / k_B T',
          ],
          answerIndex: 1,
          explanation:
            '老師在黑板上明確交代：「I want to reserve capital E for electric field.」因此能量改寫為 ε，避免與外加電場 E 撞名。',
        },
        {
          id: 'ch8-2-q5',
          question: '從古典作功推導出的 Eq. (5) 為 ħ(dk/dt) = −eE = F，這件事在物理上印證了哪個重要結論？',
          options: [
            '電子在晶體中的群速度永遠等於光速 c',
            '能量 ε 與波向量 k 之間一定是線性關係',
            '晶體中波向量乘上約化普朗克常數（ħk）的行為就像動量 p',
            '外加電場對電子做的功永遠等於零',
          ],
          answerIndex: 2,
          explanation:
            '對照牛頓第二定律 F = dp/dt 與 F = d(ħk)/dt，可以清楚看到 ħk 扮演了外力作用下的動量（crystal momentum）角色。',
        },
        {
          id: 'ch8-2-q6',
          question: '三維空間中的群速度寫成 v_g = (1/ħ) ∇_k ε(k)，其中的 ε(k) 被稱為什麼？',
          options: [
            '色散關係（dispersion relation）',
            '勞倫茲關係（Lorentz relation）',
            '費米分布（Fermi distribution）',
            '包立關係（Pauli relation）',
          ],
          answerIndex: 0,
          explanation:
            '能量作為波向量的函數 ε(k) 稱為色散關係（dispersion relation），在聲子、光學與凝態物理中都是描述激發態的基本工具。',
        },
      ],
    },
    {
      id: 'ch8-2-s3',
      title: '運動方程式（二）：磁場中的勞倫茲力運動',
      timestampStart: '19:25',
      timestampEnd: '23:54',
      plainExplanation: [
        '在 Eq. (5) 裡，電子受到的外力來自電場；但實驗上我們還可以施加另一種常見的外場——**磁場 $\\mathbf{B}$**。現在我們先把電場關掉（$\\mathbf{E} = 0$），單獨打開磁場 $\\mathbf{B}$。',
        '根據電磁學的勞倫茲力（Lorentz force），一個帶電 $-e$、以群速度 $\\mathbf{v}_g$ 運動的電子，受到的磁力為 $\\mathbf{F} = -e\\,\\mathbf{v}_g \\times \\mathbf{B}$。直接套進剛才推導出的運動方程式 $\\hbar\\,d\\mathbf{k}/dt = \\mathbf{F}$，我們就得到 Eq. (6)：**$\\hbar\\,d\\mathbf{k}/dt = -e\\,\\mathbf{v}_g \\times \\mathbf{B}$**。',
        '接著再把 Eq. (1) 的群速度 $\\mathbf{v}_g = (1/\\hbar)\\nabla_{\\mathbf{k}}\\varepsilon$ 代進來，並把左邊的 $\\hbar$ 除過去，就整理出 Eq. (7)：**$d\\mathbf{k}/dt = -(e/\\hbar^2)\\nabla_{\\mathbf{k}}\\varepsilon \\times \\mathbf{B}$**。',
        '這個外積（cross product）的幾何意義非常漂亮：$d\\mathbf{k}/dt$ 永遠同時垂直於磁場 $\\mathbf{B}$ 以及能量梯度 $\\nabla_{\\mathbf{k}}\\varepsilon$。垂直於梯度代表「能量不變」（因為磁場不做功），因此電子在 $\\mathbf{k}$ 空間裡會沿著**等能面與垂直 $\\mathbf{B}$ 平面交會的曲線**不停繞圈圈。',
        '老師坦言，一開始看課本時還納悶為什麼 Kittel 要在第八章重提第六章學過的這些公式，但隨即想起後面章節的一些進階計算（如迴旋共振等）會用到它們。雖然本堂課不打算展開那些繁複的後續計算，但這七條方程式 Eq. (1)–(7) 推導非常直觀，請當作基本工具收進口袋備用。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: 'Eq. (6)：關閉電場 E，打開磁場 B 時的運動方程式',
          latex: '\\hbar\\frac{d\\mathbf{k}}{dt} = -e\\,\\mathbf{v}_g \\times \\mathbf{B} \\qquad (6)',
          note: '電子在磁場中的外力為勞倫茲力 $\\mathbf{F} = -e\\,\\mathbf{v}_g \\times \\mathbf{B}$。',
        },
        {
          type: 'equation',
          label: 'Eq. (7)：將 Eq. (1) 代入 Eq. (6) 消去 v_g',
          latex: '\\frac{d\\mathbf{k}}{dt} = -\\frac{e}{\\hbar^2}\\nabla_{\\mathbf{k}}\\varepsilon \\times \\mathbf{B} \\qquad (7)',
          note: '分母出現 $\\hbar^2$ 是因為左邊移過來一個 $\\hbar$，加上 Eq. (1) 的 $\\mathbf{v}_g$ 自帶一個 $1/\\hbar$。',
        },
        {
          type: 'diagram',
          label: '幾何直覺：磁場 B 作用下電子在 k 空間沿等能線運動',
          svg: `<svg viewBox="0 0 640 215" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-82-3-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-82-3-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="arr-82-3-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>

  <!-- Constant energy contour (ellipse) -->
  <ellipse cx="220" cy="112" rx="120" ry="62" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="220" y="192" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475569">k 空間等能線（ε = const.）</text>

  <!-- B field indicator (into/out of page) -->
  <circle cx="115" cy="70" r="11" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
  <circle cx="115" cy="70" r="3" fill="#059669"/>
  <text x="134" y="74" font-family="serif" font-size="13" font-weight="bold" fill="#059669">B（垂直出紙面）</text>

  <!-- Point on contour -->
  <circle cx="305" cy="68" r="5" fill="#0f172a"/>

  <!-- Gradient vector (outward normal) -->
  <line x1="305" y1="68" x2="352" y2="30" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-82-3-b)"/>
  <text x="358" y="34" font-family="serif" font-size="12.5" font-weight="bold" fill="#2563eb">∇_k ε ∥ v_g</text>

  <!-- dk/dt vector (tangent to contour) -->
  <line x1="305" y1="68" x2="348" y2="108" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-82-3-r)"/>
  <text x="355" y="112" font-family="serif" font-size="12.5" font-weight="bold" fill="#dc2626">dk/dt（沿切線）</text>

  <!-- Right angle symbol -->
  <path d="M 315 60 L 323 68 L 315 76" fill="none" stroke="#475569" stroke-width="1.3"/>

  <!-- Right summary box -->
  <rect x="442" y="42" width="178" height="128" rx="8" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="531" y="68" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a">外積的兩個垂直關係</text>
  <text x="456" y="96" font-family="sans-serif" font-size="11.5" fill="#334155">1. dk/dt ⊥ B</text>
  <text x="468" y="114" font-family="sans-serif" font-size="10.8" fill="#64748b">→ 平行於垂直 B 的平面</text>
  <text x="456" y="138" font-family="sans-serif" font-size="11.5" fill="#334155">2. dk/dt ⊥ ∇_k ε</text>
  <text x="468" y="156" font-family="sans-serif" font-size="10.8" fill="#64748b">→ 能量不變（磁場不做功）</text>
</svg>`,
        },
      ],
      quiz: [
        {
          id: 'ch8-2-q7',
          question: '當關閉電場、僅施加磁場 B 時，將群速度 Eq. (1) 代入 Eq. (6) 得到的 dk/dt 表示式中，分母會出現哪一項？',
          options: [
            'ħ',
            'ħ²',
            'm*',
            'k_B T',
          ],
          answerIndex: 1,
          explanation:
            'Eq. (6) 左側原本有一個 ħ，移項到右側成為 1/ħ；代入 v_g = (1/ħ)∇_k ε 後又多出一個 1/ħ，因此係數為 −e/ħ²，分母為 ħ²。',
        },
        {
          id: 'ch8-2-q8',
          question: '在僅有磁場 B 作用下，電子在 k 空間的軌跡（dk/dt）具有什麼幾何特徵？',
          options: [
            '沿著 ∇_k ε 的方向加速並不斷獲得能量',
            '同時垂直於 B 與 ∇_k ε，因此沿著等能線運動',
            '平行於磁場 B 做直線等加速運動',
            '永遠停留在原點 k = 0',
          ],
          answerIndex: 1,
          explanation:
            '由外積性質 dk/dt ∝ −∇_k ε × B 可知，dk/dt 同時垂直於 B 與 ∇_k ε。垂直於能量梯度代表能量保持不變（磁場不做功）。',
        },
        {
          id: 'ch8-2-q9',
          question: 'Eq. (6) ħ(dk/dt) = −e v_g × B 中的負號來自哪裡？',
          options: [
            '電子的電荷為負（q = −e）',
            '磁場定義永遠為負',
            '群速度定義自帶負號',
            '普朗克常數的微分為負',
          ],
          answerIndex: 0,
          explanation:
            '勞倫茲力公式為 F = q(v × B)，代入電子的電荷 q = −e 即得到負號。',
        },
      ],
    },
    {
      id: 'ch8-2-s4',
      title: '電洞（Holes）的物理圖像、爭議與激子（Exciton）簡介',
      timestampStart: '23:54',
      timestampEnd: '43:14',
      plainExplanation: [
        '接著我們回到上一集談過的**電洞（holes）**。為了不和間接能隙搞混，老師這裡先畫一個乾淨的**直接能隙（direct band gap）**。在真實世界裡，光激發不只是發生在最高點與最低點正對齊的地方；只要你不考慮聲子（波向量 $k$ 不變），且提供夠大的光子能量 $\\hbar\\omega$，價帶上任意波向量 $k_e$ 處的電子都可以垂直跳到導帶同一個 $k_e$ 的位置。',
        '當這個位於 $k_e$ 軌域的電子被激發離開後，原本填滿（總波向量為 $0$）的價帶就少了一顆帶有 $k_e$ 的電子。根據**動量守恆（momentum conservation）**，價帶系統剩下的總波向量便成為 **$-k_e$**。為了簡化計算，我們換一種說法：**假想這裡產生了一個叫做「電洞（hole）」的準粒子，它的波向量就是 $k_h = -k_e$**。',
        '課本隨即列出電洞與電子的三組對偶關係：$k_h = -k_e$、$E_h(k_h) = -E_e(k_e)$，以及 **$m_h = -m_e$**。但寫到第三條時，老師特地在黑板上用黃色粉筆打了一個大大的問號 **`(?)`**！',
        '老師坦白分享自己的困惑，並舉了一個極佳的 **3d 軌域**比喻：原子中的 3d 能階有 5 個軌域（$d_{xy}, d_{yz}, d_{xz}$ 等），最多可塞入 **10 顆電子**（5 個 spin up、5 個 spin down）。\n• 情境一：只填 **1 顆電子** → 用「1 個電子」描述最簡單，外加電場或磁場時只需搬動 1 顆電子。\n• 情境二：填了 **9 顆電子**（缺 1 顆）→ 用「1 個電洞」描述最簡單。但你想想看，外加微擾時，系統實質上是在搬動 **9 顆電子**！誰比較難動？當然是 9 顆電子。所以依老師的經驗（例如用比熱係數 $\\gamma$ 量測有效質量），**電洞通常比電子還重**。老師雖然說 Kittel 比他聰明應該不會錯、先照抄保留，但這個黃色問號非常值得思考。',
        '*（助教補充：課本寫 $m_h = -m_e$ 指的是「**同一條能帶**（價帶頂）上缺失電子與電洞的質量符號相反」——由於價帶頂向下彎曲，$d^2\\varepsilon/dk^2 < 0$ 使價帶電子有效質量 $m_e^* < 0$，取負號後電洞的有效質量才會是正的 $m_h^* > 0$。而在真實半導體中我們說「電洞比電子重」，通常是在比較「價帶的電洞 $m_h^*$」與「導帶的電子 $m_e^*$」，因為多數材料的價帶比導帶更平緩、曲率更小。）*',
        '最後老師順帶補充了一個近十年超熱門的研究前沿（TMI）：當光照讓價帶電子跳到導帶並留下電洞時，這對相互束縛在一起的**電子–電洞對（electron–hole pair）**叫做**激子（Exciton）**，常見於**過渡金屬硫族化合物（TMDCs）**這類材料中，可以用光來精密調控激子的產生與行為。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '板書原文：動量守恆定義電洞',
          text: 'If an electron is missing from an orbital of $k_e$, the total wavevector of the system is $-k_e$. $\\implies$ An alternate description is **hole**.',
        },
        {
          type: 'equation',
          label: '課本給出的電洞與電子三組對偶關係',
          latex: '\\begin{aligned} k_h &= -k_e \\\\ E_h(k_h) &= -E_e(k_e) \\\\ m_h &= -m_e \\quad \\text{(?)} \\end{aligned}',
          note: '老師在第三條加上黃色問號 `(?)`，強調實務經驗中電洞常比電子重（見下方 3d 軌域類比）。',
        },
        {
          type: 'diagram',
          label: '板書重繪：直接能隙光激發、電洞 k_h = −k_e 與激子（Exciton）',
          svg: `<svg viewBox="0 0 680 235" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:680px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-82-4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="arr-82-4-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
    </marker>
  </defs>

  <!-- Left: Band diagram with exciton -->
  <line x1="45" y1="145" x2="310" y2="145" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arr-82-4)"/>
  <line x1="175" y1="212" x2="175" y2="28" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arr-82-4)"/>
  <text x="316" y="149" font-family="serif" font-style="italic" font-size="13" fill="#0f172a">k</text>
  <text x="175" y="21" text-anchor="middle" font-family="serif" font-style="italic" font-size="13" fill="#0f172a">E</text>

  <!-- Conduction & Valence bands -->
  <path d="M 70 42 Q 175 112 280 42" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <path d="M 70 206 Q 175 130 280 206" fill="none" stroke="#dc2626" stroke-width="2.4"/>

  <!-- Eg label -->
  <line x1="175" y1="138" x2="175" y2="82" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="181" y="114" font-family="serif" font-style="italic" font-size="12.5" fill="#475569">E_g</text>

  <!-- Photon absorption at k_e (left of 0) -->
  <line x1="125" y1="158" x2="125" y2="75" stroke="#ea580c" stroke-width="2" marker-end="url(#arr-82-4-o)"/>
  <text x="101" y="122" text-anchor="middle" font-family="serif" font-size="12.5" font-weight="bold" fill="#ea580c">ħω</text>

  <!-- Electron at k_e (conduction band) -->
  <circle cx="125" cy="70" r="5" fill="#2563eb"/>
  <text x="125" y="57" text-anchor="middle" font-family="serif" font-size="11.5" fill="#1e3a8a">e (k_e)</text>

  <!-- Missing electron at k_e (valence band) -->
  <circle cx="125" cy="162" r="5" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>
  <text x="125" y="180" text-anchor="middle" font-family="serif" font-size="11.5" fill="#334155">k_e</text>

  <!-- Hole at k_h = -k_e (right of 0) -->
  <circle cx="225" cy="162" r="5.2" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <text x="225" y="180" text-anchor="middle" font-family="serif" font-size="11.5" font-weight="bold" fill="#b91c1c">k_h = −k_e</text>

  <!-- Exciton oval binding e and hole -->
  <ellipse cx="175" cy="116" rx="76" ry="30" transform="rotate(42 175 116)" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="285" y="88" font-family="sans-serif" font-size="12" font-weight="bold" fill="#b45309">"Exciton"</text>
  <line x1="252" y1="88" x2="215" y2="108" stroke="#d97706" stroke-width="1.4"/>

  <!-- Divider -->
  <line x1="348" y1="20" x2="348" y2="218" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4 4"/>

  <!-- Right: 3d orbital analogy -->
  <text x="515" y="28" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">老師的 3d 軌域直覺類比（最多 10 e⁻）</text>

  <!-- Scenario 1: 1 electron -->
  <text x="372" y="64" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563eb">1 個電子（搬動 1 顆）</text>
  <g stroke="#334155" stroke-width="2">
    <line x1="375" y1="95" x2="412" y2="95"/>
    <line x1="422" y1="95" x2="459" y2="95"/>
    <line x1="469" y1="95" x2="506" y2="95"/>
    <line x1="516" y1="95" x2="553" y2="95"/>
    <line x1="563" y1="95" x2="600" y2="95"/>
  </g>
  <text x="393" y="89" text-anchor="middle" font-family="sans-serif" font-size="18" font-weight="bold" fill="#dc2626">↑</text>

  <text x="488" y="124" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#64748b">vs.</text>

  <!-- Scenario 2: 9 electrons = 1 hole -->
  <text x="372" y="148" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">9 個電子 = 1 個電洞（搬動 9 顆！）</text>
  <g stroke="#334155" stroke-width="2">
    <line x1="375" y1="180" x2="412" y2="180"/>
    <line x1="422" y1="180" x2="459" y2="180"/>
    <line x1="469" y1="180" x2="506" y2="180"/>
    <line x1="516" y1="180" x2="553" y2="180"/>
    <line x1="563" y1="180" x2="600" y2="180"/>
  </g>
  <g font-family="sans-serif" font-size="17" font-weight="bold" fill="#dc2626" text-anchor="middle">
    <text x="393" y="174">↑↓</text>
    <text x="440" y="174">↑↓</text>
    <text x="487" y="174">↑↓</text>
    <text x="534" y="174">↑↓</text>
    <text x="576" y="174">↑</text>
  </g>
  <circle cx="590" cy="168" r="5" fill="none" stroke="#64748b" stroke-width="1.3" stroke-dasharray="2 2"/>
  <text x="515" y="206" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">→ 老師實務經驗：電洞通常比電子重</text>
</svg>`,
        },
      ],
      quiz: [
        {
          id: 'ch8-2-q10',
          question: '若原本填滿（總波向量為 0）的價帶中，有一個位於波向量 k_e 的電子被激發離開，此時系統剩下的總波向量與電洞波向量 k_h 分別為何？',
          options: [
            '兩者皆為 +k_e',
            '兩者皆為 −k_e',
            '系統為 0，電洞為 +k_e',
            '系統為 −k_e，電洞為 0',
          ],
          answerIndex: 1,
          explanation:
            '原本滿帶的總波向量為 0，缺少一個波向量為 k_e 的電子後，系統剩下的總波向量成為 0 − k_e = −k_e。因此定義此電洞的波向量 k_h = −k_e。',
        },
        {
          id: 'ch8-2-q11',
          question: '老師對課本所寫的電洞質量關係 m_h = −m_e 打上黃色問號，他舉了什麼例子來說明「電洞可能比電子重」？',
          options: [
            '氫原子 1s 軌域中 1 個電子 vs. 2 個電子',
            '3d 軌域（容納 10 電子）中 1 個電子 vs. 9 個電子（1 個電洞）',
            '一維無限深位勢井中的偶數與奇數波函數',
            '鑽石與矽的晶格常數比較',
          ],
          answerIndex: 1,
          explanation:
            '老師以 3d 軌域（5 個簡併軌域、最多 10 電子）說明：1 個電子只需搬動 1 顆，但 1 個電洞背後其實是搬動 9 顆電子，因此在他的經驗中電洞通常比電子重。',
        },
        {
          id: 'ch8-2-q12',
          question: '老師最後順帶補充的「激子（Exciton）」是什麼物理物件？',
          options: [
            '兩個自由電子在導帶中的彈性碰撞',
            '電子躍遷到導帶後，與留在價帶的電洞所形成的電子–電洞束縛對',
            '純粹由兩個聲子組成的高能粒子',
            '摻雜雜質在禁帶中形成的新原子核',
          ],
          answerIndex: 1,
          explanation:
            '光激發後產生的導帶電子與價帶電洞相互束縛而成的電子–電洞對（electron–hole pair）稱為激子，常見於過渡金屬硫族化合物（TMDCs）。',
        },
      ],
    },
    {
      id: 'ch8-2-s5',
      title: '有效質量（Effective Mass）完整推導與 ARPES 實驗量測',
      timestampStart: '43:14',
      timestampEnd: '51:45',
      plainExplanation: [
        '課程的壓軸，我們來推導凝態物理裡出鏡率極高的**有效質量（effective mass, $m^*$）**。整個推導只需要短短四行，完全建立在剛才已經證明的 Eq. (1) 和 Eq. (5) 上。',
        '首先從 Eq. (1) 的群速度出發：$v_g = (1/\\hbar)(d\\varepsilon/dk)$。我們想找加速度 $a = dv_g/dt$，所以把等式兩邊同時對時間 $t$ 做一次微分。利用微積分的連鎖律（chain rule），把 $d/dt$ 寫成 $(d/dk)(dk/dt)$，我們就得到 Eq. (26)：**$dv_g/dt = (1/\\hbar)(d^2\\varepsilon/dk^2)(dk/dt)$**。',
        '接著把 Eq. (5) 的 $dk/dt = F/\\hbar$ 代入 Eq. (26)，整理一下得到 $dv_g/dt = (1/\\hbar^2)(d^2\\varepsilon/dk^2) F$。最後把外力 $F$ 獨留在一邊，就得到 Eq. (27)：**$F = \\frac{\\hbar^2}{d^2\\varepsilon/dk^2} \\cdot \\frac{dv_g}{dt}$**。',
        '拿出牛頓第二定律 $F = m^* a$ 放在下面一對照：右邊的 $dv_g/dt$ 就是加速度 $a$，那前面那整陀 $\\frac{\\hbar^2}{d^2\\varepsilon/dk^2}$ 自然就是電子在晶體中感受到的**有效質量 $m^*$**！習慣上我們寫成倒數形式，也就是大名鼎鼎的 Eq. (28)：**$1/m^* = (1/\\hbar^2)(d^2\\varepsilon/dk^2)$**。',
        '這個公式的物理圖像太直覺了：**能帶色散關係 $\\varepsilon(k)$ 的二次微分就是「曲率（curvature）」**！如果能帶彎得很尖（曲率大），$m^*$ 就很**輕**，輕輕一推就跑很快；如果能帶平平的（曲率小），$m^*$ 就很**重**，像卡車一樣推不太動；而在價帶頂部因為能帶向下彎曲（曲率為負），$d^2\\varepsilon/dk^2 < 0$，電子的有效質量會變成**負值**（這也是為什麼改用正質量的電洞來描述比較方便）。',
        '最後老師點出實驗上的關鍵武器：**怎麼量測有效質量？** 以前第六章學過可以從低溫比熱係數 $\\gamma$ 間接估算；但有了 Eq. (28)，只要能直接量出材料的能帶結構 $\\varepsilon(k)$，對它取二次微分就行了！而老師強調：**角分辨光電子能譜（ARPES, Angle-Resolved Photoemission Spectroscopy）是地球上唯一能直接量測 $\\varepsilon(k)$ 的實驗工具**，因此用 Eq. (28) 搭配 ARPES 算出來的有效質量，會比比熱量測**更為精準**。',
      ],
      boardContent: [
        {
          type: 'derivation',
          label: '有效質量（Effective Mass）完整推導',
          steps: [
            {
              desc: '由 Eq. (1) 群速度出發，兩邊對時間 $t$ 做一次微分並應用連鎖律',
              latex: 'v_g = \\frac{1}{\\hbar}\\frac{d\\varepsilon}{dk} \\implies \\frac{dv_g}{dt} = \\frac{1}{\\hbar}\\frac{d^2\\varepsilon}{dk\\,dt} = \\frac{1}{\\hbar}\\left(\\frac{d^2\\varepsilon}{dk^2}\\cdot\\frac{dk}{dt}\\right) \\qquad (26)',
            },
            {
              desc: '由 Eq. (5) 得知 $dk/dt = F/\\hbar$，代入 Eq. (26)',
              latex: '\\frac{dv_g}{dt} = \\frac{1}{\\hbar^2}\\frac{d^2\\varepsilon}{dk^2}\\cdot F',
            },
            {
              desc: '移項將外力 $F$ 獨留左側，對照牛頓第二定律 $F = m^* a$',
              latex: 'F = \\underbrace{\\frac{\\hbar^2}{d^2\\varepsilon/dk^2}}_{m^*}\\cdot\\underbrace{\\frac{dv_g}{dt}}_{a} \\qquad (27)',
            },
            {
              desc: '定義有效質量 $m^*$（倒數形式，與能帶曲率成正比）',
              latex: '\\frac{1}{m^*} = \\frac{1}{\\hbar^2}\\frac{d^2\\varepsilon}{dk^2} \\qquad (28)',
            },
          ],
        },
        {
          type: 'diagram',
          label: '物理直覺：能帶色散關係 ε(k) 的曲率決定有效質量 m*',
          svg: `<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:680px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-82-5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>

  <!-- Panel 1: Sharp curvature -> Light m* -->
  <text x="115" y="24" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a">尖銳拋物線（曲率大）</text>
  <line x1="30" y1="150" x2="200" y2="150" stroke="#1e293b" stroke-width="1.4" marker-end="url(#arr-82-5)"/>
  <line x1="115" y1="168" x2="115" y2="38" stroke="#1e293b" stroke-width="1.4" marker-end="url(#arr-82-5)"/>
  <path d="M 70 48 Q 115 215 160 48" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <text x="115" y="188" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#2563eb">d²ε/dk² 大 → m* 輕</text>

  <!-- Panel 2: Flat band -> Heavy m* -->
  <text x="340" y="24" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a">平緩能帶（曲率小）</text>
  <line x1="255" y1="150" x2="425" y2="150" stroke="#1e293b" stroke-width="1.4" marker-end="url(#arr-82-5)"/>
  <line x1="340" y1="168" x2="340" y2="38" stroke="#1e293b" stroke-width="1.4" marker-end="url(#arr-82-5)"/>
  <path d="M 270 108 Q 340 148 410 108" fill="none" stroke="#059669" stroke-width="2.6"/>
  <text x="340" y="188" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#059669">d²ε/dk² 小 → m* 重</text>

  <!-- Panel 3: Valence band top -> Negative curvature -->
  <text x="565" y="24" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a">價帶頂部（向下彎曲）</text>
  <line x1="480" y1="150" x2="650" y2="150" stroke="#1e293b" stroke-width="1.4" marker-end="url(#arr-82-5)"/>
  <line x1="565" y1="168" x2="565" y2="38" stroke="#1e293b" stroke-width="1.4" marker-end="url(#arr-82-5)"/>
  <path d="M 505 142 Q 565 18 625 142" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <text x="565" y="188" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626">d²ε/dk² &lt; 0 → m_e* &lt; 0</text>
  <text x="565" y="205" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">（改用 m_h* &gt; 0 電洞描述）</text>
</svg>`,
        },
        {
          type: 'note',
          label: '實驗量測：ARPES vs. 比熱係數 γ',
          text: '**角分辨光電子能譜（ARPES, Angle-Resolved Photoemission Spectroscopy）**是目前最直接能觀測材料佔據態色散關係 $\\varepsilon(k)$ 的實驗工具之一。對 ARPES 測得的能帶取二次微分代入 Eq. (28)，所得有效質量比透過電子比熱係數 $\\gamma$ 量測**更為精準**（實驗上亦常與迴旋共振、量子振盪等方法互補）。',
        },
      ],
      quiz: [
        {
          id: 'ch8-2-q13',
          question: '根據 Eq. (28) 1/m* = (1/ħ²)(d²ε/dk²)，在導帶底部的兩條能帶中，哪一條的電子有效質量 m* 較小（較輕）？',
          options: [
            '較平緩、寬闊（曲率小）的能帶',
            '較尖銳、陡峭（曲率大）的能帶',
            '完全水平的能帶',
            '兩者有效質量一定相同',
          ],
          answerIndex: 1,
          explanation:
            '1/m* 正比於能帶曲率 d²ε/dk²，因此曲率越大（能帶越尖銳），1/m* 越大，代表有效質量 m* 越小（較輕）。',
        },
        {
          id: 'ch8-2-q14',
          question: '哪一種實驗技術能最直接量測材料佔據態的能帶色散關係 ε(k)，並搭配 Eq. (28) 估算有效質量？',
          options: [
            '比熱量測（specific heat measurement）',
            '角分辨光電子能譜（ARPES）',
            '霍爾效應電阻量測',
            'X 光粉末繞射（XRD）',
          ],
          answerIndex: 1,
          explanation:
            'ARPES（Angle-Resolved Photoemission Spectroscopy）能直接測出能量對波向量的函數 ε(k)，再取二次微分求得有效質量，比間接透過比熱係數 γ 估算更精準。',
        },
        {
          id: 'ch8-2-q15',
          question: '在自由電子氣模型 ε(k) = ħ²k²/(2m) 中，代入 Eq. (28) 會得到什麼結果？',
          options: [
            'm* = 0',
            'm* = m/2',
            'm* = m',
            'm* = 2m',
          ],
          answerIndex: 2,
          explanation:
            '自由電子 ε(k) = ħ²k²/(2m) 對 k 做一次微分得 ħ²k/m，再做二次微分得 ħ²/m。代入 1/m* = (1/ħ²)(ħ²/m) = 1/m，故 m* = m，完全還原為自由電子質量。',
        },
      ],
    },
  ],
};
