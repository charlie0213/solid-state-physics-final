export default {
  id: 'ch8-3',
  code: 'CH8-3',
  chapter: 8,
  title: '本質載子濃度：電子與電洞濃度推導與 np 乘積',
  date: '2026-12-17',
  duration: '51:22',
  youtubeId: 'strOd_jBJ7k',
  youtubeUrl: 'https://www.youtube.com/watch?v=strOd_jBJ7k',
  overview:
    '本集承接上一堂的有效質量公式 $1/m^* = (1/\\hbar^2)(d^2\\varepsilon/dk^2)$（Eq. 28），先解開課本為何寫下 $m_e = -m_h$ 的疑問：在忽略其他鄰近電子、僅考慮單電子或單電洞的近似下，導帶底與價帶頂曲率大小相等但正負號相反。接著正式進入「本質半導體（intrinsic semiconductor）」的載子濃度計算：由費米–狄拉克分佈在 $E - \\mu \\gg k_B T$ 條件下的指數近似（Eq. 35）、導帶拋物線色散（Eq. 36）與三維狀態密度（Eq. 37）出發，組裝出導帶電子濃度積分（Eq. 38），並引入 Gamma 函數 $\\Gamma(3/2) = \\sqrt{\\pi}/2$ 與變數變換技巧得出 $n$ 的解析解（Eq. 39）。後半堂以完全鏡像對稱的方式，從電洞佔據機率 $f_h(E) = 1 - f_e(E)$（Eq. 40）與價帶電洞狀態密度（Eq. 41）算出電洞濃度 $p$（Eq. 42，老師特別勘誤課本指數處必為 $E_v$）。最後將 Eq. (39) 與 Eq. (42) 相乘，消去化學位能 $\\mu$ 得到關鍵的 $n\\cdot p$ 乘積關係式（Eq. 43），並預告下週一學期最後一堂課將探討其物理意義。',
  examHighlights: [
    {
      tag: '觀念釐清',
      title: '課本為何寫 m_e = −m_h（單粒子近似與符號約定）',
      detail:
        '在導帶底部 d²ε/dk² > 0 對應正有效質量（記為 m_e），價帶頂部 d²ε/dk² < 0 對應負有效質量（記為 m_h）。課本作者寫 m_e = −m_h 是因為忽略了其他所有電子（假設空間中只有孤立的一顆電子或一個電洞），此時兩者絕對值相等，負號用來標示一正一負的差異。',
      timestamp: '06:13',
      seconds: 373,
    },
    {
      tag: '核心假設',
      title: 'E − μ ≫ k_B T 與 μ ≈ E_F 的適用條件',
      detail:
        '在室溫或一般關心溫度下，因半導體存在能隙，導帶電子能量遠高於化學位能 μ（此溫度區間可安全視 μ = E_F），故 E − μ ≫ k_B T。這使費米–狄拉克分佈可近似為極小的指數函數 exp[(μ − E)/k_B T]（Eq. 35），物理意義是導帶中出現電子的機率非常低。',
      timestamp: '12:08',
      seconds: 728,
    },
    {
      tag: '必會推導',
      title: '狀態密度 D(E) 不必死背，但要會推導（Ch6 Eq. 20）',
      detail:
        '老師明確提醒：三維自由電子狀態密度 D(E) = (V/2π²)(2m/ħ²)^(3/2)√E（第六章 Eq. 20）不要求死背，但考試必須會從頭推導。轉換到半導體導帶單一電子的濃度計算時，需移除體積 V、將 m 換為 m_e，並將能量起算點改為導帶底 E_c（Eq. 37）。',
      timestamp: '24:52',
      seconds: 1492,
    },
    {
      tag: '作業必練',
      title: '作業：使用 Gamma 函數完成 Eq. (38) → Eq. (39) 與 Eq. (41) → Eq. (42)',
      detail:
        '老師交代本章課後作業：必須自行利用 Gamma 函數 Γ(s) = ∫₀^∞ u^(s−1) e^(−u) du 與 Γ(3/2) = √π/2，搭配變數變換將積分下限從 E_c 移到 0（並補上指數的 −E_c 補償項與 k_B T 因子），完整推導出導帶電子濃度 Eq. (39) 以及價帶電洞濃度 Eq. (42)。',
      timestamp: '35:45',
      seconds: 2145,
    },
    {
      tag: '課本勘誤',
      title: '重要勘誤：Kittel 課本 Eq. (42) 印刷錯誤，指數應為 E_v',
      detail:
        '老師特別提醒學生檢查手中課本：Eq. (42) 電洞濃度 p 的指數部分印錯了！正確必須是價帶頂能量 E_v（valence band edge），也就是 exp[(E_v − μ)/k_B T]。',
      timestamp: '49:01',
      seconds: 2941,
    },
    {
      tag: '課程進度',
      title: '下週一為本學期最後一堂課：講解 Eq. (43) 物理意義',
      detail:
        '老師預告下週一（學期最後一堂課）會正式討論本集最後推導出的 Eq. (43)：n·p = 4(k_B T / 2πħ²)³ (m_e m_h)^(3/2) exp(−E_g / k_B T) 的物理意義（並搭配作業檢視 Eq. 39 與 Eq. 42 的推導）。',
      timestamp: '40:06',
      seconds: 2406,
    },
  ],
  sections: [
    {
      id: 'ch8-3-s1',
      title: '複習有效質量 Eq. (28)：解開 m_e = −m_h 的疑問',
      timestampStart: '00:32',
      timestampEnd: '07:46',
      plainExplanation: [
        '上堂課結束時，我們推導出有效質量（effective mass）的核心公式 Eq. (28)：$1/m^*$ 正比於能帶色散關係 $\\varepsilon(k)$ 對波向量 $k$ 的**二次微分（曲率）**。',
        '若我們畫出一組典型的直接能隙拋物線能帶（上方開口向上的導帶、下方開口向下的價帶），立刻會看到兩種截然不同的情況：在**導帶底部（bottom of a conduction band）**，曲線向上凹，二次微分為正（$d^2\\varepsilon/dk^2 > 0$），對應**正的有效質量**，記為電子質量 $m_e$；相反地，在**價帶頂部（top of a valence band）**，曲線向下凹，二次微分為負（$d^2\\varepsilon/dk^2 < 0$），對應**負的有效質量**，記為電洞質量 $m_h$。',
        '想像原本待在價帶頂部的一顆電子吸收能量跳到導帶底部，上方多出了一顆電子（質量 $m_e > 0$），下方則留下一個「缺少電子」的空位，這就是**電洞（hole）**。',
        '老師接著解開了自己前幾堂對課本寫法 $m_e = -m_h$ 的疑問：為什麼作者敢把電子與電洞的質量寫成只差一個負號？關鍵在於作者做了**孤立單粒子近似**——忽略周遭所有其他電子，假設這個空間中只有那一顆電子或那一個電洞（沒有鄰居）。在這個高度簡化的對稱拋物線模型下，兩處能帶曲率的**絕對值相等**，但導帶底為正、價帶頂為負，因此若想寫成等式，就必須補上一個負號：$m_e = -m_h$。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: 'Eq. (28) 有效質量公式（回顧）',
          latex: '\\frac{1}{m^*} = \\frac{1}{\\hbar^2}\\frac{d^2\\varepsilon}{dk^2}',
        },
        {
          type: 'diagram',
          label: '板書重繪：導帶底（正有效質量）與價帶頂（負有效質量）與電子躍遷',
          svg: `<svg viewBox="0 0 600 225" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:600px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-83-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="arr-83-1-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="70" y1="125" x2="350" y2="125" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-83-1)"/>
  <line x1="210" y1="205" x2="210" y2="20" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-83-1)"/>
  <text x="358" y="129" font-family="serif" font-style="italic" font-size="14" fill="#0f172a">k</text>
  <text x="210" y="14" text-anchor="middle" font-family="serif" font-style="italic" font-size="14" fill="#0f172a">ε</text>

  <!-- Chemical potential dashed line -->
  <line x1="90" y1="112" x2="330" y2="112" stroke="#64748b" stroke-width="1.2" stroke-dasharray="5 4"/>
  <text x="336" y="116" font-family="serif" font-style="italic" font-size="12" fill="#475569">μ</text>

  <!-- Conduction band -->
  <path d="M 110 38 Q 210 128 310 38" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <text x="316" y="42" font-family="sans-serif" font-size="12" font-weight="bold" fill="#2563eb">Conduction band (E_c)</text>

  <!-- Valence band -->
  <path d="M 110 198 Q 210 92 310 198" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <text x="316" y="196" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">Valence band (E_v)</text>

  <!-- Electron at CB bottom -->
  <circle cx="210" cy="83" r="6" fill="#2563eb"/>
  <text x="223" y="80" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#2563eb">e⁻ (m* &gt; 0 ⇒ m_e)</text>

  <!-- Hole at VB top -->
  <circle cx="210" cy="145" r="6" fill="#ffffff" stroke="#dc2626" stroke-width="2.2"/>
  <text x="223" y="150" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626">hole (m* &lt; 0 ⇒ m_h)</text>

  <!-- Excitation arrow -->
  <line x1="200" y1="138" x2="200" y2="91" stroke="#d97706" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#arr-83-1-amber)"/>
  <text x="155" y="118" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#b45309">躍遷</text>

  <!-- Summary box on right -->
  <rect x="405" y="68" width="175" height="90" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="492" y="92" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0f172a">孤立單粒子近似</text>
  <text x="492" y="114" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">忽略其他電子交互作用</text>
  <text x="492" y="138" text-anchor="middle" font-family="serif" font-size="16" font-weight="bold" fill="#b45309">mₑ = −mₕ</text>
</svg>`,
        },
        {
          type: 'note',
          label: '板書重點歸納',
          text: '**導帶底部（Near the bottom of a conduction band）**：$\\dfrac{d^2\\varepsilon}{dk^2} > 0 \\implies$ positive $m^* \\Rightarrow m_e$。\n**價帶頂部（Near the top of a valence band）**：$\\dfrac{d^2\\varepsilon}{dk^2} < 0 \\implies$ negative $m^* \\Rightarrow m_h$。\n兩者大小相等、符號相反時寫作 $m_e = -m_h$。',
        },
      ],
      quiz: [
        {
          id: 'ch8-3-q1',
          question: '根據 Eq. (28) 1/m* = (1/ħ²)(d²ε/dk²)，在導帶底部與價帶頂部附近，有效質量 m* 的正負號分別為何？',
          options: [
            '兩者皆為正',
            '導帶底部為正、價帶頂部為負',
            '導帶底部為負、價帶頂部為正',
            '兩者皆為負',
          ],
          answerIndex: 1,
          explanation:
            '導帶底部開口向上，$d^2\\varepsilon/dk^2 > 0$，故電子有效質量為正（$m_e^* > 0$）；價帶頂部開口向下，$d^2\\varepsilon/dk^2 < 0$，故**價帶電子**的有效質量為負（$m_v^* < 0$）。注意：在計算電洞濃度的 Eq. (41)–(42) 中，電洞有效質量定義為 $m_h = -m_v^* > 0$（恆為正，才能放進 $(2m_h)^{3/2}$ 開根號）。',
        },
        {
          id: 'ch8-3-q2',
          question: '老師說明課本作者為何能寫下 m_e = −m_h？背後做了哪項關鍵假設？',
          options: [
            '假設半導體處於絕對零度且沒有能隙',
            '忽略周遭所有其他電子（只看孤立單電子或單電洞），並以負號標示正負曲率差異',
            '假設電洞具有比電子大十倍的電荷',
            '假設能帶是完全平坦的直線',
          ],
          answerIndex: 1,
          explanation:
            '作者忽略所有鄰近電子，假設空間中只有一顆電子或一個電洞，此時兩者曲率絕對值相同，僅因一處為正曲率、一處為負曲率，故加上負號表示 m_e = −m_h。',
        },
        {
          id: 'ch8-3-q3',
          question: '當一顆原本位於價帶頂部的電子被激發躍遷到導帶底部時，在價帶頂部會發生什麼事？',
          options: [
            '留下一個質量為正、電荷為負的聲子',
            '留下一個缺少電子的空位，可視為產生一個電洞（hole）',
            '整個價帶的能量立刻歸零',
            '導帶底部的有效質量變成負值',
          ],
          answerIndex: 1,
          explanation:
            '電子跳升至導帶後，價帶頂部少了一顆電子，等效上就是創造（create）了一個電洞（hole）。',
        },
      ],
    },
    {
      id: 'ch8-3-s2',
      title: '本質半導體與費米–狄拉克分佈的指數近似（Eq. 35）',
      timestampStart: '07:46',
      timestampEnd: '16:48',
      plainExplanation: [
        '接下來正式進入**本質載子濃度（intrinsic carrier concentration）**的計算。所謂「本質（intrinsic）」半導體，就是**沒有任何雜質、沒有經過摻雜（no impurity, no doping）**的純淨半導體。我們想知道在給定溫度 $T$ 下，究竟有多少電子會熱激發到導帶中。',
        '開始推導前先統一三個重要定義：\n1. **$\\mu$**：化學位能（chemical potential）。回顧之前看過不同溫度下的費米–狄拉克分佈圖，在我們感興趣的一般溫度範圍內，可以安全地把 $\\mu$ 當作費米能階 $E_F$（$\\mu = E_F$）。\n2. **$E$**：導帶中某顆電子的能量。\n3. **溫度條件**：在室溫或室溫附近（regular temperature $T$），因為半導體存在能隙，導帶電子遠高於位於能隙中央附近的費米能階，因此滿足 **$E - \\mu \\gg k_B T$**。',
        '有了 $E - \\mu \\gg k_B T$，費米–狄拉克分佈 $f(E)$ 分母中的 $\\exp[(E - \\mu)/k_B T]$ 會非常龐大，遠大於旁邊的 $+1$。把 $+1$ 忽略後，就得到極為簡潔的指數近似式 Eq. (35)。',
        '老師提醒要立刻讀懂 Eq. (35) 的**物理直覺**：因為 $E - \\mu$ 遠大於 $k_B T$，所以 $\\mu - E$ 是一個極大的負數，使得 $\\exp[(\\mu - E)/k_B T]$ 非常趨近於零！這告訴我們：**純半導體中，電子跑到導帶的機率雖然不是零（並非不可能），但機率非常非常低。**',
      ],
      boardContent: [
        {
          type: 'note',
          label: '本質半導體與符號定義',
          text: '**本質半導體（Intrinsic Semiconductor）**：無雜質（no impurity）、無摻雜（no doping）的純半導體。\n- $\\mu$：化學位能（chemical potential），在關心溫度區間可視為 $\\mu = E_F$。\n- $E$：導帶中電子的能量。\n- 一般溫度 $T$（室溫附近）下，因能隙存在而滿足關鍵條件：$\\mathbf{E - \\mu \\gg k_B T}$。',
        },
        {
          type: 'derivation',
          label: '費米–狄拉克分佈的高能量尾部近似：Eq. (35)',
          steps: [
            {
              text: '從費米–狄拉克分佈（Fermi–Dirac distribution）的定義出發：',
              latex: 'f(E) = \\frac{1}{\\exp\\!\\left[(E - \\mu)/k_B T\\right] + 1}',
            },
            {
              text: '由於在導帶中 $E - \\mu \\gg k_B T$，指數項 $\\exp[(E - \\mu)/k_B T] \\gg 1$，因此分母中的 $+1$ 可以安全忽略：',
              latex: 'f(E) \\cong \\frac{1}{\\exp\\!\\left[(E - \\mu)/k_B T\\right]}',
            },
            {
              text: '將指數搬到分子並反轉正負號，得到 **Eq. (35)**（即波茲曼分佈形式）：',
              latex: 'f(E) \\cong \\exp\\!\\left[(\\mu - E)/k_B T\\right] \\qquad \\text{--- (35)}',
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'ch8-3-q4',
          question: '所謂「本質半導體（intrinsic semiconductor）」指的是什麼？',
          options: [
            '摻雜大量五價施體雜質的半導體',
            '沒有任何雜質與摻雜的純淨半導體',
            '能隙寬度大於 10 eV 的材料',
            '只在 0 K 才能導電的超導體',
          ],
          answerIndex: 1,
          explanation:
            'Intrinsic 表示材料本身純淨、沒有雜質（no impurity）也沒有摻雜（no doping），其中的載子完全來自熱激發。',
        },
        {
          id: 'ch8-3-q5',
          question: '在導帶電子濃度推導中，我們為何可以將費米–狄拉克分佈的「+1」忽略，得到 Eq. (35)？',
          options: [
            '因為室溫下 T → ∞，使得指數項等於 1',
            '因為存在能隙，導帶電子滿足 E − μ ≫ k_B T，使得 exp[(E − μ)/k_B T] ≫ 1',
            '因為費米能階剛好位於導帶內部',
            '因為電子的有效質量非常小',
          ],
          answerIndex: 1,
          explanation:
            '導帶底遠高於能隙中央附近的化學位能 μ，在一般溫度下 E − μ ≫ k_B T，因此分母指數項遠大於 1，可忽略常數 1 得到波茲曼尾端近似。',
        },
        {
          id: 'ch8-3-q6',
          question: '從 Eq. (35) f(E) ≅ exp[(μ − E)/k_B T] 可以直接看出什麼物理結論？',
          options: [
            '導帶裡完全不可能存在任何電子（機率嚴格為 0）',
            '幾乎所有電子都停留在導帶中',
            '電子位於導帶的機率非常小，但並非不可能（不為零）',
            '溫度升高時，電子位於導帶的機率會下降',
          ],
          answerIndex: 2,
          explanation:
            '由於 μ − E 為極大的負數，exp[(μ − E)/k_B T] 是一個極小但大於零的正數，代表熱激發電子在導帶的佔據機率很低，但並非完全為零。',
        },
      ],
    },
    {
      id: 'ch8-3-s3',
      title: '導帶能量色散（Eq. 36）、能帶分佈圖與狀態密度（Eq. 37）',
      timestampStart: '16:48',
      timestampEnd: '28:10',
      plainExplanation: [
        '有了佔據機率 $f(E)$ 之後，下一步需要**能量色散關係**與**狀態密度（density of states, DOS）**，才能算出實際有多少電子濃度。',
        '首先把導帶底的能量記為 **$E_c$（conduction band edge）**，價帶頂記為 **$E_v$（valence band edge）**，兩者之差就是能隙 $E_g = E_c - E_v$。若以導帶底 $E_c$ 作為能量起算點，一顆在導帶中、波向量為 $k$ 的電子總能量可寫成拋物線近似 **Eq. (36)**：$E_k = E_c + \\hbar^2 k^2 / (2m_e)$。',
        '把能帶水平線圖與費米–狄拉克分佈 $f(E)$ 並排放在一起看會更直覺：化學位能 $\\mu$ 位在 $E_c$ 與 $E_v$ 中間附近。在 $\\mu$ 下方（價帶區），佔據機率 $f(E)$ 幾乎等於 $1$（電子幾乎填滿）；過了 $\\mu$ 往上進入導帶區（$E \\ge E_c$），$f(E)$ 急劇掉到幾乎為零，只剩一條極細微的指數尾巴。',
        '接下來引用第六章 Eq. (20) 的三維自由電子狀態密度公式。**老師提醒：這個公式不用死背，但必須會推導！** 因為它原本描述的是體積 $V$ 內一堆自由電子、能量從 $0$ 起算的總狀態數；現在我們要改寫成**單位體積（把 $V$ 去掉）、質量換成導帶有效質量 $m_e$、且能量從導帶底 $E_c$ 起算**的電子狀態密度 $D_e(E)$，就得到 **Eq. (37)**。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: 'Eq. (36) 導帶電子的能量色散關係',
          latex: 'E_k = E_c + \\frac{\\hbar^2 k^2}{2 m_e} \\qquad \\text{--- (36)}',
        },
        {
          type: 'diagram',
          label: '板書重繪：半導體能帶（E_c, E_v, μ）與右側費米–狄拉克分佈 f(E) 對齊圖',
          svg: `<svg viewBox="0 0 600 245" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:600px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-83-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <pattern id="hatch-cb" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#93c5fd" stroke-width="2"/>
    </pattern>
    <pattern id="hatch-vb" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#fca5a5" stroke-width="2"/>
    </pattern>
  </defs>

  <!-- Left: Band diagram -->
  <line x1="90" y1="215" x2="90" y2="20" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-83-2)"/>
  <text x="90" y="14" text-anchor="middle" font-family="serif" font-style="italic" font-size="14" fill="#0f172a">E</text>

  <!-- Conduction band shaded region -->
  <rect x="92" y="34" width="135" height="50" fill="url(#hatch-cb)"/>
  <line x1="90" y1="84" x2="227" y2="84" stroke="#2563eb" stroke-width="2.5"/>
  <text x="234" y="88" font-family="serif" font-style="italic" font-size="13.5" font-weight="bold" fill="#2563eb">E_c</text>

  <!-- Valence band shaded region -->
  <rect x="92" y="144" width="135" height="60" fill="url(#hatch-vb)"/>
  <line x1="90" y1="144" x2="227" y2="144" stroke="#dc2626" stroke-width="2.5"/>
  <text x="234" y="148" font-family="serif" font-style="italic" font-size="13.5" font-weight="bold" fill="#dc2626">E_v</text>

  <!-- Chemical potential μ -->
  <line x1="84" y1="114" x2="430" y2="114" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4"/>
  <text x="72" y="118" text-anchor="end" font-family="serif" font-style="italic" font-size="14" font-weight="bold" fill="#334155">μ</text>

  <!-- Band gap label -->
  <line x1="275" y1="86" x2="275" y2="142" stroke="#d97706" stroke-width="1.6" marker-start="url(#arr-83-2)" marker-end="url(#arr-83-2)"/>
  <text x="283" y="109" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#b45309">E_c − E_v</text>
  <text x="283" y="126" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#b45309">= E_g</text>

  <!-- Right: f(E) curve (horizontal axis pointing left as drawn on board) -->
  <line x1="460" y1="215" x2="460" y2="20" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-83-2)"/>
  <text x="460" y="14" text-anchor="middle" font-family="serif" font-style="italic" font-size="14" fill="#0f172a">E</text>
  <!-- Horizontal axis pointing left from 0 to 1 -->
  <line x1="460" y1="205" x2="360" y2="205" stroke="#1e293b" stroke-width="1.5" marker-end="url(#arr-83-2)"/>
  <text x="368" y="224" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0f172a">1</text>
  <text x="460" y="224" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475569">0</text>
  <text x="415" y="182" text-anchor="middle" font-family="serif" font-style="italic" font-size="14" font-weight="bold" fill="#0f766e">f(E)</text>

  <!-- Fermi-Dirac smooth step curve (left=1 below μ, right=0 above μ) -->
  <path d="M 372 204 L 372 135 C 372 119 404 116 416 114 C 428 112 456 108 457 92 L 459 34" fill="none" stroke="#0f766e" stroke-width="2.6"/>

  <!-- Highlight negligible tail above E_c -->
  <text x="470" y="68" font-family="sans-serif" font-size="10.5" fill="#0f766e">導帶機率極小</text>
  <text x="470" y="82" font-family="sans-serif" font-size="10.5" fill="#64748b">exp[(μ−E)/k_B T]</text>
</svg>`,
        },
        {
          type: 'equation',
          label: '引用 Ch6 Eq. (20)：三維電子氣狀態密度',
          latex: 'D(E) = \\frac{V}{2\\pi^2}\\left(\\frac{2m}{\\hbar^2}\\right)^{3/2}\\sqrt{E} \\qquad \\text{--- (20) in Chap. 6}',
        },
        {
          type: 'equation',
          label: 'Eq. (37) 導帶電子之單位體積狀態密度（移除 V、改為 E − E_c 起算）',
          latex: 'D_e(E) = \\frac{1}{2\\pi^2}\\left(\\frac{2m_e}{\\hbar^2}\\right)^{3/2}(E - E_c)^{1/2} \\qquad \\text{--- (37)}',
        },
      ],
      quiz: [
        {
          id: 'ch8-3-q7',
          question: '從第六章自由電子的狀態密度 Eq. (20) 轉換成導帶電子單位體積狀態密度 Eq. (37) 時，做了哪些修改？',
          options: [
            '乘上體積 V，將 E 換為 E + E_c',
            '移除體積 V，將 m 換為有效質量 m_e，並將能量 E 改為從導帶底起算的 (E − E_c)',
            '將係數 1/(2π²) 改為 1/π²，其餘不變',
            '把 √E 改為 E²',
          ],
          answerIndex: 1,
          explanation:
            '要計算「濃度（單位體積數量）」需除掉 V，導帶電子用有效質量 m_e，且只有在 E ≥ E_c 才有導帶能態，能量起算點為 E − E_c。',
        },
        {
          id: 'ch8-3-q8',
          question: '對第六章的狀態密度公式 D(E)（Eq. 20），老師在課堂上有什麼要求？',
          options: [
            '只要背熟係數，不必理解推導',
            '不用死背公式，但要會推導出這個形式',
            '期末考完全不會用到狀態密度',
            '只有金屬章節才會用到，半導體不適用',
          ],
          answerIndex: 1,
          explanation:
            '老師原話提醒：「No need to memorize this equation, but you should know how to derive this equation.」',
        },
        {
          id: 'ch8-3-q9',
          question: '在導帶拋物線色散 Eq. (36) E_k = E_c + ħ²k²/(2m_e) 中，符號 E_c 的物理意義是什麼？',
          options: [
            '價帶最高點的能量',
            '導帶最低點（conduction band edge）的能量',
            '能隙寬度 E_g',
            '化學位能 μ',
          ],
          answerIndex: 1,
          explanation:
            'E_c 代表 conduction band edge（導帶底部邊緣）的能量，因此 E_k − E_c 即電子在導帶內多出的動能 ħ²k²/(2m_e)。',
        },
      ],
    },
    {
      id: 'ch8-3-s4',
      title: '導帶電子濃度積分（Eq. 38）與 Gamma 函數推導（Eq. 39）',
      timestampStart: '28:10',
      timestampEnd: '40:49',
      plainExplanation: [
        '現在我們把「單位體積能態數」$D_e(E)$ 與「佔據機率」$f(E)$ 乘起來，從導帶底 $E_c$ 一路積分到 $\\infty$，就得到導帶電子濃度 $n$。這套做法在第六章算電子氣比熱時已經用過。',
        '將 Eq. (35) 與 Eq. (37) 代入積分式，並把與積分變數 $E$ 無關的常數通通提到積分符號前面，得到 **Eq. (38)**。',
        '這裡最棘手的就是那個積分！我們要出動特殊函數——**Gamma 函數（Gamma function）**：$\\Gamma(s) = \\int_0^\\infty u^{s-1} e^{-u}\\,du$。觀察我們的被積函數裡有 $(E - E_c)^{1/2}$，對照 $u^{s-1}$ 立刻看出要選 **$s = 3/2$**（因為 $3/2 - 1 = 1/2$），而且課本直接提供已知值 **$\\Gamma(3/2) = \\sqrt{\\pi}/2$**。',
        '老師把「從 Eq. (38) 算到 Eq. (39)」留作**課後作業**，並在右側黑板點出關鍵的變數變換提示：$dE = d(E - E_c)$、設 $E - E_c = u$，這樣當下限 $E = E_c$ 時就會變成 $u = 0$（完美對齊 Gamma 函數下限！）。同時老師提醒：指數裡的 $-E/(k_B T)$ 也要同步改寫並**補償一個 $-E_c$ 項**到積分外面。下方助教已將完整不跳步的無因次化推導過程展開，方便對照作業核驗！',
      ],
      boardContent: [
        {
          type: 'equation',
          label: 'Eq. (38) 導帶電子濃度積分式',
          latex: 'n = \\int_{E_c}^{\\infty} D_e(E)\\,f(E)\\,dE = \\frac{1}{2\\pi^2}\\left(\\frac{2m_e}{\\hbar^2}\\right)^{3/2} \\exp\\!\\left(\\frac{\\mu}{k_B T}\\right) \\int_{E_c}^{\\infty} (E - E_c)^{1/2} \\exp\\!\\left(-\\frac{E}{k_B T}\\right) dE \\qquad \\text{--- (38)}',
        },
        {
          type: 'equation',
          label: 'Gamma 函數定義與 s = 3/2 特殊值',
          latex: '\\Gamma(s) = \\int_0^{\\infty} u^{s-1} e^{-u}\\,du, \\qquad \\Gamma\\!\\left(\\frac{3}{2}\\right) = \\frac{\\sqrt{\\pi}}{2}',
        },
        {
          type: 'derivation',
          label: '作業提示展開：從 Eq. (38) 推導至 Eq. (39)（完整無跳步）',
          steps: [
            {
              text: '採用板書提示平移能量原點（$E - E_c$），並除上 $k_B T$ 化為無因次變數 $u$：',
              latex: 'u = \\frac{E - E_c}{k_B T} \\implies E = E_c + u\\,k_B T, \\qquad dE = k_B T\\,du',
            },
            {
              text: '檢查積分上下限：當 $E = E_c$ 時 $u = 0$；當 $E \\to \\infty$ 時 $u \\to \\infty$。同時指數拆項補償出 $\\exp(-E_c/k_B T)$：',
              latex: '\\int_{E_c}^{\\infty} (E - E_c)^{1/2} \\exp\\!\\left(-\\frac{E}{k_B T}\\right) dE = \\exp\\!\\left(-\\frac{E_c}{k_B T}\\right) (k_B T)^{3/2} \\int_0^{\\infty} u^{1/2} e^{-u}\\,du',
            },
            {
              text: '對照 Gamma 函數（$s - 1 = 1/2 \\implies s = 3/2$），代入 $\\Gamma(3/2) = \\sqrt{\\pi}/2$：',
              latex: '\\int_0^{\\infty} u^{1/2} e^{-u}\\,du = \\Gamma\\!\\left(\\frac{3}{2}\\right) = \\frac{\\sqrt{\\pi}}{2}',
            },
            {
              text: '將前綴係數全部合併整理：',
              latex: '\\frac{1}{2\\pi^2}\\left(\\frac{2m_e}{\\hbar^2}\\right)^{3/2} (k_B T)^{3/2} \\frac{\\sqrt{\\pi}}{2} = \\frac{2^{3/2}}{4\\pi^{3/2}}\\left(\\frac{m_e k_B T}{\\hbar^2}\\right)^{3/2} = 2\\left(\\frac{m_e k_B T}{2\\pi\\hbar^2}\\right)^{3/2}',
            },
            {
              text: '合併補償項 $\\exp(-E_c/k_B T)$ 與原有的 $\\exp(\\mu/k_B T)$，得到最終結果 **Eq. (39)**：',
              latex: 'n = 2\\left(\\frac{m_e k_B T}{2\\pi\\hbar^2}\\right)^{3/2} \\exp\\!\\left[(\\mu - E_c)/k_B T\\right] \\qquad \\text{--- (39)}',
            },
          ],
        },
        {
          type: 'note',
          label: '係數驗算小提醒',
          text: '驗證 $\\frac{2^{3/2}}{4\\pi^{3/2}} = 2 \\cdot \\frac{1}{(2\\pi)^{3/2}}$：因為右側 $= \\frac{2}{2^{3/2}\\pi^{3/2}} = \\frac{1}{2^{1/2}\\pi^{3/2}}$；左側 $= \\frac{2^{3/2}}{2^2 \\pi^{3/2}} = \\frac{1}{2^{1/2}\\pi^{3/2}}$，完全一致！',
        },
      ],
      quiz: [
        {
          id: 'ch8-3-q10',
          question: '在從 Eq. (38) 推導 Eq. (39) 時，對照 Gamma 函數 Γ(s) = ∫₀^∞ u^(s−1) e^(−u) du，我們需要選擇哪一個 s 值？',
          options: [
            's = 1/2',
            's = 1',
            's = 3/2',
            's = 5/2',
          ],
          answerIndex: 2,
          explanation:
            '被積函數含有 (E − E_c)^(1/2)，對應 u^(s−1) 中的 s − 1 = 1/2，因此 s = 3/2，並使用已知值 Γ(3/2) = √π/2。',
        },
        {
          id: 'ch8-3-q11',
          question: '變數變換時將積分下限從 E_c 移到 0，必須在指數處補上哪個補償因子到積分符號外面？',
          options: [
            'exp(+E_c / k_B T)',
            'exp(−E_c / k_B T)',
            'exp(−E_v / k_B T)',
            'exp(−μ / k_B T)',
          ],
          answerIndex: 1,
          explanation:
            '將 E 寫成 E_c + (E − E_c) 時，exp(−E/k_B T) = exp(−E_c/k_B T)·exp[−(E−E_c)/k_B T]，因此外面會多出 exp(−E_c/k_B T)，與原本的 exp(μ/k_B T) 合成 exp[(μ − E_c)/k_B T]。',
        },
        {
          id: 'ch8-3-q12',
          question: '根據最終結果 Eq. (39)，導帶電子濃度 n 的前置因子對溫度 T 的相依關係是？',
          options: [
            '正比於 T^(1/2)',
            '正比於 T',
            '正比於 T^(3/2)',
            '與溫度 T 無關',
          ],
          answerIndex: 2,
          explanation:
            'Eq. (39) 為 n = 2(m_e k_B T / 2πħ²)^(3/2) exp[(μ − E_c)/k_B T]，前置因子（有效狀態密度 N_c）正比於 T^(3/2)。',
        },
      ],
    },
    {
      id: 'ch8-3-s5',
      title: '價帶電洞濃度：鏡像推導 Eq. (40)–(42) 與課本勘誤',
      timestampStart: '40:49',
      timestampEnd: '49:44',
      plainExplanation: [
        '半導體裡有兩種載子：除了導帶的電子（$n$），還有價帶的**電洞（hole，符號為 $p$）**。算出 $n$ 之後，算 $p$ 簡直像是照鏡子一樣對稱！',
        '首先定義**電洞的費米–狄拉克分佈 $f_h(E)$**：既然「缺少一顆電子」就是「產生一個電洞」，某個能階被電子佔據的機率 $f_e(E)$ 加上空著（有電洞）的機率 $f_h(E)$ 必然等於 $1$，即 $f_h(E) = 1 - f_e(E)$。在價帶中 $E \\le E_v < \\mu$，也就是 $\\mu - E \\gg k_B T$，通分化簡後就能得到 **Eq. (40)**：$f_h(E) \\cong \\exp[(E - \\mu)/k_B T]$。',
        '接著寫出價帶中單位體積的電洞狀態密度 **Eq. (41)**，與 Eq. (37) 幾乎完全相同，只把 $m_e$ 換成 $m_h$、把能量差 $(E - E_c)^{1/2}$ 反轉成 **$(E_v - E)^{1/2}$**（因為價帶能量是從最高點 $E_v$ 往下數）。',
        '把兩者乘起來從 $-\\infty$ 積分到價帶頂 $E_v$，同樣利用 Gamma 函數就能得到電洞濃度 **Eq. (42)**。老師特別叮嚀大家：**檢查手中的課本！Eq. (42) 印錯了，指數裡必須是價帶頂 $E_v$（valence band edge），即 $\\exp[(E_v - \\mu)/k_B T]$。** 這一段從 Eq. (41) 到 Eq. (42) 的推導一樣留作作業自己練習。',
      ],
      boardContent: [
        {
          type: 'derivation',
          label: 'Eq. (40) 電洞的費米–狄拉克分佈近似',
          steps: [
            {
              text: '由電洞定義「缺少一顆電子」，佔據機率互補：',
              latex: 'f_h(E) = 1 - f_e(E) = 1 - \\frac{1}{\\exp\\!\\left[(E - \\mu)/k_B T\\right] + 1}',
            },
            {
              text: '通分化簡，再將分子分母同除以 $\\exp[(E - \\mu)/k_B T]$：',
              latex: 'f_h(E) = \\frac{\\exp\\!\\left[(E - \\mu)/k_B T\\right]}{\\exp\\!\\left[(E - \\mu)/k_B T\\right] + 1} = \\frac{1}{1 + \\exp\\!\\left[(\\mu - E)/k_B T\\right]}',
            },
            {
              text: '在價帶內 $E \\le E_v < \\mu$，故 $\\mu - E \\gg k_B T$，分母的 $1$ 可忽略，得 **Eq. (40)**：',
              latex: 'f_h(E) \\cong \\exp\\!\\left[(E - \\mu)/k_B T\\right] \\qquad \\text{--- (40)}',
            },
          ],
        },
        {
          type: 'equation',
          label: 'Eq. (41) 價帶電洞之單位體積狀態密度',
          latex: 'D_h(E) = \\frac{1}{2\\pi^2}\\left(\\frac{2m_h}{\\hbar^2}\\right)^{3/2}(E_v - E)^{1/2} \\qquad \\text{--- (41)}',
        },
        {
          type: 'equation',
          label: 'Eq. (42) 價帶電洞濃度積分與結果（已依老師勘誤修正為 E_v）',
          latex: 'p = \\int_{-\\infty}^{E_v} D_h(E)\\,f_h(E)\\,dE = 2\\left(\\frac{m_h k_B T}{2\\pi\\hbar^2}\\right)^{3/2} \\exp\\!\\left[(E_v - \\mu)/k_B T\\right] \\qquad \\text{--- (42)}',
        },
        {
          type: 'note',
          label: '課本勘誤警告（49:01）',
          text: '老師特別在課堂指出：若你手邊的課本在 Eq. (42) 指數部分印的不是 $E_v$，那是**印刷錯誤**！正確公式必須是價帶頂能量 $E_v$：$\\exp[(E_v - \\mu)/k_B T]$。',
        },
      ],
      quiz: [
        {
          id: 'ch8-3-q13',
          question: '電洞的費米–狄拉克分佈 f_h(E) 與電子分佈 f_e(E) 之間滿足什麼關係？',
          options: [
            'f_h(E) = f_e(E)',
            'f_h(E) = 1 − f_e(E)',
            'f_h(E) = 1 / f_e(E)',
            'f_h(E) = −f_e(E)',
          ],
          answerIndex: 1,
          explanation:
            '缺少一顆電子即產生一個電洞，因此同一個能態「有電子」與「有電洞」的機率加起來必為 1，故 f_h(E) = 1 − f_e(E)。',
        },
        {
          id: 'ch8-3-q14',
          question: '老師特別提醒課本在 Eq. (42) 有印刷錯誤，正確的指數部分應該是什麼？',
          options: [
            'exp[(μ − E_c) / k_B T]',
            'exp[(E_v − μ) / k_B T]',
            'exp[(E_c − μ) / k_B T]',
            'exp[(μ − E_v) / k_B T]',
          ],
          answerIndex: 1,
          explanation:
            '電洞位於價帶（E ≤ E_v < μ），所以 E_v − μ 為負值，指數必須是 exp[(E_v − μ)/k_B T]，使電洞濃度隨溫度升高而增加。',
        },
        {
          id: 'ch8-3-q15',
          question: '計算價帶電洞濃度 p 時，積分的上下限為何？',
          options: [
            '從 E_c 積到 ∞',
            '從 E_v 積到 E_c',
            '從 −∞ 積到 E_v',
            '從 0 積到 ∞',
          ],
          answerIndex: 2,
          explanation:
            '價帶的能量位於 E_v 以下，因此必須從 −∞ 積分至價帶頂 E_v。',
        },
      ],
    },
    {
      id: 'ch8-3-s6',
      title: '載子濃度乘積 n·p（Eq. 43）與互動模擬探索',
      timestampStart: '49:44',
      timestampEnd: '51:22',
      plainExplanation: [
        '來到本集最漂亮的收尾：我們手上有導帶電子濃度 **Eq. (39)** 和價帶電洞濃度 **Eq. (42)**，現在直接把它們**相乘**計算 $n \\cdot p$！',
        '你看指數的部分會發生什麼神奇的事：$(\\mu - E_c) + (E_v - \\mu) = -(E_c - E_v) = -E_g$！**原本很難直接知道確切位置的化學位能 $\\mu$，竟然完美地消掉了！** 前置因子則乘出 $2 \\times 2 = 4$、$(k_B T / 2\\pi\\hbar^2)^3$ 以及 $(m_e m_h)^{3/2}$，這就是 **Eq. (43)**。',
        '老師在最後預告：Eq. (43) 的計算非常直觀，我們將在**下週一（學期最後一堂課）**深入探討它的物理意義（這正是半導體物理中最著名的**質量作用定律 Law of Mass Action**：$np = n_i^2$ 僅取決於材料能隙 $E_g$、有效質量與溫度 $T$，而與摻雜或 $\\mu$ 無關）。',
        '先透過下方的互動模擬器，動手調整溫度 $T$、能隙 $E_g$ 與摻雜濃度，親眼看看載子濃度 $n, p$ 與費米能階 $\\mu$ 的連動關係！',
      ],
      boardContent: [
        {
          type: 'derivation',
          label: 'Eq. (43) 電子與電洞濃度乘積推導',
          steps: [
            {
              text: '將 Eq. (39) 與 Eq. (42) 直接相乘：',
              latex: 'n\\cdot p = \\left[2\\left(\\frac{m_e k_B T}{2\\pi\\hbar^2}\\right)^{3/2} e^{(\\mu - E_c)/k_B T}\\right] \\cdot \\left[2\\left(\\frac{m_h k_B T}{2\\pi\\hbar^2}\\right)^{3/2} e^{(E_v - \\mu)/k_B T}\\right]',
            },
            {
              text: '合併指數，化學位能 $\\mu$ 正負抵消，並代入能隙定義 $E_g = E_c - E_v$：',
              latex: 'n\\cdot p = 4\\left(\\frac{k_B T}{2\\pi\\hbar^2}\\right)^3 (m_e\\cdot m_h)^{3/2} \\cdot \\exp\\!\\left(-\\frac{E_g}{k_B T}\\right) \\qquad \\text{--- (43)}',
            },
          ],
        },
        {
          type: 'interactive',
          widget: 'semiconductor-doping',
        },
      ],
      quiz: [
        {
          id: 'ch8-3-q16',
          question: '將 Eq. (39) 與 Eq. (42) 相乘得到 Eq. (43) 時，哪一個物理量在指數中被完全消掉了？',
          options: [
            '溫度 T',
            '能隙 E_g',
            '化學位能 μ',
            '波茲曼常數 k_B',
          ],
          answerIndex: 2,
          explanation:
            '指數相加為 (μ − E_c) + (E_v − μ) = −(E_c − E_v) = −E_g，因此 μ 完全抵消。',
        },
        {
          id: 'ch8-3-q17',
          question: '在 Eq. (43) n·p = 4(k_B T / 2πħ²)³ (m_e m_h)^(3/2) exp(−E_g / k_B T) 中，若保持溫度 T 不變，換成能隙 E_g 較大的半導體，n·p 會如何變化？',
          options: [
            '指數級增加',
            '指數級大幅下降',
            '線性增加',
            '完全不變',
          ],
          answerIndex: 1,
          explanation:
            '因為指數為 −E_g / (k_B T)，能隙越大，電子越難熱激發跨越能隙，n·p 乘積會呈指數級大幅下降。',
        },
        {
          id: 'ch8-3-q18',
          question: 'Eq. (43) 中前置因子 (k_B T / 2πħ²) 的次方數是多少？(m_e m_h) 的次方數又是多少？',
          options: [
            '3/2 與 3/2',
            '3 與 3/2',
            '3 與 3',
            '2 與 1',
          ],
          answerIndex: 1,
          explanation:
            'n 與 p 各自帶有 (k_B T / 2πħ²)^(3/2)，相乘後變成 3 次方；而 m_e^(3/2) 與 m_h^(3/2) 則合併為 (m_e m_h)^(3/2)。',
        },
      ],
    },
  ],
};
