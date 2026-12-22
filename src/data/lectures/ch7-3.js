export default {
  id: 'ch7-3',
  code: 'CH7-3',
  chapter: 7,
  title: 'Bloch 定理與 Kronig–Penney 模型（方井週期位能設定）',
  date: '2026-12-07',
  duration: '49:45',
  youtubeId: 'vP4Uy5kkkco',
  youtubeUrl: 'https://www.youtube.com/watch?v=vP4Uy5kkkco',
  overview:
    '本集從上一講「Bragg 反射打開能隙」銜接至「晶體週期位能中的電子波函數」。前半段建立 N 個晶格點組成的週期環模型（週期 a、總長 Na），引入 Bloch 函數 Eq. (7)，並從平移關係 ψ(x+a) = Cψ(x) 與週期邊界條件 C^N = 1 嚴格推導出 Eq. (8)–(10)，最後以 Test 步驟直接代入驗證 Bloch\'s theorem（布洛赫定理）。後半段正式進入經典的教學模型 Kronig–Penney model（克羅尼格–潘尼模型），以週期為 a+b 的方井週期位能建立一維非時變薛丁格方程式 Eq. (11)，分別寫出位能井（U=0）的平面波通解 Eq. (12)–(13) 與位能障壁（U=U₀）的指數衰減穿隧解 Eq. (14)–(15)，最後套用 Bloch 定理連結相鄰週期區間 Eq. (16)，並提醒區分大寫 K 與小寫 k，為下一講聯立求解 A、B、C、D 四個未知數鋪路。',
  examHighlights: [
    {
      tag: '核心定理',
      title: 'Bloch\'s theorem（布洛赫定理）：平面波 × 晶格週期調變函數',
      detail: '週期位能中電子波動方程的本徵函數必為 ψ_k(r) = u_k(r) exp(i k·r)（課本 Eq. (7)），其中 u_k(r) = u_k(r + T) 具有晶格平移週期性（一維週期為 a，三維為 a, b, c）。',
      timestamp: '25:55',
      seconds: 1555,
    },
    {
      tag: '必考推導',
      title: '用週期環邊界條件證明 Bloch 函數（Eq. 8–10 與 Test 驗證）',
      detail: '從 ψ(x+a) = Cψ(x)（Eq. 8）出發，繞環一圈得到 ψ(x+Na) = C^N ψ(x) = ψ(x)，推得 C^N = 1，故 C = exp(i 2πs/N)（Eq. 9），並得到 ψ(x) = u_k(x) exp(i 2πsx / Na)（Eq. 10）。老師特別做了完整 Test 驗證，確認 ψ(x+a) = Cψ(x)。',
      timestamp: '13:33',
      seconds: 813,
    },
    {
      tag: '模型定位',
      title: 'Kronig–Penney 模型僅用於教學，現代能帶計算已不再使用',
      detail: '老師特別提醒：已與成大物理張泰榕教授團隊學生確認，現代能帶結構計算不再使用 Kronig–Penney 模型；但它在教學上能給出能隙的定量計算概念，推導過程略繁瑣（a bit tedious），需一步步跟著推。',
      timestamp: '29:03',
      seconds: 1743,
    },
    {
      tag: '觀念對比',
      title: '位能井係數 A = B 代表駐波（區邊界）；障壁中 E < U₀ 仍有穿隧',
      detail: '在 0 < x < a（U=0）的通解 ψ = A e^{iKx} + B e^{-iKx} 中，若 A = B 即對應布里淵區邊界的駐波。而在 -b < x < 0（U=U₀）中，古典電子若 E < U₀ 無法通過，量子力學卻允許指數衰減穿隧 ψ = C e^{Qx} + D e^{-Qx}（無虛數單位 i）。',
      timestamp: '37:14',
      seconds: 2234,
    },
    {
      tag: '易錯符號',
      title: '嚴格區分大寫 K（井內波向量）與小寫 k（Bloch 波向量）',
      detail: 'Eq. (12)–(13) 中位能井內的平面波波向量是大寫 K（滿足 E = ℏ²K²/2m）；而 Eq. (16) 套用 Bloch 定理 ψ(a<x<a+b) = ψ(-b<x<0) e^{ik(a+b)} 時，指數上的是小寫 k（Bloch wave vector），兩者物理意義不同，不可混淆。',
      timestamp: '48:02',
      seconds: 2882,
    },
    {
      tag: '下節預告',
      title: '目前有 A、B、C、D 四個未知數，需建立 4 個獨立邊界條件方程式',
      detail: '結合 Eq. (12)、Eq. (14) 與 Eq. (16) 後仍不足以求解色散關係；下一講將利用波函數與一階導數在邊界處連續的條件，湊出 4 個獨立方程式來求解。',
      timestamp: '49:17',
      seconds: 2957,
    },
  ],
  sections: [
    {
      id: 'ch7-3-s1',
      title: '從近自由電子到 Bloch 函數：週期環模型與 Eq. (7)',
      timestampStart: '00:33',
      timestampEnd: '10:43',
      plainExplanation: [
        '上一講我們已經確立了第七章的核心結論：**任何材料產生能隙（energy gap）的根本原因，是晶體中電子平面波的 Bragg 反射。** 今天起要正式處理「被放在週期性晶體裡的電子」——老師特別提醒，**現在電子不再自由（not free）了**，我們要用 **Bloch function（布洛赫函數）**來描述它在晶體中的波動行為。',
        '為了讓邊界行為乾淨、沒有晶體表面干擾，我們採用固態物理最經典的想像模型：把 $N$ 個完全相同的晶格點（lattice points）排成一個**封閉圓環**，相鄰兩點間距為晶格常數 $a$，因此圓環總長度為 $Na$。',
        '電子沿著這個圓環移動時，感受到的位能 $U(x)$ 是以 $a$ 為週期的週期函數：$U(x) = U(x + sa)$，其中 $s = 0, 1, 2, \\dots$ 為整數（例如從 $s=0$ 走到 $s=N$ 剛好繞一圈回到原點）。',
        '對於這種週期性位能，薛丁格方程式的解具有什麼形式？課本直接寫出了 **Eq. (7)**：$\\psi_k(\\mathbf{r}) = u_k(\\mathbf{r})\\exp(i\\mathbf{k}\\cdot\\mathbf{r})$。老師坦承這個式子在量子力學與固態物理裡太有名了，課本作者覺得「顯而易見」就直接寫下來，但為了紮實理解，等一下我們會完整把它**證明**出來。',
        '先看 Eq. (7) 的物理結構：後面的 $\\exp(i\\mathbf{k}\\cdot\\mathbf{r})$ 就是我們熟悉的**平面波（plane wave）**；前面多乘上一個調變函數 $u_k(\\mathbf{r})$，而這個額外項本身也具有晶格平移週期性：$u_k(\\mathbf{r}) = u_k(\\mathbf{r} + \\mathbf{T})$（$\\mathbf{T}$ 為先前第一章學過的平移向量，在一維就是 $a$ 的整數倍）。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '物理模型設定：一維週期性晶格環（Ring）',
          text: 'We consider $N$ identical lattice points on a ring of length $Na$.\nThe potential energy is periodic in $a$, i.e., $U(x) = U(x + sa)$, where $s = 0, 1, 2, \\dots$',
        },
        {
          type: 'diagram',
          label: 'N 個晶格點組成的週期性圓環（總長 Na，間距 a）',
          svg: `<svg viewBox="0 0 560 220" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:560px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-73-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Ring -->
  <circle cx="155" cy="110" r="76" fill="none" stroke="#1e293b" stroke-width="2.2"/>
  <!-- Lattice points -->
  <circle cx="155" cy="186" r="5" fill="#dc2626"/>
  <circle cx="118" cy="176" r="5" fill="#0f172a"/>
  <circle cx="91" cy="150" r="5" fill="#0f172a"/>
  <circle cx="80" cy="114" r="5" fill="#0f172a"/>
  <circle cx="90" cy="74" r="4.5" fill="#94a3b8"/>
  <circle cx="192" cy="176" r="5" fill="#0f172a"/>
  <circle cx="218" cy="150" r="4.5" fill="#94a3b8"/>
  <!-- Arc for a -->
  <path d="M 150 164 Q 134 161 124 155" fill="none" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-73-1)"/>
  <text x="135" y="151" text-anchor="middle" font-family="serif" font-size="14" font-style="italic" font-weight="bold" fill="#2563eb">a</text>
  <!-- Labels -->
  <text x="148" y="207" text-anchor="end" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">s = 0</text>
  <text x="163" y="207" text-anchor="start" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">(s = N)</text>
  <text x="103" y="187" text-anchor="end" font-family="sans-serif" font-size="12" fill="#334155">1</text>
  <text x="76" y="158" text-anchor="end" font-family="sans-serif" font-size="12" fill="#334155">2</text>
  <text x="67" y="118" text-anchor="end" font-family="sans-serif" font-size="12" fill="#334155">3</text>
  <text x="155" y="114" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475569">總長 = Na</text>
  <!-- Right summary box -->
  <rect x="275" y="34" width="262" height="150" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="295" y="62" font-family="sans-serif" font-size="13.5" font-weight="bold" fill="#0f172a">週期性位能條件</text>
  <text x="295" y="92" font-family="serif" font-size="15" fill="#1e293b">U(x) = U(x + sa)</text>
  <text x="295" y="116" font-family="sans-serif" font-size="12" fill="#475569">• s 為整數（0, 1, 2, ..., N）</text>
  <text x="295" y="138" font-family="sans-serif" font-size="12" fill="#475569">• 繞環一圈回到同一晶格點</text>
  <text x="295" y="160" font-family="sans-serif" font-size="12" fill="#475569">• 消除表面效應，便於推導邊界條件</text>
</svg>`,
        },
        {
          type: 'equation',
          label: 'Bloch 函數（課本 Eq. (7)）',
          latex: '\\psi_k(\\mathbf{r}) = u_k(\\mathbf{r}) \\exp(i\\mathbf{k}\\cdot\\mathbf{r}) \\qquad (7)',
          note: 'where u_k(r) = u_k(r + T)：plane wave 乘上一個具有晶格平移週期性的函數。',
        },
      ],
      quiz: [
        {
          id: 'ch7-3-q1',
          question: '在 Bloch 函數 $\\psi_k(\\mathbf{r}) = u_k(\\mathbf{r})\\exp(i\\mathbf{k}\\cdot\\mathbf{r})$ 中，調變函數 $u_k(\\mathbf{r})$ 必須滿足什麼條件？',
          options: [
            '$u_k(\\mathbf{r})$ 必須是與位置無關的常數',
            '$u_k(\\mathbf{r}) = u_k(\\mathbf{r} + \\mathbf{T})$，具有晶格平移週期性',
            '$u_k(\\mathbf{r})$ 在晶體內會隨距離指數衰減至零',
            '$u_k(\\mathbf{r})$ 必須是純虛數函數',
          ],
          answerIndex: 1,
          explanation: '在週期位能中，Bloch 函數是平面波 $\\exp(i\\mathbf{k}\\cdot\\mathbf{r})$ 乘上一個具有晶格週期性的函數 $u_k(\\mathbf{r}) = u_k(\\mathbf{r}+\\mathbf{T})$。若為常數則是自由電子特例。',
        },
        {
          id: 'ch7-3-q2',
          question: '本節將 $N$ 個間距為 $a$ 的相同晶格點排成圓環（總長 $Na$），主要物理目的是什麼？',
          options: [
            '讓電子繞環時感受到不同強度的位能',
            '施加週期性邊界條件，使電子繞行 $Na$ 後回到完全相同的物理位置',
            '模擬晶體表面的懸鍵與缺陷散射',
            '使電子的波函數必須在圓環兩端等於零',
          ],
          answerIndex: 1,
          explanation: '圓環模型提供週期性邊界條件（$s=0$ 與 $s=N$ 重合），使電子在無窮大晶體等效的環境中移動，滿足 $U(x)=U(x+sa)$ 與 $\\psi(x+Na)=\\psi(x)$。',
        },
        {
          id: 'ch7-3-q3',
          question: '相較於第六章的自由電子波函數，第七章的晶體電子波函數 Eq. (7) 多出了哪一個關鍵成分？',
          options: [
            '平面波因子 $\\exp(i\\mathbf{k}\\cdot\\mathbf{r})$',
            '時間衰減因子 $\\exp(-t/\\tau)$',
            '具有晶格週期性的調變因子 $u_k(\\mathbf{r})$',
            '能量截斷因子 $\\exp(-E/k_B T)$',
          ],
          answerIndex: 2,
          explanation: '自由電子已是平面波 $\\exp(i\\mathbf{k}\\cdot\\mathbf{r})$；晶體中因存在週期性位能，波函數前方多乘上具有相同晶格週期性的 $u_k(\\mathbf{r})$。',
        },
      ],
    },
    {
      id: 'ch7-3-s2',
      title: '嚴格證明 Bloch 定理：平移常數 C、週期邊界與 Test 驗證',
      timestampStart: '11:03',
      timestampEnd: '27:12',
      plainExplanation: [
        '現在來證明為什麼 Eq. (7) 就是正確答案。思考一下：晶格的位能每隔距離 $a$ 就長得一模一樣，所以如果我把電子的位置平移一個晶格常數 $a$，波函數的「形狀」必須完全相同，唯一允許的差別是一個常數前置因子（prefactor）$C$：$\\psi(x + a) = C\\psi(x)$，這就是 **Eq. (8)**。',
        '接著讓電子**繞著這個圓環走完一圈**（平移 $N$ 次 $a$，總距離 $Na$）。每移動一次 $a$ 就乘上一次 $C$，所以走完一圈會得到 $\\psi(x + Na) = C^N \\psi(x)$。但是電子繞了一圈後已經回到原本的起點，波函數必須和原來完全一樣，也就是 $\\psi(x + Na) = \\psi(x)$！',
        '兩相比較立刻得到 **$C^N = 1$**。學過複數的人都知道，$1$ 的 $N$ 次方根可以寫成複數指數形式：**Eq. (9)** $C = \\exp\\!\\left(i\\frac{2\\pi s}{N}\\right)$，其中 $s = 0, 1, 2, \\dots$ 為整數。（代入驗證一下：$C^N = \\exp(i 2\\pi s) = 1$，完全正確！）',
        '既然移動 $a$ 會跑出一個相位因子 $\\exp\\!\\left(i\\frac{2\\pi s}{N}\\right)$，我們就能把整個波函數寫成 **Eq. (10)**：$\\psi(x) = u_k(x)\\exp\\!\\left(i\\frac{2\\pi sx}{Na}\\right)$。對比 Eq. (7)，這裡的 $k$ 正是 $\\frac{2\\pi s}{Na}$。',
        '老師為了讓大家百分之百確信，特別在黑板寫了一段紅圈標題 **Test**，把 Eq. (10) 直接代入 $x + a$ 檢驗：指數拆開後跑出 $\\exp\\!\\left(\\frac{i 2\\pi sa}{Na}\\right) = \\exp\\!\\left(\\frac{i 2\\pi s}{N}\\right) = C$，再加上 $u_k(x+a) = u_k(x)$，結果不多不少正好等於 $C\\psi(x)$！這就證明了 **Eq. (7) — Bloch\'s theorem（布洛赫定理）**完全正確（註：板書筆誤寫為 Block\'s theorem，正確拼法為 Bloch\'s theorem）。',
      ],
      boardContent: [
        {
          type: 'derivation',
          label: '由平移關係與週期邊界條件推導 Eq. (8)–(10)',
          steps: [
            {
              text: '位能週期為 $a$，故波函數平移 $a$ 後僅差一常數因子 $C$（Eq. 8）：',
              latex: '\\psi(x + a) = C\\,\\psi(x) \\qquad (8)',
            },
            {
              text: '電子繞環一圈（平移 $Na$ 回到原點）：',
              latex: '\\psi(x + Na) = C^N \\psi(x) = \\psi(x)',
            },
            {
              text: '因此 $C^N = 1$，其解為複數單位根（Eq. 9）：',
              latex: 'C^N = 1, \\quad \\text{or} \\quad C = \\exp\\!\\left(i\\frac{2\\pi s}{N}\\right), \\quad s = 0, 1, 2, \\dots \\qquad (9)',
            },
            {
              text: '將波函數寫為平面波與週期函數的乘積（Eq. 10，對應 $k = 2\\pi s / Na$）：',
              latex: '\\psi(x) = u_k(x) \\exp\\!\\left(i\\frac{2\\pi s x}{Na}\\right) \\qquad (10)',
            },
          ],
        },
        {
          type: 'derivation',
          label: 'Test：直接代入驗證 Eq. (10) 滿足 Eq. (8)',
          steps: [
            {
              text: '將 $x \\to x + a$ 代入 Eq. (10)：',
              latex: '\\psi(x+a) = u_k(x+a)\\exp\\!\\left[\\frac{i 2\\pi s(x+a)}{Na}\\right]',
            },
            {
              text: '將指數項拆分為 $x$ 與 $a$ 兩項乘積：',
              latex: '= u_k(x+a)\\exp\\!\\left(\\frac{i 2\\pi sx}{Na}\\right)\\exp\\!\\left(\\frac{i 2\\pi sa}{Na}\\right)',
            },
            {
              text: '約分 $a$ 後，後方指數項恰好等於常數 $C = \\exp(i2\\pi s/N)$：',
              latex: '= C\\,u_k(x+a)\\exp\\!\\left(\\frac{i 2\\pi sx}{Na}\\right)',
            },
            {
              text: '利用 $u_k$ 的晶格週期性 $u_k(x+a) = u_k(x)$：',
              latex: '= C\\,u_k(x)\\exp\\!\\left(\\frac{i 2\\pi sx}{Na}\\right) = C\\,\\psi(x)',
            },
          ],
        },
        {
          type: 'note',
          label: 'Bloch\'s Theorem（布洛赫定理）完整陳述',
          text: 'Eq. (7) is called **Bloch\'s theorem**.\nThe eigenfunctions of the wave equation for a periodic potential are the product of a **plane wave** $\\exp(i\\mathbf{k}\\cdot\\mathbf{r})$ and a **function $u_k(\\mathbf{r})$ with the periodicity of the crystal lattice** (periodic in $a$ in 1D, or $\\mathbf{a}, \\mathbf{b}, \\mathbf{c}$ in 3D).',
        },
      ],
      quiz: [
        {
          id: 'ch7-3-q4',
          question: '在證明 Bloch 定理時，為什麼常數 $C$ 必須滿足 $C^N = 1$？',
          options: [
            '因為波函數平移 $N$ 個晶格常數 $Na$ 後繞環回到原點，必須滿足 $\\psi(x+Na)=\\psi(x)$',
            '因為電子能量必須大於位能 $U_0$',
            '因為平移常數 $C$ 的定義是 $1/N$',
            '因為波函數必須在所有晶格點上等於零',
          ],
          answerIndex: 0,
          explanation: '每次平移 $a$ 乘上一次 $C$，故 $\\psi(x+Na) = C^N\\psi(x)$。由於圓環總長為 $Na$，繞行一圈回到原點必須有 $\\psi(x+Na)=\\psi(x)$，所以 $C^N=1$。',
        },
        {
          id: 'ch7-3-q5',
          question: '在 Eq. (10) 的 Test 驗證中，把 $\\psi(x+a)$ 化簡回 $C\\psi(x)$ 時用到了哪兩個關鍵步驟？',
          options: [
            '取實部與令 $u_k(x) = 0$',
            '將 $\\exp(i2\\pi sa/Na)$ 辨識為常數 $C$，並利用週期性 $u_k(x+a) = u_k(x)$',
            '令 $N \\to 1$ 並忽略指數項',
            '使用 Bragg 反射條件 $k = \\pi/a$',
          ],
          answerIndex: 1,
          explanation: '展開指數得到 $\\exp(i2\\pi sa/Na) = \\exp(i2\\pi s/N) = C$，再加上 $u_k(x+a) = u_k(x)$，即可直接回到 $C\\psi(x)$。',
        },
        {
          id: 'ch7-3-q6',
          question: '根據 Eq. (10) $\\psi(x) = u_k(x)\\exp\\!\\left(i\\frac{2\\pi sx}{Na}\\right)$，它所對應的一維波向量 $k$ 為何？',
          options: [
            '$k = \\frac{2\\pi s}{a}$',
            '$k = \\frac{2\\pi s}{Na}$',
            '$k = \\frac{\\pi N}{a}$',
            '$k = \\frac{s}{Na}$',
          ],
          answerIndex: 1,
          explanation: '與 Eq. (7) 的 $\\exp(ikx)$ 比對可知 $k = \\frac{2\\pi s}{Na}$，其中 $s$ 為整數。',
        },
      ],
    },
    {
      id: 'ch7-3-s3',
      title: 'Kronig–Penney 模型設定：方井週期位能與區域 I 解（Eq. 11–13）',
      timestampStart: '27:12',
      timestampEnd: '38:14',
      plainExplanation: [
        '證明完 Bloch 定理後，課本引入一個非常經典的模型——**Kronig–Penney model（克羅尼格–潘尼模型）**，以兩位物理學家的姓氏命名。它把真實晶體複雜的原子位能簡化成**週期排列的方形位能井（square-well periodic potential）**，用來示範如何**定量算出能隙**。',
        '老師這裡特別給大家一個務實的提醒：他剛跟成大物理張泰榕教授團隊的學生確認過，**現代能帶結構計算已經完全不用這個模型了**，所以它純粹是教學用（for teaching）。但就算是教學模型，後面推導也有點繁瑣（a bit tedious），我們要一步步看清楚。',
        '先定義位能形狀：每個晶格週期長度為 **$a + b$**。在位能井區域 $0 < x < a$ 內位能 $U(x) = 0$；在位能障壁區域 $-b < x < 0$ 內位能為固定高度 $U(x) = U_0$。',
        '列出這個週期位能下的**一維非時變薛丁格方程式 Eq. (11)**：$-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2} + U(x)\\psi = E\\psi$。回想第六章講自由電子時也有幾乎一樣的式子，但當時沒有位能項 $U(x)\\psi$，所以能量很好算；現在 $U(x)$ 不能忽略了！',
        '我們先從比較簡單的地方下手——**區域 I（$0 < x < a$，$U = 0$）**。因為這裡位能為零，方程式退回自由電子的形式，通解（**Eq. 12**）就是向右行進（outgoing）與向左行進（incoming）兩道平面波的線性疊加：$\\psi = A e^{iKx} + B e^{-iKx}$，對應的能量關係（**Eq. 13**）是 $E = \\frac{\\hbar^2 K^2}{2m}$。特別留意：**這裡用的是大寫 $K$！** 老師補充：如果係數 $A = B$，就形成駐波（standing wave），對應布里淵區邊界的情況；一般而言 $A$ 和 $B$ 不同。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '老師提醒：Kronig–Penney 模型的定位',
          text: '本模型為教學用（for teaching），提供能隙的定量計算概念。**現代能帶結構計算已不再使用此模型**，但推導過程能完整訓練週期邊界條件與 Bloch 定理的應用。',
        },
        {
          type: 'diagram',
          label: 'Kronig–Penney 方井週期位能 U(x) 與能量 E < U₀ 穿隧示意',
          svg: `<svg viewBox="0 0 640 245" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-73-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Axes -->
  <line x1="40" y1="185" x2="610" y2="185" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-73-2)"/>
  <line x1="280" y1="215" x2="280" y2="30" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-73-2)"/>
  <text x="616" y="190" font-family="serif" font-size="16" font-style="italic" fill="#0f172a">x</text>
  <text x="272" y="26" text-anchor="end" font-family="serif" font-size="15" font-style="italic" fill="#0f172a">U(x)</text>
  <!-- Square-well periodic potential -->
  <path d="M 60 185 L 70 185 L 70 65 L 130 65 L 130 185 L 220 185 L 220 65 L 280 65 L 280 185 L 370 185 L 370 65 L 430 65 L 430 185 L 520 185 L 520 65 L 580 65 L 580 185 L 595 185" fill="none" stroke="#0f766e" stroke-width="2.6"/>
  <!-- Shaded barriers -->
  <rect x="70" y="65" width="60" height="120" fill="#0f766e" fill-opacity="0.08"/>
  <rect x="220" y="65" width="60" height="120" fill="#0f766e" fill-opacity="0.08"/>
  <rect x="370" y="65" width="60" height="120" fill="#0f766e" fill-opacity="0.08"/>
  <rect x="520" y="65" width="60" height="120" fill="#0f766e" fill-opacity="0.08"/>
  <!-- U0 dashed line -->
  <line x1="58" y1="65" x2="592" y2="65" stroke="#ca8a04" stroke-width="1.2" stroke-dasharray="5,4"/>
  <text x="598" y="69" font-family="serif" font-size="14" font-weight="bold" fill="#b45309">U₀</text>
  <!-- Electron energy E < U0 + decay illustration -->
  <line x1="150" y1="128" x2="220" y2="128" stroke="#2563eb" stroke-width="2"/>
  <path d="M 220 128 Q 246 155 280 162" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3"/>
  <line x1="280" y1="162" x2="365" y2="162" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3,3"/>
  <text x="184" y="120" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#2563eb">E &lt; U₀</text>
  <text x="250" y="143" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">衰減</text>
  <!-- x-axis ticks -->
  <text x="220" y="203" text-anchor="middle" font-family="serif" font-size="14" fill="#0f172a">−b</text>
  <text x="280" y="203" text-anchor="middle" font-family="serif" font-size="14" fill="#0f172a">0</text>
  <text x="370" y="203" text-anchor="middle" font-family="serif" font-size="14" fill="#0f172a">a</text>
  <text x="430" y="203" text-anchor="middle" font-family="serif" font-size="14" fill="#0f172a">a+b</text>
  <!-- Region labels -->
  <text x="250" y="54" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0f766e">U = U₀（區域 II）</text>
  <text x="325" y="176" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#1e293b">U = 0（區域 I）</text>
  <text x="400" y="54" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#475569">下一週期</text>
  <!-- Period bracket -->
  <line x1="220" y1="222" x2="370" y2="222" stroke="#475569" stroke-width="1.3"/>
  <line x1="220" y1="217" x2="220" y2="227" stroke="#475569" stroke-width="1.3"/>
  <line x1="370" y1="217" x2="370" y2="227" stroke="#475569" stroke-width="1.3"/>
  <text x="295" y="238" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#475569">一個週期長度 = a + b</text>
</svg>`,
        },
        {
          type: 'equation',
          label: '一維非時變薛丁格方程式（課本 Eq. (11)）',
          latex: '-\\frac{\\hbar^2}{2m}\\frac{d^2\\psi}{dx^2} + U(x)\\psi = E\\psi \\qquad (11)',
          note: '與 Ch6 自由電子相比，這裡多了週期位能項 U(x)ψ，不可忽略。',
        },
        {
          type: 'equation',
          label: '區域 I（0 < x < a, U = 0）通解與能量（Eq. 12–13）',
          latex: '\\psi = A e^{iKx} + B e^{-iKx} \\qquad (12), \\qquad E = \\frac{\\hbar^2 K^2}{2m} \\qquad (13)',
          note: 'A、B 分別為向右與向左傳播平面波的振幅係數；若 A = B 則為駐波（對應區邊界）。注意這裡是大寫 K。',
        },
      ],
      quiz: [
        {
          id: 'ch7-3-q7',
          question: '在老師所畫的 Kronig–Penney 方井週期位能模型中，整個週期位能 $U(x)$ 的空間週期長度是多少？',
          options: [
            '$a$',
            '$b$',
            '$a + b$',
            '$Na$',
          ],
          answerIndex: 2,
          explanation: '位能井區域為 $0 < x < a$（寬度 $a$），位能障壁區域為 $-b < x < 0$（寬度 $b$），故整個週期位能每隔 $a + b$ 重複一次。',
        },
        {
          id: 'ch7-3-q8',
          question: '在區域 I（$0 < x < a, U = 0$）的通解 $\\psi = A e^{iKx} + B e^{-iKx}$ 中，若係數 $A = B$ 代表什麼物理意義？',
          options: [
            '電子完全靜止不動，動能為零',
            '向左與向右傳播波等幅疊加形成駐波，對應布里淵區邊界情況',
            '電子能量 $E$ 必大於位能障壁 $U_0$',
            '位能障壁寬度 $b$ 等於零',
          ],
          answerIndex: 1,
          explanation: '老師在 37:14–37:43 說明：若 $A = B$， outgoing 與 incoming 平面波等幅疊加形成駐波（standing wave），對應布里淵區邊界的情況；一般情況下 $A \\neq B$。',
        },
        {
          id: 'ch7-3-q9',
          question: '關於 Kronig–Penney 模型在固態物理中的定位，下列敘述何者正確？',
          options: [
            '現代所有第一原理能帶計算軟體仍以 Kronig–Penney 模型為核心',
            '它純粹用於教學，提供能隙定量計算的基本物理概念，現代能帶計算已不再使用',
            '它只適用於自由電子氣，完全無法描述能隙',
            '它的推導完全不需要使用薛丁格方程式',
          ],
          answerIndex: 1,
          explanation: '老師在 29:03–29:19 明確指出，已向成大物理張泰榕教授團隊學生確認，現代能帶計算不再使用 Kronig–Penney 模型，此處純屬教學用途。',
        },
      ],
    },
    {
      id: 'ch7-3-s4',
      title: '區域 II（−b < x < 0, U = U₀）：量子穿隧與指數衰減解（Eq. 14–15）',
      timestampStart: '38:14',
      timestampEnd: '45:06',
      plainExplanation: [
        '接下來處理比較難的部分：**區域 II（$-b < x < 0$，$U = U_0$）**。在這個位能障壁區域內，假設電子的總能量 $E$ 低於障壁高度 $U_0$（即 $E < U_0$）。',
        '先用**古典力學**想：如果一顆電子能量不夠高（$E < U_0$），它撞到這堵位能牆就會直接彈回來，完全不可能跑到牆的另一邊。但在**量子力學**裡，電子可以**穿隧（penetrate / tunnel）**進這堵牆！只不過它在障壁裡面不會像在井裡一樣自由振盪，而是會**指數衰減（exponential decay）**。',
        '因此，把 $U(x) = U_0$ 代入 Eq. (11) 整理後得到 $\\frac{d^2\\psi}{dx^2} = \\frac{2m(U_0 - E)}{\\hbar^2}\\psi = Q^2\\psi$。它的通解寫成 **Eq. (14)**：$\\psi = C e^{Qx} + D e^{-Qx}$。',
        '同樣地，這裡有兩項：一項是向右衰減/增長，另一項是向左衰減/增長（係數分別為 $C$ 與 $D$）。而實數衰減常數 $Q$ 的定義就是 **Eq. (15)**：$U_0 - E = \\frac{\\hbar^2 Q^2}{2m}$。',
        '老師特別提醒大家把 **Eq. (12)** 和 **Eq. (14)** 放在一起比較：兩者長得極像，**唯一的差別就是 Eq. (12) 指數裡有虛數單位 $i$（代表振盪的平面波），Eq. (14) 沒有 $i$（代表指數衰減函數）！**',
      ],
      boardContent: [
        {
          type: 'table',
          label: '古典力學 vs. 量子力學（當 E < U₀ 時）',
          headers: ['面向', '古典力學', '量子力學（區域 II）'],
          rows: [
            ['能否進入 $U_0$ 障壁', '不能，必須 $E > U_0$ 才能越過', '可以穿隧（penetrate）進入障壁'],
            ['障壁內波函數行為', '機率為零', '指數衰減（exponential decay）'],
            ['數學形式', '無解', '$\\psi = C e^{Qx} + D e^{-Qx}$（無虛數 $i$）'],
          ],
        },
        {
          type: 'equation',
          label: '區域 II（−b < x < 0, U = U₀）通解與 Q 的定義（Eq. 14–15）',
          latex: '\\psi = C e^{Qx} + D e^{-Qx} \\qquad (14), \\qquad U_0 - E = \\frac{\\hbar^2 Q^2}{2m} \\qquad (15)',
          note: '比較 Eq. (12) 與 Eq. (14)：形式幾乎相同，只差在指數上有沒有虛數單位 i。',
        },
      ],
      quiz: [
        {
          id: 'ch7-3-q10',
          question: '在區域 II（$-b < x < 0, U = U_0$，且 $E < U_0$）中，Eq. (14) $\\psi = C e^{Qx} + D e^{-Qx}$ 與區域 I 的 Eq. (12) 最大差異是什麼？',
          options: [
            'Eq. (14) 多了一個時間因子 $e^{-i\\omega t}$',
            'Eq. (14) 指數項沒有虛數單位 $i$，因此描述的是指數衰減／增長而非振盪平面波',
            'Eq. (14) 的係數必須滿足 $C = -D$',
            'Eq. (14) 只有一項，不包含反向波',
          ],
          answerIndex: 1,
          explanation: '老師在 44:45–45:00 強調：Eq. (12) 與 Eq. (14) 形式非常相似，唯一差別在於 Eq. (12) 有 $i$（平面波振盪），Eq. (14) 沒有 $i$（實指數衰減函數）。',
        },
        {
          id: 'ch7-3-q11',
          question: '根據 Eq. (15)，當電子能量 $E < U_0$ 時，實數常數 $Q$ 與位能差 $U_0 - E$ 的關係為何？',
          options: [
            '$U_0 - E = \\frac{\\hbar^2 Q^2}{2m}$',
            '$E - U_0 = \\frac{\\hbar^2 Q^2}{2m}$',
            '$U_0 - E = \\frac{\\hbar Q}{2m}$',
            '$U_0 + E = \\frac{\\hbar^2 Q^2}{2m}$',
          ],
          answerIndex: 0,
          explanation: '直接核對板書 Eq. (15)：$U_0 - E = \\frac{\\hbar^2 Q^2}{2m}$，因為 $E < U_0$，左式為正，保證 $Q$ 為實數。',
        },
        {
          id: 'ch7-3-q12',
          question: '當電子能量 $E < U_0$ 時，為什麼在量子力學中區域 II 內仍可能找到電子？',
          options: [
            '因為位能障壁高度 $U_0$ 會隨時間自動降為零',
            '因為量子力學允許波函數以指數衰減的方式穿隧（penetrate）進入障壁',
            '因為電子的質量在障壁內變成負數',
            '因為古典力學本來就允許 $E < U_0$ 的電子穿過障壁',
          ],
          answerIndex: 1,
          explanation: '古典力學中 $E < U_0$ 的電子無法越過障壁；但量子力學允許電子穿隧進入障壁，其波函數呈指數衰減形式（Eq. 14）。',
        },
      ],
    },
    {
      id: 'ch7-3-s5',
      title: '套用 Bloch 定理連結相鄰週期（Eq. 16）與求解藍圖',
      timestampStart: '45:06',
      timestampEnd: '49:45',
      plainExplanation: [
        '現在我們手上有兩段區域的解：區域 I（Eq. 12，涵蓋 $0 < x < a$）與區域 II（Eq. 14，涵蓋 $-b < x < 0$）。但別忘了，這只是**一個晶格週期**，我們要的是貫穿整顆晶體的**完整波函數**！',
        '這個完整波函數必須滿足前面證明的 **Bloch\'s theorem（布洛赫定理）**。因為整個方井位能每隔 **$a + b$** 就重複一次，所以下一個障壁區間（$a < x < a+b$）的波函數，必須等於前一個障壁區間（$-b < x < 0$）的波函數乘上一個 Bloch 相位因子 $e^{ik(a+b)}$，寫成 **Eq. (16)**：$\\psi(a < x < a+b) = \\psi(-b < x < 0)\\,e^{ik(a+b)}$。',
        '老師在這裡停下來特別叮嚀一個**非常容易搞錯的符號細節**：指數上的 **$k$ 是小寫 $k$（Bloch 波向量），絕對不是 Eq. (12) 裡面那個大寫 $K$！** 寫推導時一定要分清楚。',
        '最後盤點一下我們目前的進度：手上有 **Eq. (12)、Eq. (14)、Eq. (16)**，但未知係數共有四個：**$A, B, C, D$**。在代數上，要解出四個未知數，就必須建立 **4 個獨立方程式**（下一講會利用 $x = 0$ 與 $x = a$ 兩處邊界上波函數 $\\psi$ 與一階導數 $d\\psi/dx$ 連續來建立這 4 個方程式）。講到這裡，老師宣布中場休息 10 分鐘。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '套用 Bloch 定理連結相鄰障壁區間（課本 Eq. (16)）',
          latex: '\\psi(a < x < a+b) = \\psi(-b < x < 0)\\,e^{ik(a+b)} \\qquad (16)',
          note: '⚠️ 符號警示：指數上的 k 是小寫 k（Bloch wave vector），不是 Eq. (12)–(13) 的大寫 K！',
        },
        {
          type: 'diagram',
          label: '區域 I、II 與相鄰週期區間的 Bloch 連接與未知數藍圖',
          svg: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-73-3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Region II -->
  <rect x="28" y="48" width="165" height="92" rx="6" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.8"/>
  <text x="110" y="72" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#0f766e">區域 II：−b &lt; x &lt; 0</text>
  <text x="110" y="96" text-anchor="middle" font-family="serif" font-size="13.5" fill="#0f172a">ψ = C e^{Qx} + D e^{−Qx}</text>
  <text x="110" y="122" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#475569">Eq. (14)｜未知數：C, D</text>
  <!-- Region I -->
  <rect x="218" y="48" width="180" height="92" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
  <text x="308" y="72" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#2563eb">區域 I：0 &lt; x &lt; a</text>
  <text x="308" y="96" text-anchor="middle" font-family="serif" font-size="13.5" fill="#0f172a">ψ = A e^{iKx} + B e^{−iKx}</text>
  <text x="308" y="122" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#475569">Eq. (12)｜未知數：A, B（大寫 K）</text>
  <!-- Next Barrier -->
  <rect x="423" y="48" width="189" height="92" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
  <text x="517" y="72" text-anchor="middle" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#b45309">下一障壁：a &lt; x &lt; a+b</text>
  <text x="517" y="96" text-anchor="middle" font-family="serif" font-size="13" fill="#0f172a">ψ(II) · exp[ik(a+b)]</text>
  <text x="517" y="122" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#475569">Eq. (16)｜小寫 k（Bloch）</text>
  <!-- Boundary lines labels -->
  <text x="205" y="158" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626">x = 0</text>
  <text x="410" y="158" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626">x = a</text>
  <!-- Bloch arc -->
  <path d="M 110 44 Q 315 6 517 44" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3" marker-end="url(#arr-73-3)"/>
  <text x="315" y="21" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#dc2626">平移一個週期 (a+b)：乘上 exp[ik(a+b)]</text>
  <!-- Bottom summary -->
  <text x="320" y="186" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#334155">下一講目標：在 x = 0 與 x = a 建立 ψ 與 dψ/dx 連續的 4 個獨立方程式，消去 A, B, C, D</text>
</svg>`,
        },
        {
          type: 'table',
          label: '符號區分總整理：大寫 K vs. 小寫 k vs. Q',
          headers: ['符號', '出現位置', '物理意義', '定義式'],
          rows: [
            ['大寫 $K$', 'Eq. (12)–(13)，區域 I（$U=0$）', '位能井內的平面波波向量', '$E = \\frac{\\hbar^2 K^2}{2m}$'],
            ['實數 $Q$', 'Eq. (14)–(15)，區域 II（$U=U_0$）', '位能障壁內的指數衰減常數', '$U_0 - E = \\frac{\\hbar^2 Q^2}{2m}$'],
            ['小寫 $k$', 'Eq. (16)，Bloch 相位因子', '整個週期晶格的 Bloch 波向量', '$\\psi(x+a+b)=\\psi(x)e^{ik(a+b)}$'],
          ],
        },
      ],
      quiz: [
        {
          id: 'ch7-3-q13',
          question: '在 Eq. (16) $\\psi(a < x < a+b) = \\psi(-b < x < 0)\\,e^{ik(a+b)}$ 中，指數上的 $k$ 代表什麼？',
          options: [
            '與 Eq. (12) 完全相同的大寫 $K$（井內波向量）',
            '整個晶體週期位能的 Bloch 波向量（小寫 $k$）',
            '位能障壁的指數衰減常數 $Q$',
            '晶格常數 $a$ 的倒數 $1/a$',
          ],
          answerIndex: 1,
          explanation: '老師在 48:02–48:18 特別提醒：Eq. (16) 的 $k$ 是小寫 $k$（Bloch wave vector），與 Eq. (12)–(13) 位能井內的大寫 $K$ 不同，不可混用。',
        },
        {
          id: 'ch7-3-q14',
          question: '為什麼 Eq. (16) 中的平移距離是 $a + b$ 而不是只有 $a$？',
          options: [
            '因為 Kronig–Penney 方井位能的晶格週期是 $a + b$',
            '因為晶體總長度是 $a + b$',
            '因為電子在井內的波長等於 $a + b$',
            '因為 $b$ 是電子質量修正項',
          ],
          answerIndex: 0,
          explanation: 'Bloch 定理中的平移必須等於位能的週期；此模型包含寬度 $a$ 的井與寬度 $b$ 的障壁，故週期為 $a + b$。',
        },
        {
          id: 'ch7-3-q15',
          question: '在本集結尾，寫完 Eq. (12)、(14)、(16) 後，我們還需要多少個獨立方程式才能求解 $A, B, C, D$？',
          options: [
            '2 個',
            '3 個',
            '4 個',
            '只需要 Eq. (16) 這 1 個就足夠',
          ],
          answerIndex: 2,
          explanation: '老師在 49:17–49:33 指出：目前有 $A, B, C, D$ 四個未知係數，因此需要 4 個獨立方程式才能求解（將於下一講用邊界連續條件建立）。',
        },
      ],
    },
  ],
};
