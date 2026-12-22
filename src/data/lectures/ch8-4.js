export default {
  id: 'ch8-4',
  code: 'CH8-4',
  chapter: 8,
  title: 'np 乘積與摻雜、本質費米能階與載子遷移率',
  date: '2026-12-21',
  duration: '50:38',
  youtubeId: 'VeSZdZ5ia5w',
  youtubeUrl: 'https://www.youtube.com/watch?v=VeSZdZ5ia5w',
  overview:
    '本集延續上一堂課推導出的載子濃度乘積公式 Eq. (43)，深入剖析其三大核心結論：$n\\cdot p$ 與化學位能 $\\mu$ 無關、定溫下 $n\\cdot p$ 為常數，以及本質半導體滿足 $n = p$。接著介紹半導體最具威力的技術——**摻雜（doping）**：在四族的 Si 或 Ge 中替換微量五族元素（P、As、Sb，n-type 電子摻雜）或三族元素（B、Al、In，p-type 電洞摻雜），並透過簡單數值範例（$n=p=6 \\to n=9, p=4 \\to n=18, p=2$）說明固定乘積下總載子濃度 $n+p$ 反而上升，且 ppm 等級的極微量摻雜即可大幅調控導電性。後半堂進一步由 Eq. (43) 與 $n = p$ 求出本質載子濃度 Eq. (45)，並令 Eq. (39) = Eq. (42) 推導出化學位能 Eq. (46)–(47)，得出 $m_h = m_e$ 時費米能階位於能隙正中央 $\\mu = E_g/2$；老師同時特別補充課本未明說的符號陷阱——為何前面寫 $m_h = -m_e$ 而這裡寫 $m_h = m_e$。最後引入半導體特有的**遷移率（intrinsic mobility）** Eq. (48) $\\mu_{e,h} = |v_{e,h}|/\\mathcal{E}$，並對照第六章自由電子氣 Eq. (43) 寫出包含電子與電洞雙載子貢獻的半導體電導率 Eq. (49) $\\sigma = n e \\mu_e + p e \\mu_h$。',
  examHighlights: [
    {
      tag: '核心定律',
      title: 'Eq. (43) 三大結論：定溫下 n · p = constant 且與 μ 無關',
      detail:
        '雖然電子濃度 n（Eq. 39）與電洞濃度 p（Eq. 42）各自相依於化學位能 μ，但兩者相乘後 μ 完全消去。對特定材料（E_g 固定）且溫度 T 不變時，n · p 必為常數；而在無雜質的本質半導體中，每激發一顆電子便產生一個電洞，故 n = p。',
      timestamp: '02:16',
      seconds: 136,
    },
    {
      tag: '必熟觀念',
      title: '摻雜元素分類與「總載子濃度上升」的直覺',
      detail:
        '在 Si、Ge（4A 族）中摻入 5A 族（P, As, Sb）為電子摻雜（n-type），摻入 3A 族（B, Al, In）為電洞摻雜（p-type）。定溫下即使增加 n 會迫使 p 下降以維持 n · p = const.，總載子濃度 n + p 仍會明顯高於本質半導體（例：6+6=12 → 9+4=13 → 18+2=20）。論文常記作 Si:P 或 Ge:In，且僅需 ppm 等級即可顯著調控。',
      timestamp: '08:11',
      seconds: 491,
    },
    {
      tag: '常考推導',
      title: '本質載子濃度 Eq. (45) 與化學位能 Eq. (47) 推導',
      detail:
        '將 Eq. (39) = Eq. (42) 消去共同常數、代入 E_c = E_v + E_g 並設價帶頂 E_v = 0 後，得到 Eq. (46) 與 Eq. (47)：μ = ½ E_g + ¾ k_B T ln(m_h/m_e)。當 m_h = m_e 時對數項歸零，費米能階剛好落在能隙正中央 μ = ½ E_g。',
      timestamp: '23:18',
      seconds: 1398,
    },
    {
      tag: '課本沒講的陷阱',
      title: '為何前面寫 m_h = −m_e，Eq. (47) 卻用 m_h = m_e？',
      detail:
        '老師特別以板書框出並強調課本未說明的差異：說 m_h = −m_e 時，討論的是「價帶中的電子」（價帶頂曲率 d²E/dk² < 0，故有效質量為負）；說 m_h = m_e 時，討論的則是「導帶中的電子」（導帶底曲率 d²E/dk² > 0，有效質量為正）。務必看清題目討論的電子位於哪一個能帶。',
      timestamp: '35:01',
      seconds: 2101,
    },
    {
      tag: '符號易混淆',
      title: '遷移率 μ_{e,h} 與電場 ℰ 的符號區分',
      detail:
        '遷移率同樣使用希臘字母 μ，但必須帶下標 μ_e 或 μ_h（化學位能 μ 則無下標）；電場符號刻意寫成花體 ℰ，避免與能量 E 混淆。Eq. (48) μ_{e,h} = |v_{e,h}| / ℰ 帶有絕對值，故電子與電洞的遷移率恆為正值。',
      timestamp: '43:27',
      seconds: 2607,
    },
    {
      tag: '跨章對照',
      title: '半導體電導率 Eq. (49) vs. 第六章自由電子氣 Eq. (43)',
      detail:
        '第六章金屬自由電子氣只有單一載子（電子），因此電導率只有一項；半導體同時有電子與電洞參與導電，故 Eq. (49) 為兩項相加：σ = n e μ_e + p e μ_h。但老師提醒，即使有兩項貢獻，半導體的整體電導率仍遠低於金屬。',
      timestamp: '49:03',
      seconds: 2943,
    },
  ],
  sections: [
    {
      id: 'ch8-4-s1',
      title: 'np 乘積定律（Eq. 43）與半導體摻雜（n-type / p-type）',
      timestampStart: '01:09',
      timestampEnd: '11:04',
      plainExplanation: [
        '我們直接承接上一堂課結尾的 **Eq. (43)**——導帶電子濃度 $n$ 與價帶電洞濃度 $p$ 的乘積公式。老師提醒同學先把公式「看懂」，它一次告訴我們三件非常重要的事：',
        '1. **$n\\cdot p$ 與化學位能 $\\mu$ 無關（independent of $\\mu$）**：回頭看 Eq. (39) 的 $n$ 與 Eq. (42) 的 $p$，各自都含有 $\\mu$；但兩者一相乘，指數上的 $+\\mu$ 與 $-\\mu$ 正好互相抵銷。\n2. **定溫下 $n\\cdot p$ 為常數**：公式中除了溫度 $T$ 與能隙 $E_g$ 之外都是物理常數，而能隙 $E_g$ 是材料本身的性質（無法隨意改變）。因此對特定材料，只要**溫度固定，$n\\cdot p = \\text{constant}$**（老師特別用黃色粉筆框起來，這是本堂最核心的定律）。\n3. **本質半導體滿足 $n = p$**：由於半導體能隙比絕緣體小得多，當熱激發把一顆電子從價帶送進導帶時，價帶原地就必然留下一個電洞。電子與電洞成對產生，因此沒有雜質的本質半導體一定滿足 $n = p$。',
        '理解了 $n\\cdot p = \\text{constant}$ 後，工程師與物理學家就可以玩一個很聰明的把戲：**摻雜（doping）**——刻意在純半導體中加入極微量的雜質。以最常見的四族（4A）半導體矽（Si）與鍺（Ge）為例，我們可以用兩種元素去替換（replace）晶格中的部分 Si/Ge 原子：',
        '- **五族（5A）元素（P 磷、As 砷、Sb 銻）**：比 Si/Ge **多一顆價電子**，稱為**電子摻雜（electron doping）**或 **n-type doping**（n 代表 electron）。\n- **三族（3A）元素（B 硼、Al 鋁、In 銦）**：比 Si/Ge **少一顆價電子**，稱為**電洞摻雜（hole doping）**或 **p-type doping**（p 代表 hole）。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: 'Eq. (43) 電子與電洞載子濃度乘積（質量作用定律）',
          latex: 'n \\cdot p = 4 \\left(\\frac{k_B T}{2\\pi \\hbar^2}\\right)^3 (m_e \\cdot m_h)^{3/2} \\exp\\!\\left(-\\frac{E_g}{k_B T}\\right) \\qquad \\text{--- (43)}',
        },
        {
          type: 'note',
          label: '板書三大結論與摻雜分類',
          text: '- $n \\cdot p$ is indep. of $\\mu$.\n- If $T$ is constant, $\\boxed{n \\cdot p = \\text{constant}}$.\n- For an intrinsic semiconductor, $n = p$.\n- For Ge and Si (4A 族), one can replace Ge/Si by:\n  - **5A elements: P, As, Sb** $\\Rightarrow$ **electron doping (n-type)**\n  - **3A elements: B, Al, In** $\\Rightarrow$ **hole doping (p-type)**',
        },
        {
          type: 'diagram',
          label: '板書重繪：電子–電洞成對產生與 Ge/Si 的 n-type / p-type 替換摻雜',
          svg: `<svg viewBox="0 0 640 215" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-84-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <!-- Left panel: Intrinsic excitation -->
  <rect x="16" y="16" width="190" height="182" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="111" y="38" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a">本質激發 (n = p)</text>
  <line x1="36" y1="74" x2="186" y2="74" stroke="#2563eb" stroke-width="2.2"/>
  <text x="186" y="66" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#2563eb">導帶 CB</text>
  <line x1="36" y1="150" x2="186" y2="150" stroke="#dc2626" stroke-width="2.2"/>
  <text x="186" y="166" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#dc2626">價帶 VB</text>
  <circle cx="96" cy="74" r="6" fill="#2563eb"/>
  <text x="112" y="79" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563eb">e⁻</text>
  <circle cx="96" cy="150" r="6" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"/>
  <text x="112" y="155" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">hole</text>
  <line x1="96" y1="140" x2="96" y2="85" stroke="#d97706" stroke-width="2" marker-end="url(#arr-84-1)"/>
  <text x="111" y="185" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#475569">成對產生：1 e⁻ + 1 hole</text>

  <!-- Middle panel: n-type -->
  <rect x="225" y="16" width="190" height="182" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.2"/>
  <text x="320" y="38" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#1d4ed8">n-type 電子摻雜</text>
  <text x="320" y="60" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e3a8a">母體：Ge / Si (4A 族)</text>
  <rect x="247" y="74" width="146" height="44" rx="6" fill="#ffffff" stroke="#60a5fa" stroke-width="1.2"/>
  <text x="320" y="93" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1d4ed8">替換為 5A 族元素</text>
  <text x="320" y="110" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0f172a">P , As , Sb</text>
  <text x="320" y="142" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">比 Si/Ge 多 1 顆價電子</text>
  <text x="320" y="162" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1d4ed8">提供額外自由電子 (n ↑)</text>
  <text x="320" y="185" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#475569">例：Si:P</text>

  <!-- Right panel: p-type -->
  <rect x="434" y="16" width="190" height="182" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.2"/>
  <text x="529" y="38" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#b91c1c">p-type 電洞摻雜</text>
  <text x="529" y="60" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#7f1d1d">母體：Ge / Si (4A 族)</text>
  <rect x="456" y="74" width="146" height="44" rx="6" fill="#ffffff" stroke="#f87171" stroke-width="1.2"/>
  <text x="529" y="93" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#b91c1c">替換為 3A 族元素</text>
  <text x="529" y="110" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0f172a">B , Al , In</text>
  <text x="529" y="142" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">比 Si/Ge 少 1 顆價電子</text>
  <text x="529" y="162" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#b91c1c">提供額外電洞 (p ↑)</text>
  <text x="529" y="185" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#475569">例：Ge:In</text>
</svg>`,
        },
      ],
      quiz: [
        {
          id: 'ch8-4-q1',
          question: '比較 Eq. (39)、Eq. (42) 與乘積式 Eq. (43)，下列哪一項敘述正確？',
          options: [
            'n · p 隨化學位能 μ 指數增加',
            'n · p 與化學位能 μ 無關，在固定溫度與特定材料下為常數',
            '只有在絕對零度時 n · p 才是常數',
            'n · p 與能隙 E_g 無關',
          ],
          answerIndex: 1,
          explanation:
            'Eq. (39) 的指數含 +μ/k_B T，Eq. (42) 的指數含 −μ/k_B T，相乘後 μ 完全消去。對特定材料（E_g 固定）且溫度 T 恆定時，n · p 必為常數。',
        },
        {
          id: 'ch8-4-q2',
          question: '若想把純矽（Si，4A 族）做成 n-type（電子摻雜）半導體，應該替換進哪一組元素？',
          options: [
            '3A 族：B、Al、In',
            '4A 族：Ge、Sn',
            '5A 族：P、As、Sb',
            '8A 族：Ne、Ar',
          ],
          answerIndex: 2,
          explanation:
            '5A 族元素（P、As、Sb）比 4A 族的 Si/Ge 多一顆價電子，能提供額外電子形成 n-type 摻雜；3A 族（B、Al、In）少一顆價電子，則是 p-type 電洞摻雜。',
        },
        {
          id: 'ch8-4-q3',
          question: '在沒有任何雜質的本質半導體（intrinsic semiconductor）中，為何必然有 n = p？',
          options: [
            '因為電子與電洞的質量完全相同',
            '因為導帶與價帶完全重疊',
            '因為每有一顆電子從價帶被激發到導帶，就在價帶原地留下一個電洞',
            '因為外加電場會使兩者數量相等',
          ],
          answerIndex: 2,
          explanation:
            '本質半導體沒有額外雜質提供載子，所有載子皆來自價帶電子熱激發躍遷至導帶，成對產生一顆導帶電子與一個價帶電洞，故 n = p。',
        },
      ],
    },
    {
      id: 'ch8-4-s2',
      title: '質量作用定律的數值直覺、ppm 摻雜表示法與雙重調控機制',
      timestampStart: '11:09',
      timestampEnd: '20:39',
      plainExplanation: [
        '有人可能會納悶：「既然定溫下 $n\\cdot p$ 是常數，我多加電子，電洞就會變少，那摻雜到底有什麼好處？」老師用一個**忽略 $10^{23}$ 數量級的超直覺數字範例**，一眼就讓大家秒懂：',
        '- **本質半導體（無摻雜）**：假設 $n = p = 6$，則乘積 $n \\cdot p = 36$，而參與導電的**總載子濃度**是 $n + p = 12$。\n- **輕度 n-type 摻雜**：加入 3 份電子使 $n = 9$。由於定溫下 $n \\cdot p$ 必須維持 $36$，電洞濃度會被壓低為 $p = 36 / 9 = 4$。算算總和：$n + p = 9 + 4 = 13 > 12$，總載子濃度增加了！\n- **更極端的 n-type 摻雜**：若把電子加到 $n = 18$，則 $p = 36 / 18 = 2$，此時總和變成 $n + p = 18 + 2 = 20$，載子數目大幅暴增！',
        'p-type 摻雜也是完全對稱的道理：提高 $p$ 會壓低 $n$，但無論如何只要偏離 $n = p$，總載子濃度 $n + p$ 就一定大於本質時的 12（數學上這就是算幾不等式 $n + p \\ge 2\\sqrt{np}$ 的物理展現！）。',
        '這正是半導體在現代科技中如此強大的原因——它提供了**雙重調控載子濃度**的手段：\n1. **改變溫度**：回想本章開頭提過，我們必須比較能隙 $E_g$ 與熱能 $k_B T$；改變溫度能讓本質載子濃度變化 **4 到 5 個數量級**。\n2. **固定溫度下摻雜**：不需要改變溫度，只要在晶體中替換極微量的 5A 或 3A 雜質，就能自由把載子濃度往上拉。在研究論文中，常寫作 **`Si:P`**（n-type）或 **`Ge:In`**（p-type），而且摻雜量往往只有 **ppm（parts per million，百萬分之一）** 等級，就能產生非常顯著的改變！',
        '最後老師幫大家總結摻雜的**兩個角色（two roles）**：第一個角色（先前章節提過）是在能隙中產生靠近費米能階的**雜質能帶（impurity band）**，像橋樑（bridge）一樣讓價帶電子更容易跳到導帶；第二個角色（本堂重點）就是使用 5A 或 3A 雜質直接改變並放大**總載子濃度**。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '板書數值範例與論文標記（定溫下固定 n · p = 36，略去 10²³ 數量級）',
          text: '| 類型 | 電子濃度 $n$ | 電洞濃度 $p$ | 乘積 $n \\cdot p$ | 總載子濃度 $n + p$ |\n| :--- | :---: | :---: | :---: | :---: |\n| Intrinsic（本質） | $6$ | $6$ | $36$ | $12$ |\n| n-type doping（輕度） | $9$ | $4$ | $36$ | $13$ ↑ |\n| n-type doping（更強） | $18$ | $2$ | $36$ | $20$ ↑↑ |\n\n- **論文常見寫法**：`Si:P`（n-type doping）、`Ge:In`（p-type doping）with **ppm level doping**（百萬分之一等級）。',
        },
        {
          type: 'diagram',
          label: '固定乘積 n · p = 36 時，n 與 p 消長但總載子濃度 n + p 單調上升',
          svg: `<svg viewBox="0 0 600 200" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:600px;display:block;margin:0 auto;">
  <!-- Titles -->
  <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">定溫下 n · p = 36：總載子濃度 n + p 比較（板書數值範例）</text>

  <!-- Row 1: Intrinsic n=6, p=6, sum=12 -->
  <text x="128" y="68" text-anchor="end" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#334155">本質 (n=6, p=6)</text>
  <rect x="140" y="50" width="120" height="26" rx="4" fill="#2563eb"/>
  <rect x="260" y="50" width="120" height="26" rx="4" fill="#ef4444"/>
  <text x="200" y="68" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">n = 6</text>
  <text x="320" y="68" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">p = 6</text>
  <text x="392" y="68" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a">總和 = 12</text>

  <!-- Row 2: n=9, p=4, sum=13 -->
  <text x="128" y="114" text-anchor="end" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1d4ed8">n-type (n=9, p=4)</text>
  <rect x="140" y="96" width="180" height="26" rx="4" fill="#2563eb"/>
  <rect x="320" y="96" width="80" height="26" rx="4" fill="#ef4444"/>
  <text x="230" y="114" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">n = 9</text>
  <text x="360" y="114" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">p = 4</text>
  <text x="412" y="114" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1d4ed8">總和 = 13 ↑</text>

  <!-- Row 3: n=18, p=2, sum=20 -->
  <text x="128" y="160" text-anchor="end" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1e3a8a">強 n-type (n=18, p=2)</text>
  <rect x="140" y="142" width="360" height="26" rx="4" fill="#2563eb"/>
  <rect x="500" y="142" width="40" height="26" rx="4" fill="#ef4444"/>
  <text x="320" y="160" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">n = 18</text>
  <text x="520" y="160" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">2</text>
  <text x="548" y="160" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1e3a8a">20 ↑↑</text>

  <!-- Legend / note -->
  <text x="300" y="189" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#475569">藍條：電子濃度 n ｜ 紅條：電洞濃度 p ｜ 偏離本質態愈遠，總載子濃度 n + p 愈高</text>
</svg>`,
        },
        {
          type: 'interactive',
          widget: 'semiconductor-doping',
        },
        {
          type: 'note',
          label: '摻雜的兩個角色與溫度調控',
          text: '- **溫度調控**：比較 $E_g$ 與 $k_B T$，溫度變化可使本質載子濃度變動 **4–5 個數量級**。\n- **摻雜角色 1（能帶角度）**：在能隙中靠近費米能階處引入雜質能帶（impurity band），作為橋樑幫助價帶電子躍遷至導帶。\n- **摻雜角色 2（濃度角度）**：加入 5A 或 3A 雜質直接提高多數載子與總載子濃度 $n + p$。',
        },
      ],
      quiz: [
        {
          id: 'ch8-4-q4',
          question: '在定溫下某本質半導體的 n = p = 6（省略數量級）。若經過 p-type 摻雜使電洞濃度增為 p = 18，則電子濃度 n 與總載子濃度 n + p 分別變成多少？',
          options: [
            'n = 6，n + p = 24',
            'n = 2，n + p = 20',
            'n = 3，n + p = 21',
            'n = 18，n + p = 36',
          ],
          answerIndex: 1,
          explanation:
            '定溫下 n · p = 6 × 6 = 36 為常數。當 p = 18 時，n = 36 / 18 = 2，總載子濃度 n + p = 2 + 18 = 20，明顯高於本質時的 12。',
        },
        {
          id: 'ch8-4-q5',
          question: '在半導體文獻中看到「Ge:In」且標示「ppm level doping」，代表什麼意思？',
          options: [
            '純鍺中摻入百萬分之一等級的銦（3A 族），屬於 p-type 摻雜',
            '純銦中摻入百分比等級的鍺，屬於 n-type 摻雜',
            '純鍺中摻入百萬分之一等級的磷，屬於 n-type 摻雜',
            '純鍺與純銦以 1:1 比例混合成金屬合金',
          ],
          answerIndex: 0,
          explanation:
            '冒號前是母體（Ge），冒號後是摻雜元素（In，3A 族），因此是 p-type 電洞摻雜；ppm 代表 parts per million（百萬分之一），顯示極微量雜質即可有效改變載子濃度。',
        },
        {
          id: 'ch8-4-q6',
          question: '關於老師歸納「摻雜（doping）的兩個物理角色」，下列敘述何者正確？',
          options: [
            '只能增加載子散射，完全無法改變載子濃度',
            '一方面在能隙中建立雜質能帶作為電子躍遷的橋樑，另一方面透過 5A/3A 元素直接增加總載子濃度 n + p',
            '可以將半導體的能隙擴大到比絕緣體還大',
            '只能在沒有溫度的絕對零度下發揮作用',
          ],
          answerIndex: 1,
          explanation:
            '老師清楚區分兩大角色：（1）在能隙內產生靠近費米能階的 impurity band 作為橋樑，幫助價帶電子跳入導帶；（2）5A/3A 替換摻雜直接改變電子或電洞數量，提升總載子濃度 n + p。',
        },
      ],
    },
    {
      id: 'ch8-4-s3',
      title: '本質載子濃度 Eq. (45) 與化學位能 Eq. (46)–(47) 推導',
      timestampStart: '20:39',
      timestampEnd: '34:58',
      plainExplanation: [
        '搞懂了摻雜與 $n\\cdot p$ 乘積，我們回頭把焦點放回**本質半導體的化學位能 $\\mu$**（也就是費米能階到底位於能隙裡的哪一個位置）。',
        '首先，把本質條件 $n = p$ 直接代進 **Eq. (43)** 兩邊開根號，立刻得到 **Eq. (45)**，這個結果會在稍後的計算中保留備用。',
        '接著，我們拿上一堂課各自算出的電子濃度 **Eq. (39)** 與電洞濃度 **Eq. (42)**，利用本質半導體 $n = p$ 的條件令 **Eq. (39) = Eq. (42)**。一步一步消去等號兩邊完全相同的因子（$2$、$k_B T$、$2\\pi \\hbar^2$），再刻意把所有含 $\\mu$ 的指數項集中到左邊、其餘項移到右邊。',
        '整理時會遇到 $E_v + E_c$。因為能隙的定義是 $E_g = E_c - E_v$，也就是 $E_c = E_v + E_g$，代入後分子會變成 $2 E_v + E_g$。接下來做一個非常方便的基準設定：**把價帶頂部能量設為零（set $E_v = 0$）**，意思就是我們從價帶頂部開始往上量測能量！',
        '這樣一來 $2 E_v$ 直接消失，得到極為漂亮的 **Eq. (46)**。等號兩邊都帶有指數函數，所以同時取自然對數 $\\ln$，再同乘 $\\frac{k_B T}{2}$，就推導出課本核心結果 **Eq. (47)**！',
        '立刻檢查 Eq. (47) 的特殊情形：如果 **$m_h = m_e$**，對數項 $\\ln(1) = 0$ 消失，我們就得到 **$\\mu = \\frac{1}{2} E_g$**——**本質半導體的費米能階，剛好落在能隙正中央！**',
      ],
      boardContent: [
        {
          type: 'derivation',
          label: '由 Eq. (43) 求本質載子濃度 Eq. (45)',
          steps: [
            {
              text: '對本質半導體，強制 $n = p$，將 Eq. (43) 改寫為 $n^2 = p^2$：',
              latex: 'n^2 = p^2 = 4 \\left(\\frac{k_B T}{2\\pi \\hbar^2}\\right)^3 (m_e \\cdot m_h)^{3/2} \\exp\\!\\left(-\\frac{E_g}{k_B T}\\right)',
            },
            {
              text: '等號兩側同時開根號，得到 **Eq. (45)**：',
              latex: 'n = p = 2 \\left(\\frac{k_B T}{2\\pi \\hbar^2}\\right)^{3/2} (m_e \\cdot m_h)^{3/4} \\exp\\!\\left(-\\frac{E_g}{2 k_B T}\\right) \\qquad \\text{--- (45)}',
            },
          ],
        },
        {
          type: 'derivation',
          label: '令 Eq. (39) = Eq. (42) 推導化學位能 Eq. (46) 與 Eq. (47)',
          steps: [
            {
              text: '寫出導帶電子濃度 Eq. (39) 與價帶電洞濃度 Eq. (42) 並令其相等：',
              latex: '2 \\left(\\frac{m_e k_B T}{2\\pi \\hbar^2}\\right)^{3/2} \\exp\\!\\left[\\frac{\\mu - E_c}{k_B T}\\right] = 2 \\left(\\frac{m_h k_B T}{2\\pi \\hbar^2}\\right)^{3/2} \\exp\\!\\left[\\frac{E_v - \\mu}{k_B T}\\right]',
            },
            {
              text: '消去兩側相同的因子 $2$、$k_B T$、$2\\pi \\hbar^2$，並將含 $\\mu$ 的指數項全部移到左側：',
              latex: '\\exp\\!\\left(\\frac{2\\mu}{k_B T}\\right) = \\left(\\frac{m_h}{m_e}\\right)^{3/2} \\exp\\!\\left(\\frac{E_v + E_c}{k_B T}\\right)',
            },
            {
              text: '利用能隙定義 $E_g = E_c - E_v \\implies E_c = E_v + E_g$ 代入分子：',
              latex: '\\exp\\!\\left(\\frac{2\\mu}{k_B T}\\right) = \\left(\\frac{m_h}{m_e}\\right)^{3/2} \\exp\\!\\left(\\frac{2 E_v + E_g}{k_B T}\\right)',
            },
            {
              text: '設定價帶頂部為能量零點（Set $E_v = 0$），得到 **Eq. (46)**：',
              latex: '\\exp\\!\\left(\\frac{2\\mu}{k_B T}\\right) = \\left(\\frac{m_h}{m_e}\\right)^{3/2} \\exp\\!\\left(\\frac{E_g}{k_B T}\\right) \\qquad \\text{--- (46)}',
            },
            {
              text: '等號兩側同時取自然對數 $\\ln$：',
              latex: '\\frac{2\\mu}{k_B T} = \\frac{3}{2} \\ln\\!\\left(\\frac{m_h}{m_e}\\right) + \\frac{E_g}{k_B T}',
            },
            {
              text: '兩側同乘 $\\dfrac{k_B T}{2}$，得到 **Eq. (47)**：',
              latex: '\\mu = \\frac{1}{2} E_g + \\frac{3}{4} k_B T \\ln\\!\\left(\\frac{m_h}{m_e}\\right) \\qquad \\text{--- (47)}',
            },
            {
              text: '若 $m_h = m_e$，對數項 $\\ln(1) = 0$ 消失，得本質費米能階位置：',
              latex: '\\text{If } m_h = m_e, \\qquad \\mu = \\frac{1}{2} E_g',
            },
          ],
        },
        {
          type: 'diagram',
          label: '設定 E_v = 0 時，本質半導體的化學位能 μ = E_F 位於能隙正中央',
          svg: `<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:560px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-84-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Energy axis -->
  <line x1="80" y1="170" x2="80" y2="18" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-84-3)"/>
  <text x="68" y="24" text-anchor="end" font-family="serif" font-style="italic" font-size="14" fill="#0f172a">E</text>

  <!-- Conduction band -->
  <rect x="130" y="24" width="230" height="28" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="245" y="42" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1d4ed8">Conduction Band (導帶)</text>
  <line x1="80" y1="52" x2="130" y2="52" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="72" y="56" text-anchor="end" font-family="serif" font-size="12" font-weight="bold" fill="#2563eb">E_c = E_g</text>

  <!-- Fermi / chemical potential at mid-gap -->
  <line x1="110" y1="98" x2="380" y2="98" stroke="#d97706" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="390" y="95" font-family="sans-serif" font-size="12" font-weight="bold" fill="#b45309">μ = E_F = ½ E_g</text>
  <text x="390" y="112" font-family="sans-serif" font-size="10.5" fill="#78350f">(當 m_h = m_e 時)</text>

  <!-- Valence band -->
  <rect x="130" y="144" width="230" height="28" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="245" y="162" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#b91c1c">Valence Band (價帶)</text>
  <line x1="80" y1="144" x2="130" y2="144" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="72" y="148" text-anchor="end" font-family="serif" font-size="12" font-weight="bold" fill="#dc2626">E_v = 0</text>

  <!-- Gap double arrow -->
  <line x1="340" y1="54" x2="340" y2="142" stroke="#475569" stroke-width="1.4" marker-start="url(#arr-84-3)" marker-end="url(#arr-84-3)"/>
  <text x="348" y="102" font-family="serif" font-style="italic" font-size="13" fill="#0f172a">E_g</text>
</svg>`,
        },
      ],
      quiz: [
        {
          id: 'ch8-4-q7',
          question: '由 Eq. (43) 結合本質半導體條件 n = p 所得到的 Eq. (45)，其指數項為何？',
          options: [
            'exp(−E_g / k_B T)',
            'exp(−E_g / 2k_B T)',
            'exp(−2E_g / k_B T)',
            'exp(+E_g / 2k_B T)',
          ],
          answerIndex: 1,
          explanation:
            'Eq. (43) 的 n · p 指數為 exp(−E_g / k_B T)。令 n = p 後開根號，指數必須除以 2，故 Eq. (45) 為 exp(−E_g / 2k_B T)。',
        },
        {
          id: 'ch8-4-q8',
          question: '推導 Eq. (46) 與 Eq. (47) 時，老師設定哪一個能量位置作為參考零點？',
          options: [
            '導帶頂部為 0',
            '導帶底部 E_c = 0',
            '價帶頂部 E_v = 0',
            '真空能階為 0',
          ],
          answerIndex: 2,
          explanation:
            '板書明確寫出 Set E_v = 0，亦即以價帶頂部（valence band edge）為能量零點向上量測，故 E_c = E_g，且當 m_h = m_e 時 μ = ½ E_g。',
        },
        {
          id: 'ch8-4-q9',
          question: '根據 Eq. (47)：μ = ½ E_g + ¾ k_B T ln(m_h / m_e)，若某本質半導體的電洞有效質量大於電子有效質量（m_h > m_e），在有限溫度 T > 0 下化學位能 μ 會往哪裡偏移？',
          options: [
            '往導帶方向（高於能隙中央 ½ E_g）偏移',
            '往價帶方向（低於能隙中央 ½ E_g）偏移',
            '嚴格停留在能隙正中央不偏移',
            '直接掉到價帶內部',
          ],
          answerIndex: 0,
          explanation:
            '當 m_h > m_e 時，m_h / m_e > 1，故 ln(m_h / m_e) > 0。因此 μ > ½ E_g，化學位能會稍微往導帶方向上移（因為價帶狀態密度較大，需要提高 μ 以維持 n = p）。',
        },
      ],
    },
    {
      id: 'ch8-4-s4',
      title: '課本沒講的陷阱：m_h = −m_e 與 m_h = m_e 的矛盾釐清',
      timestampStart: '34:58',
      timestampEnd: '41:30',
      plainExplanation: [
        '細心的同學看到剛才 Eq. (47) 的條件 **`If m_h = m_e`** 時，腦中一定會警鈴大作：「老師！上一堂課我們不是才說 **$m_h = -m_e$**（兩個質量差一個負號）嗎？怎麼今天又變成相等了？是不是矛盾了？」',
        '老師非常貼心地在黑板上特別畫了一個**波浪大框框**，說明這個細節**課本作者根本沒有解釋**，但如果不搞懂一定會越讀越混亂！',
        '關鍵就在於：**你到底在討論哪一個能帶裡的電子？**',
        '回顧有效質量的定義公式 $\\frac{1}{m_e} = \\frac{1}{\\hbar^2}\\frac{d^2 E}{dk^2}$：\n- **先前說 $m_h = -m_e$**：當時我們討論的是**原本待在價帶裡的電子（valence band\'s electron）**。因為價帶頂部開口向下，二次微分 $\\frac{d^2 E}{dk^2} < 0$，這顆**價帶電子**的有效質量是**負的**！\n- **現在說 $m_h = m_e$**：在 Eq. (47) 的推導中，我們討論的電子已經**跳進導帶裡面（conduction band\'s electron）**。導帶底部開口向上，二次微分 $\\frac{d^2 E}{dk^2} > 0$，這顆**導帶電子**的有效質量是**正的**，而電洞本身也被定義為正的有效質量 $m_h > 0$，因此在對稱拋物線近似下兩者相等，寫作 $m_h = m_e$。',
        '老師叮嚀大家把這個差異慢慢消化：**費米能階以下（價帶）的電子具有負有效質量；費米能階以上（導帶）的電子具有正有效質量**，正負號完全取決於能帶曲線的曲率。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '板書重點框原文（課本未解釋的觀念差異）',
          text: '> - **When we say $m_h = -m_e$, this discusses the valence band\'s electron.**\n> - **When we say $m_h = m_e$, this discusses the conduction band\'s electron.**',
        },
        {
          type: 'equation',
          label: '價帶電子有效質量公式（負曲率）',
          latex: '\\frac{1}{m_e} = \\frac{1}{\\hbar^2}\\frac{d^2 E}{dk^2} < 0 \\qquad \\text{（價帶頂電子）}',
        },
        {
          type: 'diagram',
          label: '板書重繪：價帶電子（負曲率）vs. 導帶電子（正曲率）與 m_h 的關係',
          svg: `<svg viewBox="0 0 600 210" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:600px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-84-4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Left: Band diagram -->
  <path d="M 55 40 Q 155 100 255 40" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <circle cx="155" cy="70" r="6" fill="#2563eb"/>
  <text x="169" y="68" font-family="sans-serif" font-size="11" font-weight="bold" fill="#2563eb">導帶電子</text>
  <text x="169" y="83" font-family="sans-serif" font-size="10.5" fill="#1e40af">d²E/dk² &gt; 0 (m &gt; 0)</text>

  <!-- Fermi level -->
  <line x1="65" y1="108" x2="245" y2="108" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 4"/>
  <text x="252" y="112" font-family="serif" font-style="italic" font-size="12" fill="#334155">μ = E_F</text>

  <!-- Valence band -->
  <path d="M 55 178 Q 155 112 255 178" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <circle cx="155" cy="145" r="6" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"/>
  <text x="169" y="150" font-family="sans-serif" font-size="11" font-weight="bold" fill="#dc2626">價帶電子 / 電洞</text>
  <text x="169" y="165" font-family="sans-serif" font-size="10.5" fill="#991b1b">d²E/dk² &lt; 0 (價帶 e⁻: m &lt; 0)</text>

  <!-- Excitation arrow -->
  <line x1="142" y1="136" x2="142" y2="79" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arr-84-4)"/>

  <!-- Right: Comparison boxes -->
  <rect x="330" y="28" width="248" height="72" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.3"/>
  <text x="454" y="52" text-anchor="middle" font-family="serif" font-size="15" font-weight="bold" fill="#b91c1c">m_h = −m_e</text>
  <text x="454" y="73" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#7f1d1d">討論對象：價帶中的電子</text>
  <text x="454" y="90" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#7f1d1d">（在費米能階以下，曲率為負）</text>

  <rect x="330" y="114" width="248" height="72" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
  <text x="454" y="138" text-anchor="middle" font-family="serif" font-size="15" font-weight="bold" fill="#1d4ed8">m_h = m_e</text>
  <text x="454" y="159" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e3a8a">討論對象：導帶中的電子</text>
  <text x="454" y="176" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#1e3a8a">（在費米能階以上，曲率為正）</text>
</svg>`,
        },
      ],
      quiz: [
        {
          id: 'ch8-4-q10',
          question: '根據老師在板書方框內的補充，當我們說「m_h = −m_e」與「m_h = m_e」時，兩者的差別在於什麼？',
          options: [
            '前者只在室溫成立，後者只在 0 K 成立',
            '前者討論的是「價帶中的電子」，後者討論的是「導帶中的電子」',
            '前者適用於金屬，後者適用於絕緣體',
            '前者是實驗誤測，課本印刷錯誤',
          ],
          answerIndex: 1,
          explanation:
            '價帶電子位於費米能階以下，該處曲率 d²E/dk² < 0，有效質量為負（故與正電洞質量寫成 m_h = −m_e）；導帶電子位於費米能階以上，曲率 d²E/dk² > 0，有效質量為正（在對稱拋物線下與電洞質量相等，寫成 m_h = m_e）。',
        },
        {
          id: 'ch8-4-q11',
          question: '關於能帶色散曲線曲率與有效質量正負號的判斷，下列何者正確？',
          options: [
            '價帶頂部開口向下，d²E/dk² < 0，該處電子具有負有效質量',
            '導帶底部開口向上，d²E/dk² < 0，該處電子具有負有效質量',
            '價帶頂部開口向上，d²E/dk² > 0，該處電子具有正有效質量',
            '有效質量的正負號與 d²E/dk² 無關',
          ],
          answerIndex: 0,
          explanation:
            '由 1/m* = (1/ħ²)(d²E/dk²) 可知，有效質量正負號由二次微分決定。價帶頂部向下凹，d²E/dk² < 0，故價帶頂電子有效質量為負。',
        },
      ],
    },
    {
      id: 'ch8-4-s5',
      title: '本質遷移率（Eq. 48）與半導體電導率（Eq. 49）',
      timestampStart: '41:30',
      timestampEnd: '50:38',
      plainExplanation: [
        '本集最後一個主題是**本質遷移率（intrinsic mobility）**。老師特別提醒：**mobility（遷移率）**這個物理量幾乎只出現在半導體物理裡，討論金屬時很少用到。顧名思義，它描述的是**載子有多容易移動（how mobile the carriers are）**——例如導帶電子就很靈活，能到處跑。',
        '開始寫公式前，先防範**兩個超容易混淆的符號**：\n1. 遷移率也用希臘字母 **$\\mu$**，但**一定會帶下標**（電子遷移率 $\\mu_e$、電洞遷移率 $\\mu_h$）；而沒有下標的 **$\\mu$** 是化學位能（chemical potential）。\n2. 為了避免與能量 $E$ 混淆，老師在板書上刻意用特殊花體符號 **$\\mathcal{E}$** 來表示**電場（electric field）**。',
        '於是我們寫下 **Eq. (48)**：遷移率等於載子的速度絕對值 $|v_{e,h}|$ 除以施加的電場 $\\mathcal{E}$。因為分子加了絕對值符號，**不論電子還是電洞，遷移率 $\\mu_{e,h}$ 永遠是正值（always positive）**。在實務上，高科技半導體公司天天都在做這件事：通電流在材料兩端建立電場 $\\mathcal{E}$，量測電子與電洞的漂移速度（群速度）$v_{e,h}$，兩者一除就得到遷移率。',
        '最後，把這個概念連回**第六章 Eq. (43)**（金屬自由電子氣的電導率）。在第六章的金屬模型中，**只有電子一種載子**，所以電導率只有一項；但到了半導體世界，**電子與電洞都能貢獻電流**！因此半導體的電導率 **Eq. (49)** 是兩項相加：$\\sigma = n e \\mu_e + p e \\mu_h$。',
        '不過老師幽默地補了一句：雖然半導體有「兩項」貢獻，但它的電導率**依然遠低於金屬**（否則就不叫做半導體了！）。說完便宣布下課休息十分鐘，預告休息後很快就能把本學期課程圓滿收尾。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: 'Eq. (48) 電子與電洞的遷移率定義',
          latex: '\\mu_{e,h} = \\frac{|v_{e,h}|}{\\mathcal{E}} \\qquad \\text{--- (48)}',
        },
        {
          type: 'note',
          label: '符號區分與物理意義',
          text: '- $\\mathcal{E}$：**電場（electric field）**（板書採特殊花體符號，避免與能量 $E$ 混淆）。\n- $\\mu_e, \\mu_h$：**電子／電洞遷移率**（有下標，且因分子取絕對值而**恆為正值**）。\n- $\\mu$（無下標）：化學位能（chemical potential），兩者切勿混淆。',
        },
        {
          type: 'equation',
          label: 'Eq. (49) 半導體電導率（對照 Ch6 Eq. 43）',
          latex: '\\sigma = n e \\mu_e + p e \\mu_h \\qquad \\text{--- (49)}',
        },
        {
          type: 'diagram',
          label: '導電機制對照：金屬自由電子氣（單載子） vs. 半導體（電子 + 電洞雙載子）',
          svg: `<svg viewBox="0 0 600 185" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:600px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-84-5-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-84-5-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="arr-84-5-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Left box: Metal -->
  <rect x="20" y="18" width="265" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="152" y="42" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">金屬（Ch6 Eq. 43）</text>
  <text x="152" y="62" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">僅有一種載子（自由電子）</text>
  <line x1="65" y1="86" x2="235" y2="86" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-84-5-g)"/>
  <text x="242" y="90" font-family="serif" font-style="italic" font-size="12" fill="#334155">ℰ</text>
  <circle cx="170" cy="116" r="7" fill="#2563eb"/>
  <line x1="160" y1="116" x2="105" y2="116" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-84-5-b)"/>
  <text x="98" y="120" text-anchor="end" font-family="sans-serif" font-size="11" font-weight="bold" fill="#2563eb">v_e</text>
  <text x="152" y="150" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a">只有電子一項貢獻（但 σ 很大）</text>

  <!-- Right box: Semiconductor -->
  <rect x="315" y="18" width="265" height="148" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/>
  <text x="447" y="42" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1d4ed8">半導體（Ch8 Eq. 49）</text>
  <text x="447" y="62" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e3a8a">雙載子：電子 + 電洞</text>
  <line x1="360" y1="82" x2="530" y2="82" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-84-5-g)"/>
  <text x="537" y="86" font-family="serif" font-style="italic" font-size="12" fill="#334155">ℰ</text>
  <circle cx="485" cy="105" r="6.5" fill="#2563eb"/>
  <line x1="475" y1="105" x2="425" y2="105" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-84-5-b)"/>
  <text x="418" y="109" text-anchor="end" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#2563eb">e⁻ (μ_e)</text>
  <circle cx="410" cy="128" r="6.5" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="420" y1="128" x2="470" y2="128" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-84-5-r)"/>
  <text x="477" y="132" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">hole (μ_h)</text>
  <text x="447" y="154" text-anchor="middle" font-family="serif" font-size="13" font-weight="bold" fill="#1d4ed8">σ = n e μ_e + p e μ_h</text>
</svg>`,
        },
      ],
      quiz: [
        {
          id: 'ch8-4-q12',
          question: '根據 Eq. (48) 遷移率定義 μ_{e,h} = |v_{e,h}| / ℰ，電子遷移率 μ_e 與電洞遷移率 μ_h 的正負號為何？',
          options: [
            'μ_e 為負，μ_h 為正',
            'μ_e 為正，μ_h 為負',
            '兩者恆為正值',
            '兩者恆為負值',
          ],
          answerIndex: 2,
          explanation:
            '公式分子對速度取了絕對值 |v_{e,h}|，分母電場大小 ℰ 為正，因此無論電子或電洞，遷移率 μ_{e,h} 永遠是正值。',
        },
        {
          id: 'ch8-4-q13',
          question: '本集板書中特別用兩種方式避免符號混淆，下列配對何者正確？',
          options: [
            'μ（無下標）代表遷移率；ℰ 代表化學位能',
            'μ_{e,h}（有下標）代表遷移率；花體 ℰ 代表電場（避免與能量 E 混淆）',
            'μ_e 代表能量；E 代表電場',
            'μ 與 ℰ 在本集中都代表費米能階',
          ],
          answerIndex: 1,
          explanation:
            '老師特別提醒：μ 無下標是化學位能，帶下標 μ_e / μ_h 才是電子／電洞遷移率；花體 ℰ 代表電場，避免與能量 E 混淆。',
        },
        {
          id: 'ch8-4-q14',
          question: '比較半導體電導率 Eq. (49) σ = n e μ_e + p e μ_h 與第六章自由電子氣電導率 Eq. (43)，下列哪一項敘述正確？',
          options: [
            '因為半導體有兩項相加，所以室溫下半導體的電導率比銅等金屬還高',
            '金屬只有電子一種載子，而半導體有電子與電洞兩種載子貢獻，但半導體總電導率仍遠低於金屬',
            '半導體的電洞不帶電，因此 p e μ_h 等於 0',
            '在 Eq. (49) 中 μ_e 與 μ_h 代表化學位能',
          ],
          answerIndex: 1,
          explanation:
            '第六章金屬只有自由電子單一載子，故只有一項；半導體同時有電子與電洞參與導電，所以 Eq. (49) 有兩項相加，但由於載子濃度遠低於金屬，整體電導率仍遠低於金屬。',
        },
      ],
    },
  ],
};
