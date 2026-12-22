export default {
  id: 'ch6-4',
  code: 'CH6-4',
  chapter: 6,
  title: '三維費米球、狀態密度 D(E) 與電子熱容量導論',
  date: '2026-11-19',
  duration: '50:47',
  youtubeId: 'tmQd8r2ilMk',
  youtubeUrl: 'https://www.youtube.com/watch?v=tmQd8r2ilMk',
  overview:
    '本集首先更正上週筆記的關鍵錯誤（刪除 T > 0 時 μ > E_F 的不合法比較），強調費米能 E_F 僅在 T = 0 有定義。接著把自由電子氣體推廣至三維 k 空間，從週期邊界條件的最小體積元素 (2π/L)³ 與電子自旋雙重佔據出發，依序推導軌域數 N、費米波向量 k_F、費米能 E_F、費米速度 v_F（並勘誤板書將 v_F 次方誤寫為 2/3 之筆誤）。後半段定義電子狀態密度 D(E) = dN/dE ∝ E^(1/2)，結合費米–狄拉克分布 f(E,T) 說明高溫下 E_F 附近的平滑修正，最後進入本章核心「自由電子氣體熱容量 C_el = dU/dT」，建立從 T = 0 到 T 的總能量增量積分式 Eq. (24)。',
  examHighlights: [
    {
      tag: '重要更正',
      title: '刪除「T > 0 時 μ > E_F」：費米能 E_F 僅在 T = 0 有定義',
      detail: '老師開場特地更正上週筆記：在 T = 0（基態）時化學位勢 μ = E_F；但當 T > 0 時，E_F 沒有定義，因此寫出 μ > E_F 的比較並不成立，務必從筆記中刪除。',
      timestamp: '00:41',
      seconds: 41,
    },
    {
      tag: '必考推導',
      title: '3D 費米球軌域數別漏掉自旋雙重佔據因子 2',
      detail: 'k 空間體積元素 (2π/L)³ 只對應 1 個波向量 k，但每個空間軌域可容納 spin-up 與 spin-down 兩個電子（double occupancy），因此算軌域總數 N 時一定要乘上 2，得到 N = (V / 3π²) k_F³。',
      timestamp: '13:04',
      seconds: 784,
    },
    {
      tag: '板書勘誤',
      title: 'Eq. (18) 費米速度 v_F 的次方應為 1/3 而非 2/3',
      detail: '老師在 20:35 板書將 v_F = (ħ/m)(3π²N/V)^(1/3) 誤抄成 2/3 次方（可能受上方 Eq. (17) 影響）。因 v_F = ħk_F/m 且 k_F = (3π²N/V)^(1/3)，正確次方必為 1/3。',
      timestamp: '20:35',
      seconds: 1235,
    },
    {
      tag: '核心觀念',
      title: '金屬中只有費米面（k ≈ k_F）附近的電子主導物理行為',
      detail: '雖然金屬中有龐大的自由電子，但費米球內部的電子幾乎是「安靜的（quiet）」，不參與導電與多數交互作用；唯有最外層費米面上的電子擁有最高動量與費米速度 v_F。',
      timestamp: '21:57',
      seconds: 1317,
    },
    {
      tag: '易錯提醒',
      title: '別把電子 D(E) 與聲子 D(ω) 搞混，且 D(E) = 3N/(2E) 不是常數',
      detail: '聲子狀態密度是每單位頻率的振動模式數，電子 D(E) 則是每單位能量的軌域數。另外 Eq. (21) 寫成 D(E) = 3N/(2E) 時，分子的 N 本身是 E 的函數（N ∝ E^(3/2)），因此整體仍是 D(E) ∝ E^(1/2)。',
      timestamp: '25:58',
      seconds: 1558,
    },
    {
      tag: '本章核心',
      title: '第六章終極目標：自由電子氣體熱容量 C_el = dU/dT',
      detail: '透過計算 ΔU = U(T) − U(0) 的積分式 Eq. (24)，結合 D(E) 與費米–狄拉克分布 f(E,T) 求總內能，再對溫度微分。注意 T = 0 時在 0 ≤ E ≤ E_F 內 f(E,0) = 1，故第二項只需積到 E_F。',
      timestamp: '38:46',
      seconds: 2326,
    },
  ],
  sections: [
    {
      id: 'ch6-4-s1',
      title: '更正上週筆記與三維費米球（Fermi Sphere）',
      timestampStart: '00:41',
      timestampEnd: '07:42',
      plainExplanation: [
        '上課一開始，老師特別更正上週畫費米–狄拉克分布時留下的錯誤敘述：當時寫了兩行，第一行「在 $T=0$（絕對零度）時，化學位勢 $\\mu = E_F$」是對的；但第二行寫成「當 $T>0$ 時，$\\mu > E_F$」則是**錯的**，請同學務必把第二行劃掉。',
        '為什麼這個比較本身不合理？最直接的原因是：**費米能 $E_F$（Fermi energy）只在絕對零度 $T=0$（基態 ground state）下有定義**。只要溫度 $T > 0$，就不存在 $E_F$ 這個定義，因此拿 $\\mu$ 去和 $E_F$ 比大小根本沒有意義。',
        '更正完後，我們回到三維（3D）自由電子氣體。現在電子波向量有三個分量 $k_x, k_y, k_z$，可以畫成一個三維座標系。假設系統裡總共有 $N$ 個自由電子，在絕對零度（基態）時，電子會從原點 $(k_x, k_y, k_z)=(0,0,0)$ 開始，由能量低到高依序填滿所有允許的軌域。',
        '因為能量只和波向量長度平方 $k^2 = k_x^2 + k_y^2 + k_z^2$ 有關（等向性），所以被填滿的區域在 $k$ 空間中會形成一顆實心的球體，稱為**費米球（Fermi sphere）**。最外層球面稱為**費米面（Fermi surface）**，它的半徑就是**費米波向量 $k_F$（Fermi wave vector）**。把 $k_F$ 代入自由電子色散關係，就能算出對應的費米能 $E_F$（課本 Eq. 14）。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '板書更正事項（00:41–02:49）',
          text: '- 正確：At $T = 0$, $\\mu = E_F$\n- ~~錯誤刪除：At $T > 0$, $\\mu > E_F$~~（因為 $E_F$ 僅在 $T = 0$ 有定義，兩者無法在 $T > 0$ 比較）',
        },
        {
          type: 'diagram',
          label: '三維 k 空間中的費米球（Fermi Sphere, T = 0）',
          svg: `<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:560px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-s1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="arr-kf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <!-- Title -->
  <text x="280" y="26" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#0f172a">3D k 空間費米球（In the ground state of N free electrons）</text>
  <!-- Sphere fill -->
  <circle cx="240" cy="155" r="88" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="2.2"/>
  <!-- Equator ellipse for 3D feel -->
  <ellipse cx="240" cy="155" rx="88" ry="26" fill="none" stroke="#60a5fa" stroke-width="1.4" stroke-dasharray="5,4"/>
  <!-- Axes -->
  <line x1="240" y1="155" x2="240" y2="42" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-s1)"/>
  <line x1="240" y1="155" x2="380" y2="155" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-s1)"/>
  <line x1="240" y1="155" x2="148" y2="232" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-s1)"/>
  <!-- Axis labels -->
  <text x="248" y="48" font-family="serif" font-size="16" font-style="italic" font-weight="bold" fill="#0f172a">k_z</text>
  <text x="386" y="160" font-family="serif" font-size="16" font-style="italic" font-weight="bold" fill="#0f172a">k_y</text>
  <text x="128" y="246" font-family="serif" font-size="16" font-style="italic" font-weight="bold" fill="#0f172a">k_x</text>
  <!-- k_F vector -->
  <line x1="240" y1="155" x2="300" y2="91" stroke="#d97706" stroke-width="2.6" marker-end="url(#arr-kf)"/>
  <text x="282" y="132" font-family="serif" font-size="16" font-style="italic" font-weight="bold" fill="#b45309">k_F</text>
  <!-- Annotations -->
  <text x="360" y="92" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e40af">球面：Fermi surface</text>
  <text x="360" y="109" font-family="sans-serif" font-size="11" fill="#334155">（k = k_F，最高佔據軌域）</text>
  <text x="360" y="206" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a">球內：所有已填滿軌域</text>
  <text x="360" y="223" font-family="sans-serif" font-size="11" fill="#334155">（由原點向外填滿，T = 0）</text>
</svg>`,
          caption: '重繪自老師 06:35 板書：N 個自由電子在基態（T = 0）時由原點向外填滿半徑為 k_F 的費米球。',
        },
        {
          type: 'equation',
          label: '費米能與費米波向量關係 — Eq. (14)',
          latex: 'E_F = \\frac{\\hbar^2}{2m} k_F^2 \\qquad \\text{(14)}',
          note: '再次強調：E_F 只在基態（T = 0）有意義。可以將 Eq. (14) 與先前學過的 Eq. (12) 比較，形式完全類似，只是把一般 k 換成最外層的 k_F。',
        },
      ],
      teacherTips: [
        '如果有同學想深入討論 $T > 0$ 時化學位勢 $\\mu(T)$ 的細節變化（嚴格來說隨溫度升高通常會略微下降），老師歡迎課後找他討論；現階段最重要的是記住「$E_F$ 只定義在 $T=0$」。',
      ],
      quiz: [
        {
          id: 'ch6-4-q1',
          question: '老師在開場更正上週筆記，為何「在 T > 0 時，μ > E_F」這個敘述是錯誤的？',
          options: [
            '因為費米能 E_F 僅定義於 T = 0（基態），T > 0 時並無 E_F 的定義，比較本身不具意義',
            '因為在 T > 0 時，化學位勢 μ 一定等於 0',
            '因為費米能 E_F 在任何溫度下都等於 μ，不會有大於或小於的情況',
            '因為只有絕緣體才存在費米能 E_F，金屬沒有',
          ],
          answerIndex: 0,
          explanation: '老師明確說明（02:02–02:31），費米能 E_F 只在絕對零度 T = 0（基態）時有定義（即最高被佔據的能階），T > 0 時沒有 E_F 的定義，因此 μ > E_F 的比較不成立。',
        },
        {
          id: 'ch6-4-q2',
          question: '在三維自由電子氣體的基態（T = 0）中，所有被 N 個自由電子佔據的軌域在 k 空間中會形成什麼形狀？',
          options: [
            '半徑為 k_F 的實心球體（Fermi sphere）',
            '邊長為 2π/L 的單一空心立方體',
            '沿著 k_z 軸延伸的無限長圓柱',
            '只分布在 k_x = k_y = k_z 直線上的離散點',
          ],
          answerIndex: 0,
          explanation: '因為自由電子能量 E = ħ²(k_x²+k_y²+k_z²)/(2m) 具有球對稱性，基態時電子從原點由低能量往高能量填滿，形成半徑為 k_F 的費米球。',
        },
        {
          id: 'ch6-4-q3',
          question: '根據課本 Eq. (14)，費米能 E_F 與費米波向量 k_F 的關係為何？',
          options: [
            'E_F = (ħ² / 2m) k_F²',
            'E_F = (ħ / m) k_F',
            'E_F = (ħ² / 2m) k_F³',
            'E_F = (3π² / V) k_F²',
          ],
          answerIndex: 0,
          explanation: '將最外層軌域的波向量 k_F 代入自由電子動能公式 E = p²/(2m) = ħ²k²/(2m)，即可得 E_F = (ħ²/2m)k_F²。',
        },
      ],
    },
    {
      id: 'ch6-4-s2',
      title: '從週期邊界條件計算軌域總數 N 與 k_F',
      timestampStart: '07:42',
      timestampEnd: '17:47',
      plainExplanation: [
        '接下來我們想知道：這顆半徑為 $k_F$ 的費米球裡面，到底塞了多少個電子軌域？先回顧先前學過的行進平面波週期邊界條件（Eq. 10）：在邊長為 $L$ 的立方體中，$k_x, k_y, k_z$ 只能取 $2\\pi/L$ 的整數倍。',
        '這代表在 $k$ 空間裡，每個方向相鄰的允許波向量間隔都是 $2\\pi/L$。因此，**每一個最小小立方體體積元素 $(2\\pi/L)^3$，剛好只對應到 1 個允許的波向量 $\\mathbf{k}$**。',
        '知道了「一個格子裝 1 個波向量」，算整顆費米球裡有幾個波向量就只是純幾何除法：把費米球總體積 $\\frac{4}{3}\\pi k_F^3$ 除以小格子體積 $(2\\pi/L)^3$。',
        '不過千萬別忘了關鍵的物理規則！每個波向量 $\\mathbf{k}$ 對應的空間軌域，根據包立不相容原理，可以同時塞進「自旋向上（spin up）」和「自旋向下（spin down）」**2 個電子**（雙重佔據 double occupancy）。所以一定要再乘以 $2$，得到總電子數（軌域數）$N$（Eq. 15），再反解即可得到費米波向量 $k_F$（Eq. 16）。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '行進平面波的允許波向量 — Eq. (10)',
          latex: 'k_{x,y,z} = 0, \\; \\pm \\frac{2\\pi}{L}, \\; \\pm \\frac{4\\pi}{L}, \\; \\dots \\qquad \\text{(10)}',
          note: '每個方向只能以 2π/L 為最小步長變化，因此 k 空間中體積元素 (2π/L)³ 內恰好有 1 個波向量。',
        },
        {
          type: 'diagram',
          label: 'k 空間體積元素 (2π/L)³ 與費米球幾何計數',
          svg: `<svg viewBox="0 0 600 220" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:600px;display:block;margin:0 auto;">
  <!-- Left: small cube -->
  <g transform="translate(80,55)">
    <polygon points="0,30 50,30 50,80 0,80" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <polygon points="0,30 22,10 72,10 50,30" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
    <polygon points="50,30 72,10 72,60 50,80" fill="#fcd34d" stroke="#d97706" stroke-width="2"/>
    <circle cx="36" cy="45" r="4" fill="#dc2626"/>
    <text x="25" y="102" text-anchor="middle" font-family="serif" font-size="13" fill="#0f172a">2π/L</text>
    <text x="36" y="-6" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#b45309">體積元素 (2π/L)³</text>
    <text x="36" y="128" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#334155">含 1 個波向量 k</text>
    <text x="36" y="145" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626">→ 可放 2 個電子 (↑ ↓)</text>
  </g>
  <!-- Arrow -->
  <line x1="195" y1="108" x2="275" y2="108" stroke="#475569" stroke-width="2"/>
  <polygon points="275,103 287,108 275,113" fill="#475569"/>
  <text x="240" y="96" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">塞滿費米球</text>
  <text x="240" y="126" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">乘以 2 (spin)</text>
  <!-- Right: sphere -->
  <g transform="translate(380,108)">
    <circle cx="0" cy="0" r="66" fill="#dbeafe" fill-opacity="0.65" stroke="#2563eb" stroke-width="2.2"/>
    <ellipse cx="0" cy="0" rx="66" ry="20" fill="none" stroke="#60a5fa" stroke-width="1.2" stroke-dasharray="4,3"/>
    <line x1="0" y1="0" x2="46" y2="-46" stroke="#d97706" stroke-width="2"/>
    <text x="16" y="-28" font-family="serif" font-size="14" font-style="italic" font-weight="bold" fill="#b45309">k_F</text>
    <text x="0" y="88" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a">總體積 (4/3)π k_F³</text>
  </g>
  <!-- Formula box -->
  <rect x="468" y="64" width="118" height="86" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="527" y="88" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0f172a">軌域總數 N</text>
  <text x="527" y="112" text-anchor="middle" font-family="serif" font-size="13" fill="#0f172a">2 × 球體體積</text>
  <line x1="484" y1="119" x2="570" y2="119" stroke="#334155" stroke-width="1.2"/>
  <text x="527" y="136" text-anchor="middle" font-family="serif" font-size="13" fill="#0f172a">最小體積元素</text>
</svg>`,
          caption: '每個 (2π/L)³ 小立方體含 1 個波向量，乘上自旋雙重佔據因子 2，即得費米球內的總電子數 N。',
        },
        {
          type: 'derivation',
          label: '推導軌域總數 N — Eq. (15)',
          steps: [
            '2 \\cdot \\frac{\\frac{4}{3}\\pi k_F^3}{\\left(\\frac{2\\pi}{L}\\right)^3} = 2 \\cdot \\frac{4}{3}\\pi k_F^3 \\cdot \\frac{L^3}{8\\pi^3}',
            '= \\frac{8}{24\\pi^2} L^3 k_F^3 = \\frac{V}{3\\pi^2} k_F^3 = N \\qquad \\text{(15)}',
          ],
          note: '這裡定義晶體體積 V = L³。最前面的黃色因子「2」代表 double occupancy（每個波向量可放 spin up 與 spin down 兩個電子）。',
        },
        {
          type: 'equation',
          label: '費米波向量與電子濃度關係 — Eq. (16)',
          latex: 'k_F = \\left(\\frac{3\\pi^2 N}{V}\\right)^{1/3} \\qquad \\text{(16)}',
          note: '物理直覺：忽略常數 3π²，N/V 是電子濃度（electron concentration）。在同樣體積裡放越多電子（例如從 100 顆增加到 10,000 顆），費米球必須膨脹，所以 k_F 越大。',
        },
      ],
      teacherTips: [
        '算完公式一定要做物理直覺檢查：$N/V$ 變大（塞更多電子）$\\Rightarrow k_F$ 變大，這和你在絕對零度一層一層往上填軌域的直覺完全吻合。',
      ],
      quiz: [
        {
          id: 'ch6-4-q4',
          question: '計算 3D 費米球內的電子總數 N 時，為什麼必須在「球體體積 ÷ (2π/L)³」前面乘上因子 2？',
          options: [
            '因為每個空間軌域（波向量）可容納自旋向上與自旋向下各 1 個電子（double occupancy）',
            '因為只計算了正的 k_x, k_y, k_z 區域',
            '因為週期邊界條件讓波向量間距變成 π/L',
            '因為自由電子同時帶有傳導帶與價帶兩種質量',
          ],
          answerIndex: 0,
          explanation: '在 k 空間中，(2π/L)³ 對應 1 個波向量（1 個空間軌域），而包立不相容原理允許同一軌域放入 spin-up 與 spin-down 兩個電子，故需乘以 2。',
        },
        {
          id: 'ch6-4-q5',
          question: '在三維自由電子氣體中，如果電子濃度 N/V 變為原來的 8 倍，則費米波向量 k_F 會變為原來的幾倍？',
          options: [
            '2 倍',
            '4 倍',
            '8 倍',
            '1/2 倍',
          ],
          answerIndex: 0,
          explanation: '由 Eq. (16) 可知 k_F ∝ (N/V)^(1/3)，當 N/V 變為 8 倍時，8^(1/3) = 2 倍。',
        },
        {
          id: 'ch6-4-q6',
          question: 'Eq. (15) 中的符號 V 代表什麼物理量？',
          options: [
            '實空間的晶體體積 V = L³',
            '費米球的體積 (4/3)πk_F³',
            '電子在費米面上的速度',
            '金屬兩端的偏壓電位',
          ],
          answerIndex: 0,
          explanation: '在老師板書（15:35）中特別用橘色圈出 V 並拉箭頭標註為 L³，即邊長為 L 的立方晶體實空間體積。',
        },
      ],
    },
    {
      id: 'ch6-4-s3',
      title: '費米能 E_F、費米速度 v_F 與反解 N(E_F)',
      timestampStart: '17:47',
      timestampEnd: '24:47',
      plainExplanation: [
        '有了 Eq. (14) 和 Eq. (16)，我們就可以直接用「電子濃度 $N/V$」來表達費米能 $E_F$，這就是課本的 Eq. (17)。',
        '接著來算**費米面上的電子速度（electron velocity at the Fermi surface）$v_F$**。因為每個電子質量相同，速度 $v = p/m = \\hbar k/m$ 正比於波向量 $k$，所以**位在最外層費米面上的電子擁有最高的動量與最高的速度 $v_F$**。',
        '老師在這裡特別強調一個這學期一定要帶走的物理觀念：一塊金屬裡雖然有海量自由電子，但**躲在費米球內部深處的電子幾乎都是「安靜的（quiet）」**，它們不參與導電或大多數交互作用；真正決定金屬導電與熱電行為的，只有費米面附近（速度最高、$k \\approx k_F$）的那群電子。',
        '最後，為了等一下推導狀態密度 $D(E)$ 做準備，我們把 Eq. (17) 反過來整理，把總電子數 $N$ 單獨留在等號左邊、其餘項移到右邊，得到 Eq. (19)。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '費米能以電子濃度表示 — Eq. (17)',
          latex: 'E_F = \\frac{\\hbar^2}{2m} \\left(\\frac{3\\pi^2 N}{V}\\right)^{2/3} \\qquad \\text{(17)}',
          note: '將 Eq. (16) 的 k_F 代入 Eq. (14) 的 k_F² 即得，次方由 1/3 變成 2/3。',
        },
        {
          type: 'equation',
          label: '費米面電子速度（含板書勘誤） — Eq. (18)',
          latex: 'v_F = \\frac{\\hbar k_F}{m} = \\frac{\\hbar}{m} \\left(\\frac{3\\pi^2 N}{V}\\right)^{1/3} \\qquad \\text{(18)}',
          note: '【板書勘誤】老師於 20:35–24:05 板書中不小心將右側括號次方抄成 2/3，但由 Eq. (16) 知 k_F ∝ (N/V)^(1/3)，故正確次方必為 1/3！',
        },
        {
          type: 'derivation',
          label: '從 Eq. (17) 反解軌域總數 N — Eq. (19)',
          steps: [
            '\\left(\\frac{3\\pi^2 N}{V}\\right)^{2/3} = \\frac{2m E_F}{\\hbar^2}',
            '\\frac{3\\pi^2 N}{V} = \\left(\\frac{2m E_F}{\\hbar^2}\\right)^{3/2}',
            'N = \\frac{V}{3\\pi^2} \\left(\\frac{2m E_F}{\\hbar^2}\\right)^{3/2} \\qquad \\text{(19)}',
          ],
          note: '這組 Eq. (14)–(19) 就是後續計算狀態密度與熱容量所需的全部「食材（ingredients）」。',
        },
      ],
      teacherTips: [
        '「Only electrons on the Fermi surface really get involved with the interactions; all the others inside the sphere are quiet.」這句話是固態物理理解金屬性質的靈魂，一定要記牢。',
        '記得檢查你的課堂筆記，把 Eq. (18) 費米速度 $v_F$ 的次方改回正確的 $1/3$！',
      ],
      quiz: [
        {
          id: 'ch6-4-q7',
          question: '比較 Eq. (17) 與 Eq. (18)，費米能 E_F 與費米速度 v_F 分別正比於電子濃度 (N/V) 的幾次方？',
          options: [
            'E_F ∝ (N/V)^(2/3)，v_F ∝ (N/V)^(1/3)',
            'E_F ∝ (N/V)^(2/3)，v_F ∝ (N/V)^(2/3)',
            'E_F ∝ (N/V)^(1/3)，v_F ∝ (N/V)^(2/3)',
            'E_F ∝ (N/V)，v_F ∝ (N/V)^(1/2)',
          ],
          answerIndex: 0,
          explanation: '因 k_F ∝ (N/V)^(1/3)，故 v_F = ħk_F/m ∝ (N/V)^(1/3)（老師板書誤抄為 2/3，務必更正），而 E_F = ħ²k_F²/(2m) ∝ (N/V)^(2/3)。',
        },
        {
          id: 'ch6-4-q8',
          question: '老師強調在金屬中，真正參與導電與多數物理現象的是哪些電子？',
          options: [
            '位在費米面（k ≈ k_F）附近、速度最高的電子',
            '位在費米球中心（k ≈ 0）、能量最低的電子',
            '費米球內部所有電子都同等地參與導電',
            '只有自旋向下的電子才能參與導電',
          ],
          answerIndex: 0,
          explanation: '老師說明（21:57–23:08），費米球內部的電子幾乎是「安靜的（quiet）」，只有最外層費米面上的電子擁有最大動量與費米速度 v_F，主導導電與大多數物理行為。',
        },
        {
          id: 'ch6-4-q9',
          question: '由 Eq. (19) 可知，總電子數 N 與費米能 E_F 的次方關係為何？',
          options: [
            'N ∝ E_F^(3/2)',
            'N ∝ E_F^(1/2)',
            'N ∝ E_F^(2/3)',
            'N ∝ E_F²',
          ],
          answerIndex: 0,
          explanation: 'Eq. (19) 為 N = (V/3π²)(2mE_F/ħ²)^(3/2)，因此 N ∝ E_F^(3/2)。對它微分一次後，狀態密度 D(E) 就會是 E^(1/2)。',
        },
      ],
    },
    {
      id: 'ch6-4-s4',
      title: '電子狀態密度 D(E) 與費米–狄拉克分布',
      timestampStart: '24:47',
      timestampEnd: '38:01',
      plainExplanation: [
        '我們在學聲子（phonon）時見過「狀態密度（density of states）」，當時它描述的是每單位頻率有多少種振動模式。在電子系統裡，我們把變數換成能量，定義電子狀態密度 $D(E)$ 為：**單位能量內可容納的軌域數目（number of orbitals per unit energy）**。請務必區分這兩者，不要搞混。',
        '因為電子能量 $E \\propto k^2$，而允許的 $k$ 值是離散的，所以電子能量是**量子化（quantized）**的。當我們從最低能量開始把電子一個一個填進去，不同能階能塞的軌域數並不一樣。數學上，$D(E)$ 就是總軌域數 $N$ 對能量 $E$ 的一次導數 $dN/dE$。',
        '只要把 Eq. (19) 裡的 $E_F$ 換成一般能量變數 $E$，再對 $E$ 微分，就能推導出 Eq. (20)：$D(E) \\propto E^{1/2}$。若再拿 Eq. (20) 跟 Eq. (19) 比較，還可以把前面那一大串常數消掉，改寫成簡潔的 Eq. (21)：$D(E) = 3N/(2E)$。不過要小心：**這裡的 $N$ 是 $E$ 的函數，所以 Eq. (21) 不是常數！**',
        '把 $D(E)$ 對 $E$ 作圖：在 $E=0$ 時 $D(0)=0$，隨著能量增加以 $\\sqrt{E}$ 的形狀上升，代表**能量越高，單位能量裡的電子數越多（並非均勻分布）**。在 $T=0$ 時，從 $0$ 到 $E_F$ 之間的軌域全被填滿；當溫度 $T > 0$ 時，必須乘上費米–狄拉克分布函數 $f(E,T)$，在遠低於 $E_F$ 處 $f=1$ 維持原曲線，但在 $E_F$ 附近會隨著 $f(E,T)$ 快速平滑下降。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '狀態密度定義（與聲子對照）',
          text: '- **聲子狀態密度**：每單位頻率（$\\omega$）的振動模式數\n- **電子狀態密度 $D(E)$**：每單位能量（$E$）的軌域數（`# of orbitals per unit energy`）',
        },
        {
          type: 'derivation',
          label: '推導三維自由電子狀態密度 — Eq. (20) 與 Eq. (21)',
          steps: [
            'N(E) = \\frac{V}{3\\pi^2} \\left(\\frac{2m}{\\hbar^2}\\right)^{3/2} E^{3/2}',
            'D(E) \\equiv \\frac{dN}{dE} = \\frac{V}{3\\pi^2} \\left(\\frac{2m}{\\hbar^2}\\right)^{3/2} \\cdot \\frac{3}{2} E^{1/2} = \\frac{V}{2\\pi^2} \\left(\\frac{2m}{\\hbar^2}\\right)^{3/2} E^{1/2} \\qquad \\text{(20)}',
            '\\text{比較 Eq. (19) 與 Eq. (20)：}\\quad D(E) = \\frac{3}{2} \\cdot \\frac{N(E)}{E} = \\frac{3N}{2E} \\qquad \\text{(21)}',
          ],
          note: '老師提醒：Eq. (21) 中的 N 是能量 E 的函數，並非固定常數，它只是將 D(E) 表達成另一種便於後續計算的形式。',
        },
        {
          type: 'diagram',
          label: 'D(E) 曲線、T > 0 佔據修正與費米–狄拉克分布 f(E, T)',
          svg: `<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-s4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Left plot: D(E) -->
  <g transform="translate(45,25)">
    <text x="125" y="0" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">狀態密度 D(E) ∝ √E 與佔據數</text>
    <!-- Filled area at T=0 -->
    <path d="M 20,175 Q 50,95 145,62 L 145,175 Z" fill="#fca5a5" fill-opacity="0.65"/>
    <!-- D(E) curve -->
    <path d="M 20,175 Q 55,80 215,40" fill="none" stroke="#1e293b" stroke-width="2.2"/>
    <!-- E_F vertical line -->
    <line x1="145" y1="62" x2="145" y2="175" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
    <!-- T>0 f(E,T)*D(E) curve -->
    <path d="M 110,77 C 138,68 142,88 150,122 C 158,158 172,171 205,174" fill="none" stroke="#d97706" stroke-width="2.6"/>
    <!-- Axes -->
    <line x1="20" y1="175" x2="20" y2="20" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-s4)"/>
    <line x1="20" y1="175" x2="235" y2="175" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-s4)"/>
    <text x="0" y="28" font-family="serif" font-size="13" font-style="italic" font-weight="bold" fill="#0f172a">D(E)</text>
    <text x="240" y="180" font-family="serif" font-size="13" font-style="italic" font-weight="bold" fill="#0f172a">E</text>
    <text x="145" y="194" text-anchor="middle" font-family="serif" font-size="13" font-style="italic" font-weight="bold" fill="#dc2626">E_F</text>
    <!-- Labels -->
    <text x="78" y="142" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#991b1b">filled orbitals</text>
    <text x="78" y="156" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#991b1b">at T = 0</text>
    <text x="180" y="128" font-family="serif" font-size="11.5" font-weight="bold" fill="#b45309">f(E,T)·D(E)</text>
    <text x="180" y="142" font-family="sans-serif" font-size="10" fill="#b45309">(T &gt; 0 修正)</text>
  </g>
  <!-- Right plot: f(E,T) -->
  <g transform="translate(355,25)">
    <text x="125" y="0" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">費米–狄拉克分布 f(E, T)</text>
    <!-- T=0 step -->
    <path d="M 20,55 L 135,55 L 135,175 L 220,175" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5,4"/>
    <!-- T>0 smooth curve -->
    <path d="M 20,55 L 95,55 C 122,55 128,85 135,115 C 142,145 148,175 178,175 L 220,175" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <!-- Axes -->
    <line x1="20" y1="175" x2="20" y2="20" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-s4)"/>
    <line x1="20" y1="175" x2="235" y2="175" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-s4)"/>
    <text x="4" y="59" font-family="serif" font-size="12" fill="#0f172a">1.0</text>
    <text x="8" y="179" font-family="serif" font-size="12" fill="#0f172a">0</text>
    <text x="240" y="180" font-family="serif" font-size="13" font-style="italic" font-weight="bold" fill="#0f172a">E</text>
    <text x="135" y="194" text-anchor="middle" font-family="serif" font-size="13" font-style="italic" font-weight="bold" fill="#dc2626">E_F</text>
    <text x="72" y="45" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1d4ed8">E ≪ E_F 時 f = 1</text>
    <text x="175" y="102" font-family="sans-serif" font-size="10.5" fill="#1d4ed8">T &gt; 0 平滑下降</text>
    <text x="175" y="117" font-family="sans-serif" font-size="10" fill="#64748b">（虛線為 T = 0）</text>
  </g>
</svg>`,
          caption: '重繪自老師 37:20 板書：左圖為 D(E) ∝ √E 與乘上 f(E,T) 後在 E_F 附近的變化；右圖為 f(E,T) 分布曲線。',
        },
        {
          type: 'interactive',
          widget: 'dos-dimensions',
        },
        {
          type: 'interactive',
          widget: 'fermi-dirac',
        },
      ],
      teacherTips: [
        '動手用 Eq. (19) 微分一次確認 Eq. (20) 前面的係數從 $1/(3\\pi^2)$ 變成 $1/(2\\pi^2)$（因為乘上 $3/2$，分子分母的 $3$ 剛好消掉！）。',
        '用下方互動元件切換 1D / 2D / 3D 狀態密度，對照本集推導的 3D $D(E) \\propto E^{1/2}$ 曲線！',
      ],
      quiz: [
        {
          id: 'ch6-4-q10',
          question: '電子狀態密度 D(E) 的物理意義與數學定義為何？',
          options: [
            '每單位能量的軌域數目，定義為 D(E) = dN/dE',
            '每單位體積的總電子數，定義為 D(E) = N/V',
            '每單位頻率的晶格振動模式數，定義為 D(ω) = dN/dω',
            '電子在能量 E 處的佔據機率 f(E,T)',
          ],
          answerIndex: 0,
          explanation: '本集定義電子狀態密度 D(E) 為 number of orbitals per unit energy，數學上即 D(E) ≡ dN/dE。注意勿與聲子狀態密度（每單位頻率的模式數）混淆。',
        },
        {
          id: 'ch6-4-q11',
          question: '在三維自由電子氣體中，狀態密度 D(E) 隨能量 E 的變化趨勢為何？',
          options: [
            'D(0) = 0，且隨 E 以 E^(1/2) 比例增加（能量越高軌域越密集）',
            'D(E) 為常數，代表電子均勻分布在每個能量區間',
            'D(E) ∝ E^(-1/2)，隨能量增加而遞減',
            'D(E) ∝ E，呈線性成長',
          ],
          answerIndex: 0,
          explanation: '由 Eq. (20) 知 D(E) ∝ E^(1/2)，因此 D(0)=0，且能量越高每單位能量能容納的電子軌域數越多，並非均勻分布。',
        },
        {
          id: 'ch6-4-q12',
          question: '關於 Eq. (21) 的寫法 D(E) = 3N / (2E)，下列敘述何者正確？',
          options: [
            '它不是常數，因為分子中的 N 本身是能量 E 的函數（N ∝ E^(3/2)）',
            '這代表 D(E) 反比於 E，能量越大 D(E) 越小',
            '只有當 T > 0 時 Eq. (21) 才成立',
            '係數 3/2 來自於電子自旋有 3 種可能狀態',
          ],
          answerIndex: 0,
          explanation: '老師特別提醒（32:07–32:22），N 隨 E 以 E^(3/2) 成長，除以 E 後整體仍正比於 E^(1/2)，因此 D(E) = 3N/(2E) 絕非反比關係也不是常數。',
        },
      ],
    },
    {
      id: 'ch6-4-s5',
      title: '自由電子氣體熱容量 C_el 與總能量增量 ΔU',
      timestampStart: '38:01',
      timestampEnd: '50:47',
      plainExplanation: [
        '最後我們終於來到第六章最核心的目標：**計算自由電子氣體的熱容量（heat capacity of the free electron gas）**。前面教的所有公式（Eq. 14 到 Eq. 21），都是為了這個計算做準備。',
        '從國中物理開始理解「熱容量」：我們學過 $\\Delta Q = m C \\Delta T$，先忽略質量 $m$，寫成 $\\Delta Q = C \\Delta T$，也就是 $C = \\Delta Q / \\Delta T$。想像你用同一個火源加熱物體：木頭或橡膠（鍋子把柄）吸了很多熱但溫度變化很小，代表**熱容量很大**；金屬（鍋身）吸熱後溫度立刻飆升，代表**熱容量很小**，適合快速導熱烹飪。',
        '在固態物理裡，加熱給系統的熱量 $\\Delta Q$ 對應到系統總能量（內能）$U$ 的增加，因此電子熱容量定義為 $C_{el} = dU/dT$。要算這個微分，我們必須先求出系統從絕對零度 $T=0$ 加熱到溫度 $T$ 時的**總能量增量 $\\Delta U \\equiv U(T) - U(0)$**。',
        '因為不同能量的軌域密度 $D(E)$ 不同（不是均勻分布！），我們不能簡單把每個電子的能量相加，而是必須把「單一電子能量 $E$ $\\times$ 該能量單位軌域數 $D(E)$ $\\times$ 佔據機率 $f(E,T)$」對所有能量積分，再減去 $T=0$ 時的總能量。這就是本集最後寫下的 Eq. (24)。',
        '幸運的是，Eq. (24) 的第二項（$T=0$）中，費米–狄拉克分布 $f(E,0)$ 在 $0 \\le E \\le E_F$ 範圍內等於 $1$，超過 $E_F$ 等於 $0$，所以積分上限只需寫到 $E_F$，非常好算；真正的數學挑戰在第一項 $U(T)$，我們會在下一節（下週一）接續處理。',
      ],
      boardContent: [
        {
          type: 'derivation',
          label: '從國中公式到電子熱容量定義',
          steps: [
            '\\Delta Q = m \\cdot C \\cdot \\Delta T \\quad (\\text{忽略質量 } m \\text{ 後：}\\Delta Q = C \\cdot \\Delta T)',
            'C = \\frac{\\Delta Q}{\\Delta T} \\quad \\Longrightarrow \\quad C_{el} = \\frac{dU}{dT}',
          ],
          note: 'U 代表系統總能量（total energy）；對材料提供熱量即相當於增加其總內能 U。',
        },
        {
          type: 'note',
          label: '生活直覺：熱容量大 vs. 小（水與鐵塊對比；補充鍋柄勘誤）',
          text: '- **熱容量大**（如水）：吸收相同熱量 $\\Delta Q$ 時，溫度變化 $\\Delta T$ 很小，升溫慢。\n- **熱容量小**（如鐵塊）：吸收相同熱量 $\\Delta Q$ 時，溫度變化 $\\Delta T$ 很大，升溫快。\n- **易錯補充**：鍋柄用木頭或橡膠不易燙手，真正的主要物理原因是它們的**熱導率（thermal conductivity）很低**、不易傳熱，而不是熱容量問題。',
        },
        {
          type: 'equation',
          label: '自由電子氣體總能量增量 — Eq. (24)',
          latex: '\\Delta U \\equiv U(T) - U(0) = \\int_0^{\\infty} dE \\, E \\cdot D(E) \\cdot f(E, T) - \\int_0^{E_F} dE \\, E \\cdot D(E) \\cdot \\underbrace{f(E, 0)}_{=1} \\qquad \\text{(24)}',
          note: '注意板書上老師用「黃色 T」表示總能量增量從 0 到某個實際溫度 T，「白色 T」表示函數變數符號。第二項因 f(E,0) = 1 (for E ≤ E_F)，積分容易；第一項含 f(E,T) 將於下一節展開計算。',
        },
      ],
      teacherTips: [
        '被積分函數的三個因子缺一不可：$E$（每個電子的能量）$\\times D(E)$（該能量有多少軌域）$\\times f(E,T)$（該軌域被佔據的機率）。',
        'Eq. (24) 右側第二項的積分上限是 $E_F$（而非 $\\infty$），就是因為在 $T=0$ 時超過 $E_F$ 的態佔據機率都是 $0$。',
      ],
      quiz: [
        {
          id: 'ch6-4-q13',
          question: '關於熱容量 $C = \\Delta Q / \\Delta T$ 的物理意義，下列敘述何者正確？',
          options: [
            '吸收相同熱量時，熱容量越大的物質（如水）溫度上升幅度 $\\Delta T$ 越小',
            '鍋柄用木頭不易燙手，主要原因是木頭的熱容量為零',
            '熱容量越大的物質，代表熱導率一定越高',
            '熱容量就是物體內能的總量 $U$，與溫度變化無關',
          ],
          answerIndex: 0,
          explanation: '由 $C = \\Delta Q / \\Delta T$ 可知，相同 $\\Delta Q$ 下熱容量越大則 $\\Delta T$ 越小（例如水比鐵難升溫）。另外提醒：鍋柄用木頭或橡膠主要是利用其低**熱導率**隔熱，不要與熱容量混淆。',
        },
        {
          id: 'ch6-4-q14',
          question: '在計算電子系統的總能量 U(T) 時，為什麼被積分函數必須包含狀態密度 D(E)？',
          options: [
            '因為不同能量 E 對應的軌域數（電子數）並不相同，必須加權計算',
            '因為 D(E) 代表電子質量隨能量改變的比例',
            '因為 D(E) 是用來消除溫度 T 的單位轉換因子',
            '因為沒有 D(E) 就無法定義費米能 E_F',
          ],
          answerIndex: 0,
          explanation: '老師強調（48:09–48:34），因為 D(E) ∝ √E，不同能量的電子數目不同（不是均勻分布），因此總能量必須將 E 乘上 D(E) 與佔據機率 f(E,T) 再積分。',
        },
        {
          id: 'ch6-4-q15',
          question: '在 Eq. (24) 中，為什麼扣除項 U(0) 的積分上限可以直接寫成 E_F，且裡面的 f(E, 0) 可以簡化掉？',
          options: [
            '因為在 T = 0 時，0 ≤ E ≤ E_F 內 f(E,0) = 1，而 E > E_F 處 f(E,0) = 0',
            '因為在 T = 0 時，D(E) 在 E > E_F 處突然變成 0',
            '因為在 T = 0 時，電子的能量最高只能透過古典公式算到 E_F',
            '因為溫度 T = 0 時所有電子都靜止在 E = 0，沒有積分項',
          ],
          answerIndex: 0,
          explanation: '絕對零度 T = 0 的費米–狄拉克分布是階梯函數：E ≤ E_F 時 f(E,0) = 1，E > E_F 時 f(E,0) = 0，因此積分區間自然截斷在 [0, E_F] 且 f(E,0) 簡化為 1。',
        },
      ],
    },
  ],
};
