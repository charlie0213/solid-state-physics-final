export default {
  id: 'ch7-4',
  code: 'CH7-4',
  chapter: 7,
  title: 'Kronig–Penney 模型求解、Delta 函數極限與能帶軌域數',
  date: '2026-12-07',
  duration: '49:27',
  youtubeId: 'Tp-BUWuH_jk',
  youtubeUrl: 'https://www.youtube.com/watch?v=Tp-BUWuH_jk',
  overview:
    '本集完成第七章最繁瑣但也最經典的 Kronig–Penney 模型推導：首先利用 Bloch 定理（Eq. 16）與波函數 $\\psi$、一階導數 $d\\psi/dx$ 在 $x=0$ 與 $x=a$ 的連續邊界條件，列出決定係數 $A, B, C, D$ 的四條齊次方程式（Eq. 17–20），並寫出非平凡解存在的行列式條件（Eq. 21a）。接著引入週期 Delta 函數極限（$b \\to 0,\\ U_0 \\to \\infty,\\ Q^2 ba/2 = P$），將繁瑣的雙曲函數簡化為著名的 Kronig–Penney 方程式（Eq. 21b）。隨後以 $P = 3\\pi/2$ 為例，用圖解法（Fig. 5）判斷允許能帶與禁帶，並親自數值計算 $k=0$ 處的最低能量 $E_{\\min} \\approx 0.51\\,(\\hbar^2\\pi^2/2ma^2)$，同時對比 Extended Zone 與 Reduced Zone 兩種能帶畫法。最後探討「單一能帶中有多少個軌域」，從偶數 $N$ 個原胞的允許波向量（Eq. 53）出發，特別點出區邊界 $\\pm\\pi/a$ 不可重複計數，計入自旋後得出每個能帶有 $2N$ 個獨立軌域的核心結論。',
  examHighlights: [
    {
      tag: '研究所必考',
      title: '波函數的邊界連續條件（推甄口試／筆試經典題）',
      detail: '老師特別強調，決定常數 A, B, C, D 的條件是「波函數 ψ 與其一階導數 dψ/dx 在邊界（x = 0 與 x = a）必須連續」，這是研究所入學考與推甄面試非常愛問的基礎觀念。',
      timestamp: '01:37',
      seconds: 97,
    },
    {
      tag: '易錯提醒',
      title: '抄筆記務必區分大寫 K 與小寫 k',
      detail: '在 Eq. (19)–(20) 同時出現大寫 K（位能井內的波數，滿足 E = ℏ²K²/2m）與小寫 k（Bloch 波向量，決定相位因子 exp(ik(a+b))），兩者物理意義完全不同，千萬不要混淆。',
      timestamp: '06:11',
      seconds: 371,
    },
    {
      tag: '考試範圍提示',
      title: '不必死背 Eq. (21a)，重點是理解「解析解／存在條件」',
      detail: '老師明確說明不會考默寫 Eq. (21a)，推導過程可善用 AI 幫忙解 4×4 行列式。真正要懂的是：它不像一般聯立方程給出 A = ?, B = ?，而是當等式左右相等（行列式為零）時才有非零解。',
      timestamp: '11:52',
      seconds: 712,
    },
    {
      tag: '必考推導',
      title: '週期 Delta 函數極限下的簡化條件與 Eq. (21b)',
      detail: 'b → 0、U₀ → ∞ 時，滿足 Q ≫ K 且 Qb ≪ 1，因此 sinh(Qb) ≈ Qb、cosh(Qb) ≈ 1，定義有限常數 P ≡ Q²ba/2，可推得 (P/Ka)sin(Ka) + cos(Ka) = cos(ka)。',
      timestamp: '17:36',
      seconds: 1056,
    },
    {
      tag: '數值計算重點',
      title: 'k = 0 時最低能量不等於零（P = 3π/2 得 E_min ≈ 0.51 單位）',
      detail: '因為晶體中有週期位能障，第一能帶在 ka = 0（cos(ka) = 1）處解得 Ka ≈ 2.25，換算為 Fig. 6 縱軸單位 ℏ²π²/(2ma²) 後為 (2.25/π)² ≈ 0.51。',
      timestamp: '30:24',
      seconds: 1824,
    },
    {
      tag: '易錯陷阱',
      title: '區邊界 k = +π/a 與 −π/a 為同一軌域，不可重複計算',
      detail: '在偶數 N 個原胞組成的一維晶體中，允許 k 值為 0, ±2π/L, ..., ±Nπ/L。區邊界 +Nπ/L = +π/a 算 1 個獨立軌域，−Nπ/L = −π/a 與其完全等價不可再算一次，因此空間軌域共 N 個；計入電子自旋（up / down）後每個能帶共有 2N 個獨立軌域。',
      timestamp: '46:06',
      seconds: 2766,
    },
  ],
  sections: [
    {
      id: 'ch7-4-s1',
      title: '邊界連續條件：從 Bloch 定理寫出 Eq. (17)–(20)',
      timestampStart: '00:00',
      timestampEnd: '08:53',
      plainExplanation: [
        '延續上一集（CH7-3）建立的 Kronig–Penney 一維週期方波位能模型，我們已經把單一週期拆成兩個區域：位能井區域 $0 < x < a$（$U = 0$）內是行進平面波 $\\psi = Ae^{iKx} + Be^{-iKx}$；位能障區域 $-b < x < 0$（$U = U_0$）內是指數型衰減／增長波 $\\psi = Ce^{Qx} + De^{-Qx}$。',
        '接下來的問題是：這四個待定常數 $A, B, C, D$ 不是隨便亂選的，它們必須由量子力學最基本的**邊界連續條件**來決定——**波函數 $\\psi$ 本身與它的一階導數 $\\frac{d\\psi}{dx}$ 在邊界 $x = 0$ 與 $x = a$ 都必須連續**。老師還特別停下來提醒：這是研究所筆試與推甄面試非常愛考的標準送分題，一定要反射性地答出來。',
        '在 $x = 0$ 處很直觀：直接把左右兩邊的波函數與一次微分代入 $x = 0$ 並令它們相等，馬上得到 Eq. (17) 與 Eq. (18)。',
        '在 $x = a$ 處則需要 **Bloch 定理（Eq. 16）**的幫忙：右側相鄰的位能障區間 $a < x < a+b$，可以透過把左側位能障 $-b < x < 0$ 的解乘上相位因子 $e^{ik(a+b)}$ 得到。因此當我們在邊界 $x = a$ 銜接時，左側位能井代入 $x = a$，而右側位能障對應到原本區間的起點 $x\' = a - (a+b) = -b$，再乘上 $e^{ik(a+b)}$，就得到 Eq. (19) 與 Eq. (20)。',
        '最後老師特別叮嚀：**大寫 $K$**（位能井內的波向量，由能量 $E = \\hbar^2 K^2 / 2m$ 決定）和 **小寫 $k$**（Bloch 波向量，出現在 $e^{ik(a+b)}$ 中）完全是不同的物理量，抄筆記時大小寫千萬別寫混！',
      ],
      boardContent: [
        {
          type: 'note',
          label: '前情提要：分段波函數與 Bloch 定理（板書 Eq. 12, 14, 15, 16）',
          text: '• 位能井區 $0 < x < a$（$U = 0$）：$\\psi = Ae^{iKx} + Be^{-iKx}$，其中 $E = \\frac{\\hbar^2 K^2}{2m}$。\n• 位能障區 $-b < x < 0$（$U = U_0$）：$\\psi = Ce^{Qx} + De^{-Qx}$，其中 $U_0 - E = \\frac{\\hbar^2 Q^2}{2m}$ (Eq. 15)。\n• **Bloch 定理 Eq. (16)**：$\\psi(a < x < a+b) = \\psi(-b < x < 0)\\, e^{ik(a+b)}$。',
        },
        {
          type: 'diagram',
          label: 'Kronig–Penney 週期方波位能與邊界連續位置示意圖',
          svg: `<svg viewBox="0 0 640 240" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-74-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="40" y1="175" x2="610" y2="175" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-74-1)"/>
  <line x1="210" y1="195" x2="210" y2="32" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-74-1)"/>
  <text x="616" y="180" font-family="serif" font-size="16" font-style="italic" fill="#0f172a">x</text>
  <text x="200" y="34" text-anchor="end" font-family="serif" font-size="15" font-style="italic" fill="#0f172a">U(x)</text>

  <!-- Potential barriers -->
  <rect x="120" y="75" width="90" height="100" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
  <rect x="400" y="75" width="90" height="100" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
  <line x1="40" y1="75" x2="120" y2="75" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/>
  <line x1="490" y1="175" x2="575" y2="175" stroke="#334155" stroke-width="1.8"/>

  <!-- U0 label -->
  <text x="165" y="128" text-anchor="middle" font-family="serif" font-size="14" font-weight="bold" fill="#0f172a">U₀</text>
  <text x="445" y="128" text-anchor="middle" font-family="serif" font-size="14" font-weight="bold" fill="#0f172a">U₀</text>
  <text x="305" y="160" text-anchor="middle" font-family="serif" font-size="13" fill="#2563eb">U = 0</text>

  <!-- Wavefunction labels -->
  <text x="165" y="60" text-anchor="middle" font-family="serif" font-size="12" fill="#334155">Ce^{Qx} + De^{-Qx}</text>
  <text x="305" y="102" text-anchor="middle" font-family="serif" font-size="12.5" fill="#2563eb">Ae^{iKx} + Be^{-iKx}</text>
  <text x="445" y="60" text-anchor="middle" font-family="serif" font-size="12" fill="#0f766e">ψ(−b&lt;x&lt;0)·e^{ik(a+b)}</text>

  <!-- x labels -->
  <text x="120" y="196" text-anchor="middle" font-family="serif" font-size="13" fill="#0f172a">−b</text>
  <text x="210" y="196" text-anchor="middle" font-family="serif" font-size="13" font-weight="bold" fill="#dc2626">0</text>
  <text x="400" y="196" text-anchor="middle" font-family="serif" font-size="13" font-weight="bold" fill="#dc2626">a</text>
  <text x="490" y="196" text-anchor="middle" font-family="serif" font-size="13" fill="#0f172a">a+b</text>

  <!-- Highlight boundary points -->
  <circle cx="210" cy="175" r="4" fill="#dc2626"/>
  <circle cx="400" cy="175" r="4" fill="#dc2626"/>
  <text x="210" y="218" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#dc2626">ψ, dψ/dx 連續</text>
  <text x="210" y="232" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#475569">Eq. (17), (18)</text>
  <text x="400" y="218" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#dc2626">ψ, dψ/dx 連續</text>
  <text x="400" y="232" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#475569">Eq. (19), (20)</text>

  <!-- Bloch arrow -->
  <path d="M 165 40 Q 305 12 445 40" fill="none" stroke="#0f766e" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arr-74-1)"/>
  <text x="305" y="22" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0f766e">Bloch 平移 × e^{ik(a+b)} (Eq. 16)</text>
</svg>`,
          caption: '一維週期方波位能的邊界銜接示意：紅點 x = 0 與 x = a 分別提供兩組連續條件（共 4 條方程式）。',
        },
        {
          type: 'equation',
          label: '在 x = 0 處：ψ 連續（Eq. 17）',
          latex: 'A + B = C + D \\qquad (17)',
          note: '將 x = 0 分別代入 Ae^{iKx} + Be^{-iKx} 與 Ce^{Qx} + De^{-Qx}。',
        },
        {
          type: 'equation',
          label: '在 x = 0 處：dψ/dx 連續（Eq. 18）',
          latex: 'iK(A - B) = Q(C - D) \\qquad (18)',
          note: '兩式各自對 x 微分一次後再代入 x = 0。',
        },
        {
          type: 'equation',
          label: '在 x = a 處，配合 Eq. (16)：ψ 連續（Eq. 19）',
          latex: 'Ae^{iKa} + Be^{-iKa} = \\left(Ce^{-Qb} + De^{Qb}\\right)e^{ik(a+b)} \\qquad (19)',
          note: '右側區間 a < x < a+b 在 x = a 時對應左側 −b < x < 0 的 x = −b，再乘上 Bloch 相位因子 e^{ik(a+b)}。',
        },
        {
          type: 'equation',
          label: '在 x = a 處，配合 Eq. (16)：dψ/dx 連續（Eq. 20）',
          latex: 'iK\\left(Ae^{iKa} - Be^{-iKa}\\right) = Q\\left(Ce^{-Qb} - De^{Qb}\\right)e^{ik(a+b)} \\qquad (20)',
          note: '注意等號左邊與指數上的大寫 K 與等號右邊相位的 Bloch 波向量小寫 k 不可混淆。',
        },
      ],
      teacherTips: [
        '推甄面試如果教授抽問「解 Schrödinger 方程式時波函數要滿足什麼條件？」請立刻回答：**$\\psi$ 與 $\\frac{d\\psi}{dx}$ 在邊界處連續**。',
        '寫 Eq. (19)–(20) 時，右邊括號裡是 $Ce^{-Qb} + De^{Qb}$（$x = -b$），不是 $Ce^{+Qb} + De^{-Qb}$，別把正負號代錯。',
      ],
      quiz: [
        {
          id: 'ch7-4-q1',
          question: '在 Kronig–Penney 模型中，決定四個常數 $A, B, C, D$ 的物理邊界條件為何？',
          options: [
            '波函數 $\\psi$ 及其一階導數 $d\\psi/dx$ 在 $x=0$ 與 $x=a$ 必須連續',
            '波函數 $\\psi$ 在 $x=0$ 與 $x=a$ 必須等於零',
            '只有波函數 $\\psi$ 需要連續，其導數可以不連續',
            '波函數的二階導數必須在所有地方等於零',
          ],
          answerIndex: 0,
          explanation: '位能障 $U_0$ 為有限值時，Schrödinger 方程式要求波函數 $\\psi$ 及其一階導數 $d\\psi/dx$ 在邊界 $x=0$ 與 $x=a$ 必須連續（B 是無限深位能井的條件，C、D 皆錯）。',
        },
        {
          id: 'ch7-4-q2',
          question: '推導 Eq. (19) 時，在 $x=a$ 處為何等號右邊出現 $Ce^{-Qb} + De^{Qb}$ 而不是 $Ce^{Qa} + De^{-Qa}$？',
          options: [
            '因為利用 Bloch 定理 Eq. (16)，$x=a$ 的右側區間對應左側 $-b < x < 0$ 中的 $x = -b$，再乘上 $e^{ik(a+b)}$',
            '因為作者假設 $a = -b$',
            '因為位能障中的波函數與位置無關',
            '因為 $e^{Qa}$ 在計算中被忽略',
          ],
          answerIndex: 0,
          explanation: '根據 Eq. (16)：$\\psi(a < x < a+b) = \\psi(-b < x < 0)\\,e^{ik(a+b)}$。從左側往右平移一個晶格週期 $a+b$，因此 $x=a$ 正好對應原區間的 $x\' = a - (a+b) = -b$。',
        },
        {
          id: 'ch7-4-q3',
          question: '關於 Eq. (19) 與 Eq. (20) 中的大寫 $K$ 與小寫 $k$，下列敘述何者正確？',
          options: [
            '大寫 $K$ 是位能井（$U=0$）內的波數（$E = \\hbar^2 K^2/2m$），小寫 $k$ 是 Bloch 波向量',
            '兩者只是字體大小不同，代表完全相同的物理量',
            '大寫 $K$ 是位能障內的衰減常數，小寫 $k$ 是晶格常數',
            '小寫 $k$ 只在 $U_0 = 0$ 時才存在',
          ],
          answerIndex: 0,
          explanation: '老師在 06:11 特別強調大寫 $K$ 與小寫 $k$ 絕不可混淆：$K$ 由粒子在位能井內的動能決定，$k$ 則是滿足週期平移對稱性的 Bloch 波向量（晶體動量）。位能障內的衰減常數則是 $Q$。',
        },
      ],
    },
    {
      id: 'ch7-4-s2',
      title: '聯立方程的解析解條件：Eq. (21a)',
      timestampStart: '08:53',
      timestampEnd: '13:52',
      plainExplanation: [
        '現在我們手上有四條獨立的齊次線性方程式 Eq. (17)–(20)，要解四個未知常數 $A, B, C, D$。代數上完全足夠，但老師笑稱連 Kittel 課本作者都直接寫 "it is tedious to solve"（算起來非常繁瑣），甚至建議同學可以試著把這四條方程式丟給 AI 解看看！',
        '比「怎麼硬算出 4×4 行列式」更重要的是理解**解的意義**。平常解聯立方程會得到 $A = \\dots, B = \\dots$ 這種具體數值（確定解）；但這四條方程右邊全部是零（齊次方程），如果要求有**非平凡解**（不是 $A=B=C=D=0$ 這種沒有電子存在的廢解），線性代數告訴我們：**係數矩陣的行列式（determinant）必須等於零**。',
        '展開這個 4×4 行列式並整理後，就得到著名的 **Eq. (21a)**。它並不是告訴你 $A, B, C, D$ 等於多少，而是給出一個**能量（透過 $K, Q$）與 Bloch 波向量 $k$ 必須滿足的解析關係式**。只有當 LHS = RHS 時，對應的波函數才真正存在。',
        '式中出現了雙曲正弦 $\\sinh(Qb)$（hyperbolic sine）與雙曲餘弦 $\\cosh(Qb)$（hyperbolic cosine）。老師幽默地說自己學生時代很少寫 $\\sinh$，提醒大家如果忘了定義，複習一下指數展開式即可。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: 'Eq. (17)–(20) 的非平凡解條件（板書 Eq. 21a）',
          latex: '\\frac{Q^2 - K^2}{2QK}\\sinh(Qb)\\sin(Ka) + \\cosh(Qb)\\cos(Ka) = \\cos k(a+b) \\qquad (21a)',
          note: '不必背誦、考試不考默寫。重點在於理解這是係數行列式為零得到的「色散關係／解析解存在條件」。',
        },
        {
          type: 'note',
          label: '雙曲函數定義小抄',
          text: '$$\\sinh(x) = \\frac{e^x - e^{-x}}{2}, \\qquad \\cosh(x) = \\frac{e^x + e^{-x}}{2}$$\n當 $x \\ll 1$ 時，利用泰勒展開式可得：$\\sinh(x) \\approx x$，$\\cosh(x) \\approx 1$（下一段會直接用到！）。',
        },
      ],
      teacherTips: [
        '不需要花時間背 Eq. (21a)，但要記住推導思路：四條齊次線性方程 $\\implies$ 係數行列式為 0 $\\implies$ 能量與 $k$ 的允許條件。',
        '老師提醒 AI 時代可以交給 AI 展開這類繁瑣行列式，但物理邊界條件與極限近似仍必須自己掌握。',
      ],
      quiz: [
        {
          id: 'ch7-4-q4',
          question: '為什麼我們能從四條齊次線性方程式 Eq. (17)–(20) 得到 Eq. (21a) 而不是直接解出 $A, B, C, D$ 的數值？',
          options: [
            '因為方程組為齊次（無常數項），要存在非零波函數解必須要求係數行列式為零，進而得到能量與 $k$ 的限制條件',
            '因為未知數有五個但只有四條方程式',
            '因為波函數必須歸一化為無限大',
            '因為 $\\sinh$ 與 $\\cosh$ 沒有數值解',
          ],
          answerIndex: 0,
          explanation: '線性代數中，齊次方程組 $\\mathbf{M}\\mathbf{x} = \\mathbf{0}$ 存在非平凡解（非全零解）的充要條件是 $\\det(\\mathbf{M}) = 0$。這就是老師強調的「不是確定解，而是 LHS = RHS 時才有解」。',
        },
        {
          id: 'ch7-4-q5',
          question: '當自變數 $x$ 極小（$x \\ll 1$）時，雙曲函數 $\\sinh(x)$ 與 $\\cosh(x)$ 的一階近似分別為何？',
          options: [
            '$\\sinh(x) \\approx x,\\ \\cosh(x) \\approx 1$',
            '$\\sinh(x) \\approx 1,\\ \\cosh(x) \\approx x$',
            '$\\sinh(x) \\approx x^2,\\ \\cosh(x) \\approx 0$',
            '$\\sinh(x) \\approx e^x,\\ \\cosh(x) \\approx e^{-x}$',
          ],
          answerIndex: 0,
          explanation: '由 $\\sinh(x) = \\frac{e^x - e^{-x}}{2} \\approx \\frac{(1+x)-(1-x)}{2} = x$，以及 $\\cosh(x) = \\frac{e^x + e^{-x}}{2} \\approx \\frac{(1+x)+(1-x)}{2} = 1$。',
        },
      ],
    },
    {
      id: 'ch7-4-s3',
      title: '週期 Delta 函數極限與簡化：從 Eq. (21a) 到 Eq. (21b)',
      timestampStart: '13:52',
      timestampEnd: '22:51',
      plainExplanation: [
        'Eq. (21a) 雖然是精確解，但裡面混雜了 $\\sinh(Qb)$、$\\cosh(Qb)$、$Q$、$K$、$a$、$b$，一眼看去很難消化背後的物理圖像。所以我們要做一個非常聰明的簡化：**把週期性的方波位能障，想像成一排極細、極高的「週期 Delta 函數」脈衝（periodic delta function）**。',
        '具體怎麼做？就是讓位能障的寬度 **$b \\to 0$**，同時高度 **$U_0 \\to \\infty$**，但是保持位能障的面積（強度）$U_0 b$ 為一個**有限常數**。這樣晶格週期 $a+b$ 就直接簡化成 $a$。',
        '老師叫大家自己動腦想一想：在這個極限下，為什麼會有 **$Q \\gg K$** 與 **$Qb \\ll 1$** 這兩個條件？其實很簡單：由 Eq. (15) 我們知道 $U_0 - E = \\frac{\\hbar^2 Q^2}{2m}$，當 $U_0 \\to \\infty$（而電子能量 $E = \\frac{\\hbar^2 K^2}{2m}$ 保持有限）時，$Q$ 必然遠大於 $K$（$Q \\gg K$）；又因為 $Q \\propto \\sqrt{U_0}$ 而 $U_0 b$ 保持有限，所以 $Qb \\propto \\frac{U_0 b}{\\sqrt{U_0}} \\to 0$，自然滿足 $Qb \\ll 1$！',
        '有了這兩個條件，Eq. (21a) 裡的複雜項就可以逐一簡化：$\\sinh(Qb) \\approx Qb$、$\\cosh(Qb) \\approx 1$、$\\frac{Q^2-K^2}{2QK} \\approx \\frac{Q}{2K}$、$\\cos k(a+b) \\approx \\cos(ka)$。',
        '把它們全部代回去，第一項會變成 $\\frac{Q^2 b}{2K}\\sin(Ka)$。為了讓括號前面變成無因次常數 $P$ 與無因次變數 $Ka$ 的比值，我們上下同乘一個 $a$，並定義有限常數 **$P \\equiv \\frac{Q^2 ba}{2}$**。如此一來，原本醜陋的 Eq. (21a) 瞬間脫胎換骨成清爽優美的 **Eq. (21b)**！',
      ],
      boardContent: [
        {
          type: 'note',
          label: '週期 Delta 函數極限條件',
          text: '令位能障寬度 $b \\to 0$、高度 $U_0 \\to \\infty$，且保持位能障面積（強度）$U_0 b$ 為有限常數：\n$$Q \\gg K \\qquad \\text{且} \\qquad Qb \\ll 1$$',
        },
        {
          type: 'diagram',
          label: '方波位能障 → 週期 Delta 函數極限示意圖',
          svg: `<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-74-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="arr-74-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Left: Square barriers -->
  <text x="145" y="24" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">有限方波位能障</text>
  <line x1="25" y1="125" x2="265" y2="125" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-74-2)"/>
  <rect x="60" y="70" width="32" height="55" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
  <rect x="135" y="70" width="32" height="55" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
  <rect x="210" y="70" width="32" height="55" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/>
  <text x="76" y="102" text-anchor="middle" font-family="serif" font-size="11" fill="#0f172a">U₀</text>
  <text x="76" y="142" text-anchor="middle" font-family="serif" font-size="12" fill="#334155">b</text>
  <text x="114" y="142" text-anchor="middle" font-family="serif" font-size="12" fill="#334155">a</text>

  <!-- Transition arrow -->
  <line x1="280" y1="90" x2="355" y2="90" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-74-blue)"/>
  <text x="318" y="72" text-anchor="middle" font-family="serif" font-size="11.5" font-weight="bold" fill="#2563eb">b → 0, U₀ → ∞</text>
  <text x="318" y="108" text-anchor="middle" font-family="serif" font-size="11" fill="#475569">Q²ba/2 = P (有限)</text>

  <!-- Right: Delta function spikes -->
  <text x="495" y="24" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">週期 Delta 函數陣列</text>
  <line x1="375" y1="125" x2="615" y2="125" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-74-2)"/>
  <line x1="420" y1="125" x2="420" y2="45" stroke="#dc2626" stroke-width="3" marker-end="url(#arr-74-2)"/>
  <line x1="495" y1="125" x2="495" y2="45" stroke="#dc2626" stroke-width="3" marker-end="url(#arr-74-2)"/>
  <line x1="570" y1="125" x2="570" y2="45" stroke="#dc2626" stroke-width="3" marker-end="url(#arr-74-2)"/>
  <text x="420" y="142" text-anchor="middle" font-family="serif" font-size="12" fill="#0f172a">0</text>
  <text x="495" y="142" text-anchor="middle" font-family="serif" font-size="12" fill="#0f172a">a</text>
  <text x="570" y="142" text-anchor="middle" font-family="serif" font-size="12" fill="#0f172a">2a</text>
</svg>`,
          caption: '將方波位能障壓縮成極細極高的週期 Delta 函數（強度 P 保持有限），可大幅簡化 Eq. (21a)。',
        },
        {
          type: 'equation',
          label: '步驟 1：套用極限近似',
          latex: '\\sinh(Qb) \\approx Qb, \\quad \\cosh(Qb) \\approx 1, \\quad \\frac{Q^2 - K^2}{2QK} \\approx \\frac{Q}{2K}, \\quad \\cos k(a+b) \\approx \\cos(ka)',
          note: '其中第三式是因為 Q ≫ K，故分子的 K² 可忽略。',
        },
        {
          type: 'equation',
          label: '步驟 2：定義無因次有限常數 P（代表位能障強度）',
          latex: 'P \\equiv \\frac{Q^2 b a}{2} \\qquad (P \\text{ is a finite number})',
          note: '把第一項改寫為 (Q/2K)(Qb) sin(Ka) = (Q²ba/2) · sin(Ka)/(Ka) = (P/Ka) sin(Ka)。',
        },
        {
          type: 'equation',
          label: '步驟 3：簡化後的 Kronig–Penney 方程式（Eq. 21b）',
          latex: '\\frac{P}{Ka}\\sin(Ka) + \\cos(Ka) = \\cos(ka) \\qquad (21b)',
          note: '等式兩邊皆為無因次純數值！注意左邊是 Ka（大寫），右邊是 ka（小寫）。',
        },
      ],
      teacherTips: [
        '$P = \\frac{Q^2 ba}{2} = \\frac{m U_0 b a}{\\hbar^2}$ 是無因次常數（代表電子感受到的位能障總強度），**當 $P \\to 0$**（無位能障）時，Eq. (21b) 立刻退化為 $\\cos(Ka) = \\cos(ka) \\implies K = k$，回到自由電子！',
        '老師特別提醒：$Qb \\ll 1$ 但不等於零，而 $Q$ 極大，因此 $Q^2 ba / 2$ 是一個**有限的正數**。',
      ],
      quiz: [
        {
          id: 'ch7-4-q6',
          question: '在週期 Delta 函數極限（$b \\to 0, U_0 \\to \\infty$，維持 $U_0 b$ 有限）中，關於參數 $Q$ 與 $K$ 的關係何者正確？',
          options: [
            '$Q \\gg K$ 且 $Qb \\ll 1$',
            '$Q \\ll K$ 且 $Qb \\gg 1$',
            '$Q = K$ 且 $Qb = 1$',
            '$Q \\to 0$ 且 $K \\to \\infty$',
          ],
          answerIndex: 0,
          explanation: '因 $U_0 - E = \\hbar^2 Q^2/2m$，當 $U_0 \\to \\infty$ 時 $Q \\to \\infty \\gg K$；又因 $Q \\propto \\sqrt{U_0}$ 而 $U_0 b$ 有限，所以 $Qb \\propto U_0 b / \\sqrt{U_0} \\to 0$（即 $Qb \\ll 1$）。',
        },
        {
          id: 'ch7-4-q7',
          question: '常數 $P \\equiv \\frac{Q^2 b a}{2}$ 的物理意義與量綱為何？',
          options: [
            '無因次的有限常數，用來衡量週期 Delta 位能障的強度',
            '具有能量單位（eV），等於電子動能',
            '具有長度單位（Å），等於晶格常數',
            '在 $b \\to 0$ 時必然發散到無限大',
          ],
          answerIndex: 0,
          explanation: '$Q$ 的單位是長度倒數（$\\text{m}^{-1}$），故 $Q^2 ba$ 為無因次量；且由於 $Q^2 b = 2m(U_0-E)b/\\hbar^2 \\approx 2mU_0 b/\\hbar^2$，在 Delta 極限下 $P$ 保持有限。',
        },
        {
          id: 'ch7-4-q8',
          question: '如果將週期位能障拿掉（即令 $P = 0$），Eq. (21b) 會退化成什麼結果？',
          options: [
            '$\\cos(Ka) = \\cos(ka)$，回到自由電子模型 $E = \\hbar^2 k^2/2m$',
            '$\\sin(Ka) = 0$，只有離散駐波解',
            '沒有任何實數解，所有能量都是禁帶',
            '能隙寬度變成無限大',
          ],
          answerIndex: 0,
          explanation: '將 $P=0$ 代入 $\\frac{P}{Ka}\\sin(Ka) + \\cos(Ka) = \\cos(ka)$ 得 $\\cos(Ka) = \\cos(ka)$，即 $K = \\pm k$（模 $2\\pi/a$），色散關係完全退化為自由電子拋物線。',
        },
      ],
    },
    {
      id: 'ch7-4-s4',
      title: '圖解法（Fig. 5）、能隙數值計算與 Extended / Reduced Zone（Fig. 6）',
      timestampStart: '22:51',
      timestampEnd: '38:16',
      plainExplanation: [
        '現在我們直接來玩 Eq. (21b)：$\\frac{P}{Ka}\\sin(Ka) + \\cos(Ka) = \\cos(ka)$。觀察等式**右邊**是 $\\cos(ka)$，對於任何實數的波向量 $k$，$\\cos(ka)$ 的值一定死死被夾在 **$-1$ 到 $+1$ 之間**！',
        '這就是課本 Fig. 5（圖解法）的神來之筆：我們以 $Ka$ 為橫軸，畫出等式左邊的函數（老師採用課本範例 **$P = \\frac{3\\pi}{2}$**），再畫出 $y = +1$ 與 $y = -1$ 兩條水平界線。**凡是曲線落在 $[-1, +1]$ 兩條水平線之間的區段，就對應到真正的實數 $k$ 解（允許能帶）**；凡是突出 $+1$ 上方或跌破 $-1$ 下方的區段，都找不到實數 $k$，那些區間就是**禁帶（forbidden region / energy gap）**！',
        '接著老師在黑板上帶大家手算一個超有感的數字：**當 $P = \\frac{3\\pi}{2}$ 時，第一能帶的最低能量 $E_{\\min}$ 是多少？** 我們找離 $Ka = 0$ 最近的第一個解，它正好落在 $y = +1$ 上，也就是 $\\cos(ka) = 1$（取最小波向量 $ka = 0$）。把 $P = 3\\pi/2$ 與右邊 $= 1$ 代入 Eq. (21b)，用 Mathematica 等數值工具一解，得到 **$Ka \\approx 2.25$**。',
        '把 $Ka \\approx 2.25$ 換成 Fig. 6 縱軸的無因次能量單位 $\\frac{\\hbar^2 \\pi^2}{2ma^2}$，只要分子分母同乘 $a^2$ 和 $\\pi^2$，就能算出 **$E_{\\min} = \\left(\\frac{2.25}{\\pi}\\right)^2 \\approx 0.51$**（單位：$\\frac{\\hbar^2\\pi^2}{2ma^2}$）。這說明即使在 $k = 0$，晶體電子的最低能量也**不是零**，而是因為週期位能障的排斥而被抬高了！',
        '最後老師補上一個讀論文必備的視覺轉換：課本 Fig. 6 把不同能帶一路向右畫到 $ka = \\pi, 2\\pi, 3\\pi, 4\\pi$（稱為 **Extended Zone Scheme，延伸區圖**）；但在真實研究論文裡，大家幾乎都習慣把高能帶利用倒晶格平移**全部摺疊回第一布里淵區**（$0 \\le ka \\le \\pi$ 或 $-\\pi \\le ka \\le \\pi$），也就是 **Reduced Zone Scheme（簡約區圖）**。',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: 'Eq. (21b) 圖解法重繪（Kittel Fig. 5，P = 3π/2）',
          svg: `<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-74-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Title -->
  <text x="320" y="22" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">f(Ka) = (P/Ka) sin(Ka) + cos(Ka)（範例：P = 3π/2）</text>

  <!-- Allowed horizontal band [-1, +1] -->
  <rect x="40" y="130" width="560" height="52" fill="#dbeafe" fill-opacity="0.45"/>
  <line x1="40" y1="130" x2="600" y2="130" stroke="#0f766e" stroke-width="1.5" stroke-dasharray="5,4"/>
  <line x1="40" y1="182" x2="600" y2="182" stroke="#0f766e" stroke-width="1.5" stroke-dasharray="5,4"/>
  <text x="606" y="134" font-family="serif" font-size="12" font-weight="bold" fill="#0f766e">+1</text>
  <text x="606" y="186" font-family="serif" font-size="12" font-weight="bold" fill="#0f766e">−1</text>

  <!-- Axes -->
  <line x1="40" y1="156" x2="605" y2="156" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-74-3)"/>
  <line x1="320" y1="228" x2="320" y2="34" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-74-3)"/>
  <text x="612" y="160" font-family="serif" font-size="14" font-style="italic" fill="#0f172a">Ka</text>

  <!-- Symmetric curve f(Ka) = (3pi/2)/(Ka)*sin(Ka) + cos(Ka), scaled: 1 unit y = 26px, 1 rad x = 22px (pi=69px) -->
  <!-- Key points right side: (0,5.71), (1.0,4.51), (1.5,3.20), (2.25,1.0), (pi,-1.0), (4.0,-1.55), (4.5,-1.23), (5.0,-0.62), (5.58,0.16), (2pi,+1.0), (7.0,1.20), (7.7,0.92), (8.5,0.14), (3pi,-1.0), (10.2,-1.18), (11.0,-0.43), (12.57,+1.0) -->
  <path d="M 43 130
           C 72 182, 92 192, 112 182
           C 138 164, 152 124, 182 130
           C 202 134, 218 175, 251 182
           C 265 185, 270 130, 270 130
           C 288 70, 305 38, 320 38
           C 335 38, 352 70, 370 130
           C 378 156, 383 176, 389 182
           C 402 197, 418 197, 434 176
           C 444 160, 452 138, 458 130
           C 470 116, 485 118, 498 138
           C 510 156, 518 174, 527 182
           C 542 192, 558 188, 570 174
           C 582 158, 590 140, 597 130"
        fill="none" stroke="#1d4ed8" stroke-width="2.4"/>

  <!-- Highlight allowed Ka segments on axis -->
  <line x1="370" y1="156" x2="389" y2="156" stroke="#16a34a" stroke-width="5"/>
  <line x1="451" y1="156" x2="458" y2="156" stroke="#16a34a" stroke-width="5"/>
  <line x1="496" y1="156" x2="527" y2="156" stroke="#16a34a" stroke-width="5"/>
  <line x1="576" y1="156" x2="597" y2="156" stroke="#16a34a" stroke-width="5"/>

  <!-- First solution point Ka ≈ 2.25 -->
  <circle cx="370" cy="130" r="4.5" fill="#dc2626"/>
  <line x1="370" y1="130" x2="370" y2="156" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="366" y="114" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#dc2626">Ka ≈ 2.25</text>
  <text x="366" y="125" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#dc2626">(第 1 解, cos ka=1)</text>

  <!-- Ticks on x-axis -->
  <text x="389" y="172" text-anchor="middle" font-family="serif" font-size="11.5" fill="#334155">π</text>
  <text x="458" y="172" text-anchor="middle" font-family="serif" font-size="11.5" fill="#334155">2π</text>
  <text x="527" y="172" text-anchor="middle" font-family="serif" font-size="11.5" fill="#334155">3π</text>
  <text x="251" y="172" text-anchor="middle" font-family="serif" font-size="11.5" fill="#334155">−π</text>
  <text x="182" y="172" text-anchor="middle" font-family="serif" font-size="11.5" fill="#334155">−2π</text>
  <text x="112" y="172" text-anchor="middle" font-family="serif" font-size="11.5" fill="#334155">−3π</text>

  <!-- Legend -->
  <rect x="44" y="42" width="150" height="44" rx="4" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="52" y1="56" x2="72" y2="56" stroke="#16a34a" stroke-width="4.5"/>
  <text x="78" y="60" font-family="sans-serif" font-size="10.5" fill="#1e293b">允許 Ka 區間（|LHS|≤1）</text>
  <text x="52" y="76" font-family="sans-serif" font-size="10.5" fill="#b45309">|LHS| &gt; 1 → 禁帶（能隙）</text>
</svg>`,
          caption: '重繪自 Kittel Fig. 5：P = 3π/2 時，唯有落在 [−1, +1] 帶狀區間的曲線對應到實數 k。右側第一個交點為 Ka ≈ 2.25。',
        },
        {
          type: 'equation',
          label: '課堂數值計算（1）：求 P = 3π/2 時的第一個解 Ka',
          latex: '\\cos(ka) = 1 \\ (ka = 0) \\implies \\frac{3\\pi/2}{Ka}\\sin(Ka) + \\cos(Ka) = 1 \\implies Ka \\approx 2.25',
          note: '可用 Mathematica 等工具求解超越方程式。',
        },
        {
          type: 'equation',
          label: '課堂數值計算（2）：換算最低能量 E_min（對齊 Fig. 6 單位）',
          latex: 'E_{\\min} = \\frac{\\hbar^2 K^2}{2m} = \\frac{\\hbar^2 (Ka)^2}{2ma^2} = \\frac{\\hbar^2 \\pi^2}{2ma^2}\\left(\\frac{Ka}{\\pi}\\right)^2 = \\frac{\\hbar^2 \\pi^2}{2ma^2}\\left(\\frac{2.25}{\\pi}\\right)^2 \\approx 0.51\\,\\frac{\\hbar^2 \\pi^2}{2ma^2}',
          note: '對比自由電子在 k=0 處 E = 0，週期位能障將第一能帶底部抬升至 0.51 單位。',
        },
        {
          type: 'diagram',
          label: 'Extended Zone（Fig. 6）vs. Reduced Zone 概念對照',
          svg: `<svg viewBox="0 0 640 235" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-74-4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Left: Extended Zone (Fig. 6) -->
  <text x="155" y="22" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">Extended Zone (Fig. 6)</text>
  <line x1="45" y1="195" x2="290" y2="195" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-74-4)"/>
  <line x1="45" y1="195" x2="45" y2="38" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-74-4)"/>
  <text x="296" y="199" font-family="serif" font-size="13" font-style="italic" fill="#0f172a">ka</text>
  <text x="38" y="42" text-anchor="end" font-family="serif" font-size="13" font-style="italic" fill="#0f172a">E</text>

  <!-- Free electron parabola dashed -->
  <path d="M 45 195 Q 160 195, 270 50" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/>

  <!-- Zone boundary lines -->
  <line x1="120" y1="45" x2="120" y2="195" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,3"/>
  <line x1="195" y1="45" x2="195" y2="195" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,3"/>
  <line x1="270" y1="45" x2="270" y2="195" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,3"/>
  <text x="45" y="212" text-anchor="middle" font-family="serif" font-size="12" fill="#334155">0</text>
  <text x="120" y="212" text-anchor="middle" font-family="serif" font-size="12" fill="#334155">π</text>
  <text x="195" y="212" text-anchor="middle" font-family="serif" font-size="12" fill="#334155">2π</text>
  <text x="270" y="212" text-anchor="middle" font-family="serif" font-size="12" fill="#334155">3π</text>

  <!-- 1st band -->
  <path d="M 45 186 Q 85 186, 120 175" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="45" cy="186" r="3.5" fill="#dc2626"/>
  <text x="54" y="177" font-family="sans-serif" font-size="10" font-weight="bold" fill="#dc2626">0.51</text>
  <!-- 2nd band -->
  <path d="M 120 156 Q 158 148, 195 132" fill="none" stroke="#16a34a" stroke-width="2.5"/>
  <!-- 3rd band -->
  <path d="M 195 112 Q 232 95, 270 68" fill="none" stroke="#9333ea" stroke-width="2.5"/>

  <!-- Arrow between plots -->
  <text x="330" y="116" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#475569">摺疊回</text>
  <text x="330" y="132" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#475569">第一布里淵區 →</text>

  <!-- Right: Reduced Zone -->
  <text x="485" y="22" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">Reduced Zone（論文常用畫法）</text>
  <line x1="400" y1="195" x2="575" y2="195" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-74-4)"/>
  <line x1="485" y1="195" x2="485" y2="38" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-74-4)"/>
  <text x="581" y="199" font-family="serif" font-size="13" font-style="italic" fill="#0f172a">ka</text>
  <text x="478" y="42" text-anchor="end" font-family="serif" font-size="13" font-style="italic" fill="#0f172a">E</text>

  <line x1="415" y1="45" x2="415" y2="195" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,3"/>
  <line x1="555" y1="45" x2="555" y2="195" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="3,3"/>
  <text x="415" y="212" text-anchor="middle" font-family="serif" font-size="12" fill="#334155">−π</text>
  <text x="485" y="212" text-anchor="middle" font-family="serif" font-size="12" fill="#334155">0</text>
  <text x="555" y="212" text-anchor="middle" font-family="serif" font-size="12" fill="#334155">π</text>

  <!-- Folded bands (symmetric) -->
  <path d="M 415 175 Q 450 186, 485 186 Q 520 186, 555 175" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <path d="M 415 156 Q 450 144, 485 132 Q 520 144, 555 156" fill="none" stroke="#16a34a" stroke-width="2.5"/>
  <path d="M 415 68 Q 450 96, 485 112 Q 520 96, 555 68" fill="none" stroke="#9333ea" stroke-width="2.5"/>

  <text x="485" y="229" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#475569">藍：第 1 能帶｜綠：第 2 能帶｜紫：第 3 能帶</text>
</svg>`,
          caption: '左圖為延伸區（Extended Zone）呈現方式，在 ka = π, 2π, 3π 出現能隙；右圖為將各能帶平移摺疊回第一布里淵區的簡約區（Reduced Zone）畫法。',
        },
        {
          type: 'interactive',
          widget: 'band-gap',
        },
      ],
      teacherTips: [
        '做 Fig. 6 能量單位換算時，記得技巧是在 $E = \\frac{\\hbar^2 K^2}{2m}$ 上下同乘 $a^2$ 與 $\\pi^2$，寫成 $\\frac{\\hbar^2 \\pi^2}{2ma^2}\\left(\\frac{Ka}{\\pi}\\right)^2$。',
        '若未來讀固態／凝態物理論文看到能帶圖都在 $[-\\pi/a, +\\pi/a]$ 內上下堆疊，那就是 Reduced Zone Scheme。',
      ],
      quiz: [
        {
          id: 'ch7-4-q9',
          question: '在 Kronig–Penney 圖解法（Fig. 5）中，我們如何判斷哪些 $Ka$ 值是「允許」的？',
          options: [
            '等式左邊 $\\frac{P}{Ka}\\sin(Ka) + \\cos(Ka)$ 的值必須落在 $[-1, +1]$ 之間',
            '等式左邊必須大於 $+1$',
            '等式左邊必須等於零',
            '所有正實數 $Ka$ 都是允許的',
          ],
          answerIndex: 0,
          explanation: '因為 Eq. (21b) 右邊是 $\\cos(ka)$，對實數波向量 $k$ 而言值域恆為 $[-1, +1]$。若左邊絕對值大於 $1$，則無實數 $k$ 解，對應禁帶（energy gap）。',
        },
        {
          id: 'ch7-4-q10',
          question: '當 $P = \\frac{3\\pi}{2}$ 且 $\\cos(ka) = 1$（$ka = 0$）時，解出第一個允許值 $Ka \\approx 2.25$，其在 $\\frac{\\hbar^2\\pi^2}{2ma^2}$ 單位下的最低能量約為多少？',
          options: [
            '$0.51$',
            '$0$',
            '$2.25$',
            '$5.06$',
          ],
          answerIndex: 0,
          explanation: '$E_{\\min} = \\frac{\\hbar^2\\pi^2}{2ma^2}\\left(\\frac{Ka}{\\pi}\\right)^2 = \\frac{\\hbar^2\\pi^2}{2ma^2}\\left(\\frac{2.25}{\\pi}\\right)^2 \\approx 0.51\\,\\frac{\\hbar^2\\pi^2}{2ma^2}$。$5.06$ 是忘了除以 $\\pi^2$ 的常見粗心錯誤！',
        },
        {
          id: 'ch7-4-q11',
          question: '為什麼一般凝態物理論文中的能帶圖，大多看不到像 Fig. 6 那樣一路延伸到 $3\\pi, 4\\pi$ 的樣子？',
          options: [
            '因為論文通常採用 Reduced Zone Scheme，把所有高能帶摺疊回第一布里淵區 $[-\\pi/a, +\\pi/a]$ 內表示',
            '因為真實晶體不存在第二能帶以上的能帶',
            '因為波向量 $k$ 的大小物理上不能超過 $\\pi/a$',
            '因為超過 $\\pi/a$ 的電子會消失',
          ],
          answerIndex: 0,
          explanation: '由於倒空間具有週期性（相差倒晶格向量 $G = 2\\pi n/a$ 為等價態），將各能帶平移摺疊回第一布里淵區（Reduced Zone Scheme）能更清楚比較同一 $k$ 點上不同能帶間的能隙。',
        },
      ],
    },
    {
      id: 'ch7-4-s5',
      title: '單一能帶中的軌域數計算：為什麼每個能帶有 $2N$ 個獨立軌域？',
      timestampStart: '38:16',
      timestampEnd: '49:27',
      plainExplanation: [
        '辛苦熬過了最繁瑣的 Kronig–Penney 計算後，老師宣布：「接下來的內容輕鬆多了！」今天最後一個小主題叫做 **Number of orbitals in a band（一個能帶中的軌域數量）**。',
        '我們考慮一塊一維晶體樣品，它由**偶數個 $N$** 個原胞（primitive cells）排成一列，每個原胞的晶格常數為 $a$，因此總長度 $L = Na$。',
        '根據先前週期性邊界條件的結果（板書 **Eq. 53**），第一布里淵區內所有允許的波向量 $k$ 為：$$k = 0,\\ \\pm\\frac{2\\pi}{L},\\ \\pm\\frac{4\\pi}{L},\\ \\dots,\\ \\pm\\frac{N\\pi}{L}$$ 因為 $L = Na$，最外面的區邊界正是 $\\pm\\frac{N\\pi}{L} = \\pm\\frac{\\pi}{a}$。',
        '這時要非常小心數格子！**在區邊界處**，$+\\frac{N\\pi}{L} = +\\frac{\\pi}{a}$ 算 **1 個獨立軌域（independent orbital）**；但是負邊界 **$-\\frac{N\\pi}{L} = -\\frac{\\pi}{a}$ 不是獨立軌域**！因為它跟 $+\\frac{\\pi}{a}$ 只差一個倒晶格向量 $G = \\frac{2\\pi}{a}$，在週期邊界條件下描述的是**同一個物理態**，絕對不能重複計算兩次！',
        '所以把所有獨立的 $k$ 值加起來：$k = 0$ 有 $1$ 個，中間成對的 $\\pm\\frac{2\\pi}{L}, \\dots, \\pm\\frac{(N-2)\\pi}{L}$ 共有 $N - 2$ 個，邊界 $+\\frac{\\pi}{a}$ 再加 $1$ 個，總共恰好等於 **$N$ 個獨立空間軌域**（一個原胞對應一個）。最後別忘了電子有**自旋（spin up $\\uparrow$ 與 spin down $\\downarrow$）**，每個軌域最多可填入 **2 顆電子**，因此**每個能帶總共有 $2N$ 個獨立軌域（電子態）**！',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '偶數 N 個原胞的第一布里淵區允許 k 值（板書 Eq. 53）',
          latex: 'k = 0,\\ \\pm\\frac{2\\pi}{L},\\ \\pm\\frac{4\\pi}{L},\\ \\dots,\\ \\pm\\frac{N\\pi}{L} \\qquad (53)',
          note: '其中晶體總長度 L = Na，故區邊界 Nπ/L = π/a。',
        },
        {
          type: 'diagram',
          label: '第一布里淵區 [−π/a, +π/a] 上的獨立 k 點計數示意圖（以 N = 6 為例）',
          svg: `<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-74-5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Axis -->
  <line x1="55" y1="88" x2="585" y2="88" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-74-5)"/>
  <text x="593" y="92" font-family="serif" font-size="15" font-style="italic" fill="#0f172a">k</text>

  <!-- Zone boundary dashed lines -->
  <line x1="115" y1="36" x2="115" y2="122" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/>
  <line x1="515" y1="36" x2="515" y2="122" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/>

  <!-- -pi/a (NOT counted) -->
  <circle cx="115" cy="88" r="7" fill="#ffffff" stroke="#dc2626" stroke-width="2.4"/>
  <line x1="109" y1="82" x2="121" y2="94" stroke="#dc2626" stroke-width="2"/>
  <line x1="121" y1="82" x2="109" y2="94" stroke="#dc2626" stroke-width="2"/>
  <text x="115" y="138" text-anchor="middle" font-family="serif" font-size="12.5" fill="#dc2626">−Nπ/L = −π/a</text>
  <text x="115" y="154" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">✗ 不重複計數</text>

  <!-- Inner counted k points (N=6 -> -4pi/L, -2pi/L, 0, +2pi/L, +4pi/L) -->
  <circle cx="182" cy="88" r="6" fill="#2563eb"/>
  <text x="182" y="114" text-anchor="middle" font-family="serif" font-size="11.5" fill="#334155">−4π/L</text>

  <circle cx="248" cy="88" r="6" fill="#2563eb"/>
  <text x="248" y="114" text-anchor="middle" font-family="serif" font-size="11.5" fill="#334155">−2π/L</text>

  <circle cx="315" cy="88" r="6.5" fill="#0f766e"/>
  <text x="315" y="114" text-anchor="middle" font-family="serif" font-size="12" font-weight="bold" fill="#0f766e">0</text>

  <circle cx="382" cy="88" r="6" fill="#2563eb"/>
  <text x="382" y="114" text-anchor="middle" font-family="serif" font-size="11.5" fill="#334155">+2π/L</text>

  <circle cx="448" cy="88" r="6" fill="#2563eb"/>
  <text x="448" y="114" text-anchor="middle" font-family="serif" font-size="11.5" fill="#334155">+4π/L</text>

  <!-- +pi/a (COUNTED) -->
  <circle cx="515" cy="88" r="7" fill="#16a34a"/>
  <text x="515" y="138" text-anchor="middle" font-family="serif" font-size="12.5" font-weight="bold" fill="#16a34a">+Nπ/L = +π/a</text>
  <text x="515" y="154" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#16a34a">✓ 計為 1 個獨立軌域</text>

  <!-- Equivalence arc -->
  <path d="M 115 74 Q 315 10, 515 74" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5,4"/>
  <text x="315" y="34" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#334155">相差倒晶格向量 G = 2π/a → 同一物理態</text>
  <text x="315" y="62" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#1e293b">獨立空間軌域數 = 1 + (N − 2) + 1 = N（例：N = 6 時共 6 個實心點）</text>
</svg>`,
          caption: '以偶數 N = 6 為例，第一布里淵區內的獨立 k 點共有 6 個實心點；左邊界 −π/a 與右邊界 +π/a 完全等價，不可重複計數。',
        },
        {
          type: 'equation',
          label: '每個能帶的獨立軌域總數（板書最終結論）',
          latex: '\\text{獨立空間 } k \\text{ 態數} = 1 + (N - 2) + 1 = N \\xrightarrow{\\text{計入自旋 } (\\uparrow, \\downarrow)} \\mathbf{2N\\ \\text{independent orbitals per band}}',
          note: '板書原文："To fill electrons in N orbitals, there are 2N indep. orbitals in each energy band."（每個原胞提供 1 個 k 態，計入兩種自旋方向後可容納 2N 顆電子。）',
        },
      ],
      teacherTips: [
        '這是理解**金屬 vs. 絕緣體**的關鍵鋪陳：如果每個原胞有 1 顆價電子（總電子數 $N$），只會填滿第一能帶的一半（$N < 2N$），所以是金屬；如果每個原胞有 2 顆價電子（總電子數 $2N$），剛好把第一能帶全部填滿，若上方存在能隙就會成為絕緣體或半導體！',
        '老師在 48:57 提醒：這裡討論的 $2N$ 是指**單一個能帶（例如第一能帶）**；若考慮更高激發態（更多能帶），每個能帶各自都有 $2N$ 個獨立軌域。',
      ],
      quiz: [
        {
          id: 'ch7-4-q12',
          question: '在一維晶體中（由偶數個 $N$ 個原胞組成，總長 $L = Na$），第一布里淵區邊界上的 $k = +\\frac{\\pi}{a}$ 與 $k = -\\frac{\\pi}{a}$ 應該算幾個獨立軌域？',
          options: [
            '1 個，因為兩者相差倒晶格向量 $2\\pi/a$，代表相同的物理態，不可重複計數',
            '2 個，因為一個向左傳播、一個向右傳播',
            '0 個，因為區邊界不允許任何電子態存在',
            '$N$ 個，因為每個原胞都有一個邊界態',
          ],
          answerIndex: 0,
          explanation: '老師在 46:06–47:15 強調：區邊界 $+N\\pi/L = +\\pi/a$ 算 1 個獨立軌域，而 $-N\\pi/L = -\\pi/a$ 與之完全相同，不可算兩次。',
        },
        {
          id: 'ch7-4-q13',
          question: '對於由 $N$ 個原胞組成的晶體，計入電子自旋（spin up / spin down）後，**單一個能帶**總共含有幾個獨立軌域？',
          options: [
            '$2N$',
            '$N$',
            '$N + 1$',
            '$4N$',
          ],
          answerIndex: 0,
          explanation: '第一布里淵區共有 $N$ 個獨立的 $k$ 值（空間軌域），每個 $k$ 態可容納自旋向上與向下共 2 顆電子，因此每個能帶共有 $2N$ 個獨立軌域。',
        },
        {
          id: 'ch7-4-q14',
          question: '在計數第一布里淵區允許的 $k$ 值時（Eq. 53），除了 $k = 0$ 與邊界 $+N\\pi/L$ 外，中間成對出現的 $\\pm\\frac{2\\pi}{L}, \\pm\\frac{4\\pi}{L}, \\dots, \\pm\\frac{(N-2)\\pi}{L}$ 共有幾個 $k$ 態？',
          options: [
            '$N - 2$',
            '$N$',
            '$N / 2$',
            '$2N - 2$',
          ],
          answerIndex: 0,
          explanation: '正半軸有 $\\frac{2\\pi}{L}, \\frac{4\\pi}{L}, \\dots, \\frac{(N-2)\\pi}{L}$ 共 $\\frac{N}{2} - 1$ 個，加上負半軸對稱的 $\\frac{N}{2} - 1$ 個，合計 $2(\\frac{N}{2}-1) = N - 2$ 個。再加上 $k=0$（1 個）與 $+\\pi/a$（1 個），總計剛好為 $N$ 個。',
        },
      ],
    },
  ],
};
