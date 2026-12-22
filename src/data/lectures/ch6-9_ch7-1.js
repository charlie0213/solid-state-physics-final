export default {
  id: 'ch6-9_ch7-1',
  code: 'CH6-9 & CH7-1',
  chapter: 6,
  title: '磁場中的運動方程式、迴旋頻率、霍爾效應（Hall Effect）與第七章近自由電子模型序幕',
  date: '2026-11-30',
  duration: '50:57',
  youtubeId: '1IEhyhPod5I',
  youtubeUrl: 'https://www.youtube.com/watch?v=1IEhyhPod5I',
  overview:
    '本集為第六章（自由電子費米氣體）的壓軸收尾，並正式開啟第七章「能帶（Energy Bands）」。前半段把上一集的無碰撞磁場運動方程式加上碰撞弛豫項（1/τ），展開成含 B = (0, 0, Bz) 的三維分量方程式（Eq. 50–51）；在穩態 dv/dt = 0 下推導出 Eq. 52，並藉由因次分析定義出迴旋頻率（cyclotron frequency）ω = eBz/m，說明磁場會使 x 與 y 方向速度相互耦合。接著完整推導霍爾效應（Hall effect）：利用四點法幾何與 y 方向開路條件（vy = 0）得到橫向霍爾電場 Ey（Eq. 53），並定義與計算霍爾係數 RH = Ey/(jxBz) = −1/(ne)（Eq. 55），強調 RH 能直接量測載子密度 n，區分金屬（~10²² cm⁻³）與半金屬／半導體（10¹⁶–10¹⁸ cm⁻³），更是半導體廠檢驗晶圓純度的關鍵指標。下課前老師交代第六章作業為第 1、2、7 題（一週內繳交），最後進入第七章「近自由電子模型（Nearly free electron model）」，回顧自由電子能量色散、週期邊界波向量與平面波函數（Eq. 1–3）。',
  examHighlights: [
    {
      tag: '易錯細節',
      title: '外加磁場時，永遠將磁場方向定義為 z 軸',
      detail:
        '晶體的 x, y, z 軸原本可任意選取，但一旦外加均勻磁場，標準做法是一律令磁場方向為 z 軸，寫成 B = (0, 0, Bz)，以大幅簡化外積 v × B 的分量計算。',
      timestamp: '04:52',
      seconds: 292,
    },
    {
      tag: '核心定義',
      title: '迴旋頻率（Cyclotron Frequency）ω = eBz / m 的因次來源',
      detail:
        '從穩態方程式 Eq. (52) 的左側單位為速度 [v] 可知，(eBz/m)·τ 必須無因次，因此 eBz/m 的單位必為 1/時間（角頻率），定義為迴旋頻率 ω。注意 z 方向速度 vz = −(eτ/m)Ez 完全不受 Bz 影響。',
      timestamp: '11:17',
      seconds: 677,
    },
    {
      tag: '必考推導',
      title: '霍爾效應關鍵條件：y 方向無電流（vy = 0）與 Ey = −ωτEx',
      detail:
        '樣品在 y 方向開路，載子無法流出，因此穩態下 vy = 0。代入 Eq. (52) 的第二式可得 Ey = (mω/e)vx，再將第一式（vy = 0）的 vx = −(eτ/m)Ex 代入，推得 Eq. (53)：Ey = −ωτEx = −(eBzτ/m)Ex。',
      timestamp: '27:49',
      seconds: 1669,
    },
    {
      tag: '必考公式',
      title: '霍爾係數 RH = −1/(ne)：τ 與 m 完全消去',
      detail:
        '定義 RH ≡ Ey / (jx Bz)，將 Eq. (53) 與 jx = (ne²τ/m)Ex 代入後，m、τ、Ex、Bz 與一個 e 全數約掉，只剩 RH = −1/(ne)（Eq. 55）。這代表不必知道有效質量或碰撞時間，量測霍爾電壓即可直接求得載子密度 n。',
      timestamp: '37:45',
      seconds: 2265,
    },
    {
      tag: '數量級常識',
      title: '金屬與半導體的載子密度 n 差了 4–6 個數量級',
      detail:
        '金屬的載子密度約 10²² cm⁻³（接近亞佛加厥數密度等級）；半金屬或半導體約 10¹⁶–10¹⁸ cm⁻³。半導體晶圓若在無塵室中混入雜質，n 值會異常升高，因此產線會以 RH 量測品管。',
      timestamp: '39:58',
      seconds: 2398,
    },
    {
      tag: '作業提示',
      title: '第六章作業：第 1、2、7 題（一週內繳交）',
      detail:
        '老師於 CH6 結束時在黑板寫下 Homework: 1, 2, 7，並叮嚀照慣例於一週內繳交。',
      timestamp: '42:56',
      seconds: 2576,
    },
    {
      tag: '章節銜接',
      title: '第七章核心問題：為何絕緣體在布里淵區邊界會打開能隙？',
      detail:
        '第七章採「近自由電子模型」（nearly free electron model），將離子核心（ion cores）的週期位能視為弱微擾（weak perturbation），並從自由電子 Eq. (1)–(3) 出發推導能隙（energy gap）的起源。',
      timestamp: '44:11',
      seconds: 2651,
    },
  ],
  sections: [
    {
      id: 'ch6-9_ch7-1-s1',
      title: '含碰撞項的磁場運動方程式（Eq. 48 & Eq. 50–51）',
      timestampStart: '00:06',
      timestampEnd: '08:04',
      plainExplanation: [
        '延續上一集（CH6-8）結尾的「無碰撞」磁場運動方程式，這堂課一開始把現實中必然存在的散射／碰撞阻力加回來。想像你在推一個球：如果沒有摩擦力，推力全部變成加速度（$d\\vec{v}/dt$）；一旦有空氣阻力或碰撞摩擦，就需要額外一項代表「阻尼」的項，大小正比於當前位移或速度除以平均碰撞時間 $\\tau$。',
        '在 $k$ 空間中，外加電磁場會把整顆 **費米球（Fermi surface）** 平移 $\\delta\\vec{k}$。Eq. (48) 中的 $\\frac{d}{dt}$ 項描述費米面的整體平移加速，而 $\\frac{1}{\\tau}$ 項則是碰撞造成的摩擦力（friction by collisions），也就是電阻的微觀來源。',
        '把動量關係 $\\hbar\\delta\\vec{k} = m\\vec{v}$ 與勞倫茲力 $\\vec{F} = -e(\\vec{E} + \\vec{v}\\times\\vec{B})$ 代入，就得到完整的半經典運動方程式 **Eq. (50)**。',
        '接著老師提醒一個幾乎所有磁場問題都會用的約定：雖然晶體座標軸可以自由選定，但**只要外加磁場，我們一律把磁場方向訂為 $z$ 軸**，即 $\\vec{B} = (0, 0, B_z)$。這樣外積 $\\vec{v}\\times\\vec{B}$ 只有 $x$ 與 $y$ 分量非零，$z$ 分量完全不受磁場影響，直接展開得到三個分量方程式 **Eq. (51)**。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '黑板左側殘留（承接 CH6-8）',
          text: 'Normal electron–phonon collision：$\\mathbf{k}\' = \\mathbf{k} + \\mathbf{q}$；Umklapp scattering：$\\mathbf{k}\' = \\mathbf{k} + \\mathbf{q} + \\mathbf{G}$，高溫下造成 $\\rho_L \\sim T$。',
        },
        {
          type: 'equation',
          label: '無碰撞磁場運動方程式（CH6-8 複習）',
          latex: '\\vec{F} = m\\frac{d\\vec{v}}{dt} = \\hbar\\frac{d\\vec{k}}{dt} = -e\\left(\\vec{E} + \\vec{v}\\times\\vec{B}\\right)',
        },
        {
          type: 'equation',
          label: 'Eq. (48)：加入碰撞阻力項的運動方程式',
          latex: '\\hbar\\left(\\underbrace{\\frac{d}{dt}}_{\\text{displacement of a Fermi surface}} + \\underbrace{\\frac{1}{\\tau}}_{\\text{friction by collisions}}\\right)\\delta\\vec{k} = \\vec{F} \\qquad -(48)',
          note: '逐字稿在 02:51 處誤辨識為 "equation 40A"，核對 31:50 板書明確為 (48)；"firming surface" 修正為 Fermi surface；"case space" 修正為 k-space。',
        },
        {
          type: 'derivation',
          label: '推導 Eq. (50) 與三分量方程式 Eq. (51)',
          steps: [
            {
              text: '代入電子動量 $\\hbar\\delta\\vec{k} = m\\vec{v}$ 與勞倫茲力 $\\vec{F} = -e(\\vec{E} + \\vec{v}\\times\\vec{B})$，得到 **Eq. (50)**：',
              latex: '\\hbar\\left(\\frac{d}{dt} + \\frac{1}{\\tau}\\right)\\delta\\vec{k} = m\\left(\\frac{d}{dt} + \\frac{1}{\\tau}\\right)\\vec{v} = -e\\left(\\vec{E} + \\vec{v}\\times\\vec{B}\\right) \\qquad -(50)',
            },
            {
              text: '設定磁場平行 $z$ 軸：$\\vec{B} = (0, 0, B_z)$，計算外積 $\\vec{v}\\times\\vec{B}$：',
              latex: '\\vec{v}\\times\\vec{B} = \\begin{vmatrix} \\hat{x} & \\hat{y} & \\hat{z} \\\\ v_x & v_y & v_z \\\\ 0 & 0 & B_z \\end{vmatrix} = \\left(B_z v_y,\\ -B_z v_x,\\ 0\\right)',
            },
            {
              text: '逐分量寫出 Eq. (50)，得到 **Eq. (51)**：',
              latex: '\\begin{aligned} m\\left(\\frac{d}{dt} + \\frac{1}{\\tau}\\right)v_x &= -e(E_x + B_z v_y), \\\\ m\\left(\\frac{d}{dt} + \\frac{1}{\\tau}\\right)v_y &= -e(E_y - B_z v_x), \\\\ m\\left(\\frac{d}{dt} + \\frac{1}{\\tau}\\right)v_z &= -e E_z. \\qquad -(51) \\end{aligned}',
            },
          ],
        },
      ],
      quiz: [
        {
          id: 'ch6-9_ch7-1-q1',
          question: '在含碰撞的運動方程式 $\\hbar\\left(\\frac{d}{dt} + \\frac{1}{\\tau}\\right)\\delta\\vec{k} = \\vec{F}$ 中，$\\frac{1}{\\tau}$ 項代表的物理意義是什麼？',
          options: [
            '外加磁場造成的勞倫茲力',
            '碰撞造成的摩擦阻力（電阻來源）',
            '電子在週期位能中的有效質量修正',
            '費米面在實空間的體積膨脹',
          ],
          answerIndex: 1,
          explanation:
            '$\\tau$ 為碰撞時間（鬆弛時間），$1/\\tau$ 代表單位時間內的碰撞率。板書明確標註該項為 "friction by collisions"，即散射阻力與電阻的來源；d/dt 項則對應費米面（Fermi surface）在 k 空間的平移變化。',
        },
        {
          id: 'ch6-9_ch7-1-q2',
          question: '當外加磁場 $\\vec{B} = (0, 0, B_z)$ 時，外積 $\\vec{v}\\times\\vec{B}$ 的三分量為何？',
          options: [
            '$(-B_z v_y,\\ B_z v_x,\\ 0)$',
            '$(B_z v_y,\\ -B_z v_x,\\ 0)$',
            '$(0,\\ B_z v_z,\\ -B_z v_y)$',
            '$(B_z v_x,\\ B_z v_y,\\ B_z v_z)$',
          ],
          answerIndex: 1,
          explanation:
            '由行列式展開可得：x 分量為 $v_y B_z - v_z(0) = B_z v_y$；y 分量為 $-(v_x B_z - v_z(0)) = -B_z v_x$；z 分量為 $0$。注意 y 分量的負號最容易寫錯。',
        },
        {
          id: 'ch6-9_ch7-1-q3',
          question: '為何在處理晶體的磁場效應時，老師強調「總是」把磁場方向選為 $z$ 軸？',
          options: [
            '因為磁場只能存在於立方晶體的 [001] 方向',
            '因為這樣 $\\vec{B}$ 只有 $B_z$ 分量，能讓 $\\vec{v}\\times\\vec{B}$ 與 Eq. (51) 形式最簡潔',
            '因為電子電荷在 $z$ 方向為正',
            '因為 $x, y$ 方向無法施加電場',
          ],
          answerIndex: 1,
          explanation:
            '晶體座標軸的方向可以自由選擇，將 $\\vec{B}$ 方向訂為 $z$ 軸可令 $B_x = B_y = 0$，使磁力耦合只出現在 $x$–$y$ 平面，$z$ 分量獨立解耦。',
        },
      ],
    },
    {
      id: 'ch6-9_ch7-1-s2',
      title: '穩態解（Eq. 52）與迴旋頻率 Cyclotron Frequency',
      timestampStart: '08:04',
      timestampEnd: '16:24',
      plainExplanation: [
        '接下來我們進入最實用的情況——**穩態（steady state）**，也就是經過極短的暫態後，電子的平均漂移速度不再隨時間改變，滿足 $\\frac{d\\vec{v}}{dt} = 0$。',
        '把 $\\frac{d\\vec{v}}{dt} = 0$ 代入 Eq. (51)，再把兩邊同乘 $\\frac{\\tau}{m}$，就得到非常乾淨的 **Eq. (52)**。',
        '老師在這邊用**因次分析（dimensional analysis）**帶出一個核心新名詞：等號左邊是速度 $v_x$，所以右邊每一項都必須有「速度」的單位。觀察磁場耦合項 $-\\left(\\frac{e B_z}{m}\\right)\\tau v_y$：既然 $v_y$ 已經是速度、$\\tau$ 是時間，那麼括號裡的 $\\frac{e B_z}{m}$ 單位**必定是 $1/\\text{時間}$（頻率）**，才能把 $\\tau$ 的單位消掉！',
        '這個物理量就是大名鼎鼎的 **迴旋頻率（cyclotron frequency）** $\\omega \\equiv \\frac{e B_z}{m}$。從 Eq. (52) 一眼就能看出磁場的物理角色：如果 $B_z = 0$，$x$、$y$、$z$ 三個方向各自獨立，互不干擾；但只要 $B_z \\neq 0$，$v_x$ 會受到 $v_y$ 的貢獻，$v_y$ 也會受到 $v_x$ 的貢獻——也就是**磁場會迫使電子在垂直於 $\\vec{B}$ 的 $x$–$y$ 平面上偏轉／迴旋運動**，而沿著磁場方向的 $v_z$ 則完全不受影響。',
      ],
      boardContent: [
        {
          type: 'derivation',
          label: '穩態條件 dv/dt = 0 → Eq. (52)',
          steps: [
            {
              text: '在穩態（steady state）下，速度不隨時間變化：',
              latex: '\\frac{d\\vec{v}}{dt} = 0',
            },
            {
              text: '將上式代入 Eq. (51)，並把三式同乘 $\\frac{\\tau}{m}$，得到 **Eq. (52)**：',
              latex: '\\begin{aligned} v_x &= -\\frac{e\\tau}{m}E_x - \\boxed{\\frac{e B_z}{m}}\\tau v_y, \\\\ v_y &= -\\frac{e\\tau}{m}E_y + \\boxed{\\frac{e B_z}{m}}\\tau v_x, \\\\ v_z &= -\\frac{e\\tau}{m}E_z. \\qquad -(52) \\end{aligned}',
            },
          ],
        },
        {
          type: 'equation',
          label: '迴旋頻率（Cyclotron Frequency）定義',
          latex: '\\frac{e B_z}{m} \\equiv \\omega \\qquad (\\text{unit: } \\text{s}^{-1})',
          note: '板書以紅框圈起 Eq. (52) 中的 eBz/m，並標註橘字結論："If Bz ≠ 0, electrons move in x–y plane."。',
        },
        {
          type: 'diagram',
          label: '圖解：Bz ≠ 0 時的 x–y 平面速度耦合與 z 方向解耦',
          caption: '外加 Bz 沿 z 軸時，vx 與 vy 透過無因次參數 ωτ 彼此耦合，使電子在 x–y 平面內偏轉；而平行磁場的 vz 僅由 Ez 決定，不受磁場影響。',
          svg: `<svg viewBox="0 0 560 220" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect width="560" height="220" fill="#ffffff" rx="8"/>
  <!-- Left box: x-y plane coupling -->
  <rect x="28" y="34" width="265" height="156" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="160" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">x–y 平面（垂直磁場）</text>
  <!-- vx box -->
  <rect x="52" y="88" width="68" height="44" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="86" y="115" text-anchor="middle" font-size="15" font-weight="700" fill="#1e3a8a">vₓ</text>
  <!-- vy box -->
  <rect x="200" y="88" width="68" height="44" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="234" y="115" text-anchor="middle" font-size="15" font-weight="700" fill="#1e3a8a">vᵧ</text>
  <!-- Top curved arrow vx -> vy -->
  <path d="M 122 96 Q 160 66 198 96" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arrR)"/>
  <text x="160" y="79" text-anchor="middle" font-size="12" font-weight="600" fill="#b91c1c">+ ωτ vₓ</text>
  <!-- Bottom curved arrow vy -> vx -->
  <path d="M 198 124 Q 160 154 122 124" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arrR)"/>
  <text x="160" y="156" text-anchor="middle" font-size="12" font-weight="600" fill="#b91c1c">− ωτ vᵧ</text>
  <text x="160" y="177" text-anchor="middle" font-size="11.5" fill="#475569">B_z ≠ 0 → 相互耦合，在 x–y 平面偏轉</text>
  <!-- Right box: z-axis decoupled -->
  <rect x="320" y="34" width="212" height="156" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="426" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">z 方向（平行磁場）</text>
  <rect x="358" y="88" width="136" height="44" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="426" y="115" text-anchor="middle" font-size="14" font-weight="700" fill="#065f46">v_z = −(eτ/m) E_z</text>
  <text x="426" y="156" text-anchor="middle" font-size="12" fill="#065f46" font-weight="600">不含 B_z 項</text>
  <text x="426" y="177" text-anchor="middle" font-size="11.5" fill="#475569">與磁場完全解耦、不受影響</text>
  <defs>
    <marker id="arrR" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
      <path d="M0,1 L7,4 L0,7 Z" fill="#dc2626"/>
    </marker>
  </defs>
</svg>`,
        },
      ],
      quiz: [
        {
          id: 'ch6-9_ch7-1-q4',
          question: '在 Eq. (52) 的穩態條件中，我們設定了什麼？',
          options: [
            '$\\tau = 0$',
            '$\\frac{d\\vec{v}}{dt} = 0$',
            '$E_x = E_y = 0$',
            '$B_z = 0$',
          ],
          answerIndex: 1,
          explanation:
            '穩態（steady state）定義為平均速度不再隨時間改變，即 $d\\vec{v}/dt = 0$。碰撞時間 $\\tau$ 仍然有限且非零。',
        },
        {
          id: 'ch6-9_ch7-1-q5',
          question: '由 Eq. (52) 進行因次分析，無因次組合是下列哪一個？',
          options: [
            '$\\omega = \\frac{e B_z}{m}$',
            '$\\frac{e B_z}{m}\\tau = \\omega\\tau$',
            '$\\frac{e\\tau}{m}E_x$',
            '$\\frac{m}{e B_z}$',
          ],
          answerIndex: 1,
          explanation:
            '$\\omega = eB_z/m$ 的單位為 $\\text{s}^{-1}$（頻率），乘上時間 $\\tau$（單位 $\\text{s}$）後得到無因次量 $\\omega\\tau$；而 $(e\\tau/m)E_x$ 具有速度單位。',
        },
        {
          id: 'ch6-9_ch7-1-q6',
          question: '當均勻磁場沿 $z$ 軸施加（$B_z \\neq 0$），哪一個速度分量完全不受磁場影響？',
          options: [
            '$v_x$',
            '$v_y$',
            '$v_z$',
            '三個分量都受到磁場影響',
          ],
          answerIndex: 2,
          explanation:
            '磁力 $\\vec{v}\\times\\vec{B}$ 必垂直於 $\\vec{B}$，因此 $z$ 分量沒有磁場項，$v_z = -(e\\tau/m)E_z$ 完全不受 $B_z$ 影響。',
        },
      ],
    },
    {
      id: 'ch6-9_ch7-1-s3',
      title: '霍爾效應（Hall Effect）的物理圖像與橫向電場（Eq. 53）',
      timestampStart: '16:24',
      timestampEnd: '32:01',
      plainExplanation: [
        '接著老師利用剛剛學到的「$x$–$y$ 平面偏轉」，介紹固態物理與實驗室中最著名的磁輸運現象之一——**霍爾效應（Hall effect）**（由物理學家 Edwin Hall 發現）。',
        '想像一塊長條形的金屬樣品，左右兩端接上電流引線 $i^+$、$i^-$，讓電流由左往右（$+x$ 方向）流。如果沒有磁場（$B = 0$），又先忽略碰撞，載子就會直直從左走到右。若照傳統四點法在電流方向放上兩個電壓探針 $V^+$、$V^-$，量到的就是普通的電阻壓降。',
        '現在加上一個**垂直射出黑板**的磁場（$\\vec{B} \\parallel +z$，記作 $\\odot$）。按照老師在黑板上的正電荷示意圖：一顆往右（$+\\hat{x}$）移動的正電荷 $+q$ 會感受到勞倫茲力 $\\vec{F} = q(\\vec{v}\\times\\vec{B})$，方向由右手定則判斷為**向下**（因為 $\\hat{x}\\times\\hat{z} = -\\hat{y}$）。因此正電荷會不斷往樣品**下緣**堆積（形成 $V_H^+$），而**上緣**相對留下負電荷（形成 $V_H^-$）。（老師口誤一瞬說下緣變負，隨即更正為「下緣正、上緣負」。）',
        '上下兩側出現異性電荷堆積後，樣品內部立刻建立起一道**由正指向負（向上）的橫向電場 $\\vec{E}_H$**。當這道電場力剛好抵消勞倫茲磁力時，系統達到穩態，載子不再繼續往邊緣堆積，電流又能筆直前進。此時只要在垂直電流方向（上下兩緣）多接一組電壓探針，就能量到 **霍爾電壓（Hall voltage, $V_H$）**。',
        '回到數學推導（這次用帶負電的電子 $-e$，也就是 Eq. 52）：外加電場 $\\vec{E} = E_x\\hat{x}$、磁場 $\\vec{B} = B_z\\hat{z}$。由於樣品在 $y$ 方向是**開路**，電流無法流出樣品，因此穩態條件為 **$v_y = 0$**。代入 Eq. (52) 第二式算出 $E_y$，再用第一式的 $v_x$ 消掉，就漂亮推導出 **Eq. (53)**。',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: '板書重繪：霍爾效應實驗幾何（B = 0 與 B ≠ 0 比較）',
          caption: '左圖（B = 0）：電流由 i⁺ 流向 i⁻，以 V⁺、V⁻ 量測沿電流方向的一般電阻。右圖（B 沿 +z 射出紙面）：老師以正電荷示意，q(v×B) 使正電荷偏向樣品下緣（V_H⁺），上緣為負（V_H⁻），形成向上的橫向電場，可由垂直電流方向的引線量得霍爾電壓 V_H。',
          svg: `<svg viewBox="0 0 600 265" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect width="600" height="265" fill="#ffffff" rx="8"/>
  <!-- Left panel: B = 0 -->
  <text x="145" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">B = 0（一般四點法電阻）</text>
  <!-- Sample bar left -->
  <rect x="45" y="68" width="200" height="100" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
  <!-- Current leads -->
  <line x1="65" y1="68" x2="65" y2="168" stroke="#64748b" stroke-width="2"/>
  <line x1="225" y1="68" x2="225" y2="168" stroke="#64748b" stroke-width="2"/>
  <!-- Voltage leads -->
  <line x1="112" y1="68" x2="112" y2="168" stroke="#ca8a04" stroke-width="2"/>
  <line x1="178" y1="68" x2="178" y2="168" stroke="#ca8a04" stroke-width="2"/>
  <path d="M 112 68 L 112 52 L 178 52 L 178 68" fill="none" stroke="#dc2626" stroke-width="1.8"/>
  <text x="145" y="47" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">V（縱向壓降）</text>
  <!-- Positive charge going straight -->
  <circle cx="88" cy="118" r="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="88" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">+</text>
  <line x1="100" y1="118" x2="205" y2="118" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrRed)"/>
  <!-- Lead labels -->
  <line x1="65" y1="168" x2="55" y2="200" stroke="#475569" stroke-width="1.5"/>
  <line x1="225" y1="168" x2="235" y2="200" stroke="#475569" stroke-width="1.5"/>
  <line x1="112" y1="168" x2="108" y2="200" stroke="#ca8a04" stroke-width="1.5"/>
  <line x1="178" y1="168" x2="182" y2="200" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="53" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">i⁺</text>
  <text x="108" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#a16207">V⁺</text>
  <text x="182" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#a16207">V⁻</text>
  <text x="237" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">i⁻</text>

  <!-- Right panel: B != 0 -->
  <text x="415" y="30" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">B ≠ 0（⊙ 射出紙面，量測 Hall Voltage）</text>
  <rect x="315" y="68" width="200" height="100" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
  <line x1="335" y1="68" x2="335" y2="168" stroke="#64748b" stroke-width="2"/>
  <line x1="495" y1="68" x2="495" y2="168" stroke="#64748b" stroke-width="2"/>
  <!-- Upper negative charges -->
  <text x="355" y="81" font-size="13" font-weight="700" fill="#2563eb">−  −  −  −  −  −  −</text>
  <!-- Lower positive charges -->
  <text x="352" y="163" font-size="12" font-weight="700" fill="#dc2626">+  +  +  +  +  +  +</text>
  <!-- Vertical Hall electric field arrows -->
  <line x1="365" y1="147" x2="365" y2="90" stroke="#d97706" stroke-width="2" marker-end="url(#arrOrg)"/>
  <line x1="395" y1="147" x2="395" y2="90" stroke="#d97706" stroke-width="2" marker-end="url(#arrOrg)"/>
  <line x1="425" y1="147" x2="425" y2="90" stroke="#d97706" stroke-width="2" marker-end="url(#arrOrg)"/>
  <line x1="455" y1="147" x2="455" y2="90" stroke="#d97706" stroke-width="2" marker-end="url(#arrOrg)"/>
  <line x1="480" y1="147" x2="480" y2="90" stroke="#d97706" stroke-width="2" marker-end="url(#arrOrg)"/>
  <!-- Deflecting curved path of positive charge -->
  <circle cx="350" cy="112" r="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="350" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">+</text>
  <path d="M 358 112 Q 390 116 400 148" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2" marker-end="url(#arrRed)"/>
  <!-- Hall voltage probe top & bottom -->
  <circle cx="415" cy="68" r="4" fill="#ca8a04"/>
  <line x1="415" y1="68" x2="415" y2="52" stroke="#ca8a04" stroke-width="1.8"/>
  <text x="415" y="47" text-anchor="middle" font-size="12" font-weight="700" fill="#a16207">V_H⁻</text>
  <circle cx="415" cy="168" r="4" fill="#ca8a04"/>
  <line x1="415" y1="168" x2="415" y2="196" stroke="#ca8a04" stroke-width="1.8"/>
  <text x="415" y="213" text-anchor="middle" font-size="12" font-weight="700" fill="#a16207">V_H⁺</text>
  <!-- Current leads right -->
  <line x1="335" y1="168" x2="325" y2="200" stroke="#475569" stroke-width="1.5"/>
  <line x1="495" y1="168" x2="505" y2="200" stroke="#475569" stroke-width="1.5"/>
  <text x="323" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">i⁺</text>
  <text x="507" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">i⁻</text>
  <!-- B field symbol -->
  <circle cx="415" cy="240" r="10" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="415" cy="240" r="2.5" fill="#1e293b"/>
  <text x="435" y="244" font-size="12" font-weight="600" fill="#1e293b">B = (0, 0, B_z)</text>
  <!-- Axes triad -->
  <line x1="538" y1="118" x2="574" y2="118" stroke="#334155" stroke-width="1.8" marker-end="url(#arrBlk)"/>
  <text x="580" y="122" font-size="12" font-weight="700" fill="#334155">x</text>
  <line x1="538" y1="118" x2="538" y2="80" stroke="#334155" stroke-width="1.8" marker-end="url(#arrBlk)"/>
  <text x="538" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">y</text>
  <circle cx="538" cy="118" r="5" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
  <circle cx="538" cy="118" r="1.5" fill="#334155"/>
  <text x="530" y="135" font-size="11" font-weight="700" fill="#334155">z</text>
  <defs>
    <marker id="arrRed" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
      <path d="M0,0.5 L6.5,3.5 L0,6.5 Z" fill="#dc2626"/>
    </marker>
    <marker id="arrOrg" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
      <path d="M0,0.5 L6.5,3.5 L0,6.5 Z" fill="#d97706"/>
    </marker>
    <marker id="arrBlk" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
      <path d="M0,0.5 L6.5,3.5 L0,6.5 Z" fill="#334155"/>
    </marker>
  </defs>
</svg>`,
        },
        {
          type: 'derivation',
          label: '利用 vy = 0 推導橫向霍爾電場 Ey（Eq. 53）',
          steps: [
            {
              text: '假設外加電場 $\\vec{E} = E_x\\hat{x}$、磁場 $\\vec{B} = B_z\\hat{z}$。由於電流無法從樣品 $y$ 方向邊界流出，穩態下必有：',
              latex: 'v_y = 0',
            },
            {
              text: '將 $v_y = 0$ 代入 Eq. (52) 的第二式 $v_y = -\\frac{e\\tau}{m}E_y + \\omega\\tau v_x$：',
              latex: '0 = -\\frac{e\\tau}{m}E_y + \\omega\\tau v_x \\implies E_y = \\frac{m\\omega}{e} v_x',
            },
            {
              text: '由 Eq. (52) 的第一式並代入 $v_y = 0$，得 $v_x = -\\frac{e\\tau}{m}E_x$，代回上式得到 **Eq. (53)**：',
              latex: 'E_y = \\frac{m\\omega}{e}\\left(-\\frac{e\\tau}{m}E_x\\right) = -\\omega\\tau E_x = -\\frac{e B_z \\tau}{m} E_x \\qquad -(53)',
            },
          ],
        },
        {
          type: 'note',
          label: '正負號對照小提醒（必看）',
          text: '板書示意圖是用**正電荷**向右移動（$+\\hat{x}$）來直觀解釋：受到向下磁力故下緣帶正電、電場向上（$E_y > 0$）。而 Eq. (53) 則是針對帶負電的**電子（$-e$）**推導（在同樣電流方向 $E_x > 0$ 下，電子向左移動 $-\\hat{x}$，受到的勞倫茲力 $-e(\\vec{v}\\times\\vec{B})$ **一樣向下**，使下緣帶負電、上緣帶正電，因此 $E_y < 0$）。這正是為什麼霍爾電壓的正負號可以直接判斷材料的主要載子是電子（負）還是電洞（正）！',
        },
      ],
      quiz: [
        {
          id: 'ch6-9_ch7-1-q7',
          question: '在霍爾效應的推導中，為什麼可以令 $v_y = 0$？',
          options: [
            '因為磁場強度太弱，無法影響電子',
            '因為樣品在 $y$ 方向開路，穩態下電流無法流出樣品上下邊界',
            '因為我們把 $E_y$ 設為 0',
            '因為電子只會在 $z$ 方向移動',
          ],
          answerIndex: 1,
          explanation:
            '霍爾量測時，$y$ 方向的電壓探針只量測電位差而不導出電流（開路條件），因此穩態下沒有淨電流沿 $y$ 方向流動，即 $v_y = 0$。',
        },
        {
          id: 'ch6-9_ch7-1-q8',
          question: '根據 Eq. (53)，電子系統中的橫向霍爾電場 $E_y$ 與縱向電場 $E_x$ 的關係為何？',
          options: [
            '$E_y = +\\omega\\tau E_x$',
            '$E_y = -\\omega\\tau E_x = -\\frac{e B_z \\tau}{m} E_x$',
            '$E_y = -\\frac{E_x}{\\omega\\tau}$',
            '$E_y = 0$',
          ],
          answerIndex: 1,
          explanation:
            '由 $E_y = (m\\omega/e)v_x$ 與 $v_x = -(e\\tau/m)E_x$ 相乘，m 與 e 消去後即得 $E_y = -\\omega\\tau E_x = -(eB_z\\tau/m)E_x$。',
        },
        {
          id: 'ch6-9_ch7-1-q9',
          question: '在右圖的霍爾樣品幾何中，若電流方向為 $+x$、磁場 $B_z > 0$（射出紙面），且載子為帶負電的電子，穩態時電荷如何分布？',
          options: [
            '下緣累積正電荷，上緣累積負電荷',
            '下緣累積負電荷，上緣累積正電荷',
            '左右兩端累積正負電荷',
            '不會有任何電荷累積',
          ],
          answerIndex: 1,
          explanation:
            '電子漂移方向與電流相反（$-\\hat{x}$），受到勞倫茲力 $\\vec{F} = -e(-v\\hat{x}\\times B_z\\hat{z}) = -e v B_z \\hat{y}$，同樣指向下緣（$-\\hat{y}$）。因此電子累積於下緣（負），上緣留下正電荷，使 $E_y < 0$，與 Eq. (53) 一致。',
        },
      ],
    },
    {
      id: 'ch6-9_ch7-1-s4',
      title: '霍爾係數（Eq. 55）、載子密度量測與第六章作業',
      timestampStart: '32:01',
      timestampEnd: '43:47',
      plainExplanation: [
        '在實驗室裡，我們沿 $x$ 方向送入已知電流密度 $j_x$、沿 $z$ 方向施加已知磁場 $B_z$，並在 $y$ 方向量到霍爾電場 $E_y$。物理學家把這三個直接可控／可測的物理量組合成一個比值，定義為 **霍爾係數（Hall coefficient, $R_H$）**：$R_H \\equiv \\frac{E_y}{j_x B_z}$。',
        '神奇的事情發生了：把上一節得到的 $E_y$（Eq. 53）以及歐姆定律電流密度 $j_x = \\frac{n e^2 \\tau}{m} E_x$ 代進 $R_H$ 的定義式後，分子與分母裡的 $E_x$、$B_z$、$\\tau$、$m$，還有一個 $e$ **全部消得一乾二淨**，最後只留下極其簡潔的 **Eq. (55)**：$R_H = -\\frac{1}{ne}$。',
        '這就是霍爾效應在實驗與工業上如此強大的原因！你根本不需要事先知道材料內部的碰撞時間 $\\tau$ 或有效質量 $m$，只要量出 $R_H$、除以基本電荷 $e = 1.6\\times 10^{-19}\\text{ C}$，就能**直接算出載子密度 $n$**。',
        '老師給出了兩組務必記住的數量級：**金屬**的載子密度極高，約 $10^{22}\\text{ cm}^{-3}$（接近亞佛加厥數每立方公分的等級）；而**半金屬（semimetal）或半導體（semiconductor）**的載子密度則掉到約 $10^{16}\\text{–}10^{18}\\text{ cm}^{-3}$。老師也提到，半導體晶圓廠之所以必須在極度無塵的無塵室（clean room）生產，其中一個主要原因就是避免雜質混入——一旦混入雜質，載子密度 $n$ 就會異常升高，因此廠內會量測 $R_H$ 來把關晶圓品質。',
        '講完霍爾係數後，第六章正式告一段落。老師在黑板寫下 **第六章作業：第 1、2、7 題**，照慣例一週內繳交。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '霍爾係數（Hall Coefficient）定義',
          latex: 'R_H \\equiv \\frac{E_y}{j_x B_z}',
          note: '板書上先寫 B，隨即補寫下標為 Bz 並以方框標示。',
        },
        {
          type: 'derivation',
          label: '推導霍爾係數 Eq. (55)',
          steps: [
            {
              text: '由自由電子導電公式（Drude 模型），沿 $x$ 方向的電流密度為：',
              latex: 'j_x = \\frac{n e^2 \\tau}{m} E_x',
            },
            {
              text: '將 Eq. (53) 與 $j_x$ 代入 $R_H$ 定義式，分子分母消去 $E_x$、$B_z$、$\\tau$、$m$ 與一個 $e$（板書以紅斜線逐項劃掉）：',
              latex: 'R_H = \\frac{E_y}{j_x B_z} = \\frac{-\\dfrac{\\cancel{e}\\cancel{B_z}\\cancel{\\tau}}{\\cancel{m}}\\cancel{E_x}}{\\dfrac{n e^{\\cancel{2}}\\cancel{\\tau}}{\\cancel{m}}\\cancel{E_x}\\cdot\\cancel{B_z}} = -\\frac{1}{n e} \\qquad -(55)',
            },
          ],
        },
        {
          type: 'table',
          label: '板書數值整理：不同材料的載子密度 n',
          headers: ['材料分類', '典型載子密度 $n$（$\\text{cm}^{-3}$）', '物理與應用說明'],
          rows: [
            ['金屬（Metal）', '$\\approx 10^{22}$', '接近亞佛加厥數每立方公分的等級，導電性極高'],
            ['半金屬（Semimetal）／半導體（Semiconductor）', '$10^{16}\\text{–}10^{18}$', '介於金屬與絕緣體之間；若混入雜質會使 $n$ 異常升高'],
          ],
        },
        {
          type: 'diagram',
          label: '圖解：金屬 vs 半金屬／半導體載子密度對數尺度比較',
          caption: '透過量測 R_H = −1/(ne) 即可在數個數量級間迅速辨識材料類型，並檢驗半導體晶圓是否受到雜質汙染。',
          svg: `<svg viewBox="0 0 560 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect width="560" height="155" fill="#ffffff" rx="8"/>
  <text x="280" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e293b">載子密度 n（cm⁻³）對數尺度示意</text>
  <!-- Axis -->
  <line x1="60" y1="95" x2="500" y2="95" stroke="#334155" stroke-width="2.2"/>
  <polygon points="500,95 490,90 490,100" fill="#334155"/>
  <!-- Ticks: 10^15 to 10^23 (8 decades, 50px per decade) -->
  <line x1="80" y1="89" x2="80" y2="101" stroke="#334155" stroke-width="1.5"/>
  <text x="80" y="120" text-anchor="middle" font-size="11.5" fill="#475569">10¹⁵</text>
  <line x1="130" y1="89" x2="130" y2="101" stroke="#334155" stroke-width="1.5"/>
  <text x="130" y="120" text-anchor="middle" font-size="11.5" fill="#475569">10¹⁶</text>
  <line x1="230" y1="89" x2="230" y2="101" stroke="#334155" stroke-width="1.5"/>
  <text x="230" y="120" text-anchor="middle" font-size="11.5" fill="#475569">10¹⁸</text>
  <line x1="330" y1="89" x2="330" y2="101" stroke="#334155" stroke-width="1.5"/>
  <text x="330" y="120" text-anchor="middle" font-size="11.5" fill="#475569">10²⁰</text>
  <line x1="430" y1="89" x2="430" y2="101" stroke="#334155" stroke-width="1.5"/>
  <text x="430" y="120" text-anchor="middle" font-size="11.5" fill="#475569">10²²</text>
  <!-- Semimetal / Semiconductor band -->
  <rect x="130" y="54" width="100" height="28" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="180" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">半導體 / 半金屬</text>
  <!-- Impurity arrow -->
  <line x1="236" y1="68" x2="288" y2="68" stroke="#dc2626" stroke-width="2" marker-end="url(#arrImp)"/>
  <text x="262" y="58" text-anchor="middle" font-size="10.5" font-weight="600" fill="#b91c1c">雜質↑ n↑</text>
  <!-- Metal band -->
  <rect x="405" y="54" width="52" height="28" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="431" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">金屬</text>
  <text x="280" y="142" text-anchor="middle" font-size="11" fill="#64748b">差距約 4–6 個數量級；量測 R_H 可快速檢驗晶圓純度</text>
  <defs>
    <marker id="arrImp" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
      <path d="M0,0.5 L6.5,3.5 L0,6.5 Z" fill="#dc2626"/>
    </marker>
  </defs>
</svg>`,
        },
        {
          type: 'note',
          label: '第六章作業公告（42:56–43:47）',
          text: '**Homework: Problems 1, 2, and 7**（第六章習題 1、2、7），照慣例於**一週內**繳交。',
        },
      ],
      quiz: [
        {
          id: 'ch6-9_ch7-1-q10',
          question: '在霍爾係數 $R_H = -\\frac{1}{ne}$ 的推導過程中，下列哪一組物理量會完全消去？',
          options: [
            '$n$ 與 $e$',
            '$\\tau$、$m$、$E_x$、$B_z$',
            '$n$ 與 $\\tau$',
            '只有 $B_z$ 會消去',
          ],
          answerIndex: 1,
          explanation:
            '代入 $E_y = -(eB_z\\tau/m)E_x$ 與 $j_x = (ne^2\\tau/m)E_x$ 後，$\\tau$、$m$、$E_x$、$B_z$ 以及一個 $e$ 全部消去，最後只剩 $R_H = -1/(ne)$。',
        },
        {
          id: 'ch6-9_ch7-1-q11',
          question: '半導體晶圓廠在無塵室中量測霍爾係數 $R_H$ 的主要品管目的之一是什麼？',
          options: [
            '直接量測晶格常數',
            '透過載子密度 $n$ 是否異常升高來判斷晶圓是否混入雜質',
            '量測電子自旋方向',
            '決定晶圓的熱容量',
          ],
          answerIndex: 1,
          explanation:
            '若半導體晶圓混入不想要的雜質，其載子密度 $n$ 會升高（對應 $|R_H|$ 變小）。量測 $R_H$ 是最簡單直接檢驗材料是否純淨的方法之一。',
        },
        {
          id: 'ch6-9_ch7-1-q12',
          question: '老師在課堂上給出金屬與半金屬／半導體的典型載子密度數量級（單位：$\\text{cm}^{-3}$）分別為何？',
          options: [
            '金屬 $\\approx 10^{16}$；半導體 $\\approx 10^{22}$',
            '金屬 $\\approx 10^{22}$；半金屬／半導體 $\\approx 10^{16}\\text{–}10^{18}$',
            '兩者皆約為 $10^{19}$',
            '金屬 $\\approx 10^{10}$；半導體 $\\approx 10^{5}$',
          ],
          answerIndex: 1,
          explanation:
            '金屬載子密度約 $10^{22}\\text{ cm}^{-3}$（接近亞佛加厥數密度等級），半金屬／半導體約 $10^{16}\\text{–}10^{18}\\text{ cm}^{-3}$。',
        },
      ],
    },
    {
      id: 'ch6-9_ch7-1-s5',
      title: '第七章序幕：能帶（Energy Bands）與近自由電子模型回顧',
      timestampStart: '43:47',
      timestampEnd: '50:57',
      plainExplanation: [
        '第六章結束後，老師直接切入 **第七章：能帶（Energy Bands）**。如果說第六章假設電子在晶體裡「完全自由」、幾乎感覺不到離子核心（ion cores），那麼第七章要回答一個最關鍵的問題：**為什麼絕緣體在布里淵區邊界（zone boundary）會打開一道能隙（energy gap）？**',
        '答案的起點就是 **近自由電子模型（nearly free electron model）**：電子不再完全自由，而是「**受到離子核心週期位能的微弱微擾**（perturbed weakly by the periodic potential of ion cores）」。之所以能當成微弱微擾，是因為在第六章中我們看到忽略離子散射時自由電子模型已經非常成功，代表這項效應本身很溫和。',
        '在本日下課前，老師先複習了下一堂課推導能隙要用到的三個第六章起手式：自由電子能量色散 **Eq. (1)**、邊長為 $L$ 的立方體週期邊界條件下的容許波向量 **Eq. (2)**，以及平面波波函數 **Eq. (3)**。下一集（CH7-2）就會從這裡出發，在布里淵區邊界加入微擾，親眼看到能隙打開！',
      ],
      boardContent: [
        {
          type: 'note',
          label: '第七章核心定義（板書）',
          text: '**Nearly free electron model（近自由電子模型）**：*electrons are perturbed weakly by the periodic potential of ion cores.*（電子受到離子核心週期位能的微弱微擾；逐字稿誤辨識 "iron cores" 修正為 ion cores。）',
        },
        {
          type: 'equation',
          label: 'Eq. (1)：自由電子能量色散關係',
          latex: 'E_k = \\frac{\\hbar^2}{2m}\\left(k_x^2 + k_y^2 + k_z^2\\right) \\qquad -(1)',
        },
        {
          type: 'equation',
          label: 'Eq. (2)：邊長 L 立方體內的容許波向量',
          latex: 'k_x, k_y, k_z = 0,\\ \\pm\\frac{2\\pi}{L},\\ \\pm\\frac{4\\pi}{L},\\ \\dots \\qquad -(2)',
        },
        {
          type: 'equation',
          label: 'Eq. (3)：自由電子平面波函數',
          latex: '\\psi_{\\vec{k}}(\\vec{r}) = \\exp\\left(i\\vec{k}\\cdot\\vec{r}\\right) \\qquad -(3)',
          note: '逐字稿在 50:30 誤辨識 "chi dot r"，核對 50:50 板書明確為 k · r。',
        },
        {
          type: 'interactive',
          widget: 'band-gap',
        },
      ],
      quiz: [
        {
          id: 'ch6-9_ch7-1-q13',
          question: '第七章要透過「近自由電子模型」解釋的核心物理現象是什麼？',
          options: [
            '金屬為何在 4.2 K 出現殘餘電阻',
            '為何在布里淵區邊界（zone boundary）會打開能隙（energy gap）',
            '外加磁場如何產生迴旋頻率',
            '如何計算銅的平均自由徑',
          ],
          answerIndex: 1,
          explanation:
            '老師在進入第七章時明確指出：本章要用非常簡單的方式理解絕緣體中「為何在布里淵區邊界會打開能隙」，也就是能帶（energy bands）的起源。',
        },
        {
          id: 'ch6-9_ch7-1-q14',
          question: '「近自由電子模型（nearly free electron model）」相較於第六章的自由電子模型，多考慮了哪一項物理效應？',
          options: [
            '電子之間的強庫侖排斥力',
            '離子核心（ion cores）週期位能對電子造成的微弱微擾',
            '外加高強度磁場',
            '原子核的放射性衰變',
          ],
          answerIndex: 1,
          explanation:
            '板書定義清楚寫著：electrons are perturbed weakly by the periodic potential of ion cores。這是自由電子模型加上微弱週期位能微擾的推廣。',
        },
        {
          id: 'ch6-9_ch7-1-q15',
          question: '將自由電子放在邊長為 $L$ 的立方體中並採用週期邊界條件，波向量分量 $k_x, k_y, k_z$ 的容許間隔為何？',
          options: [
            '$\\frac{\\pi}{L}$',
            '$\\frac{2\\pi}{L}$',
            '$\\frac{4\\pi}{L}$',
            '$\\frac{1}{L}$',
          ],
          answerIndex: 1,
          explanation:
            '由板書 Eq. (2)：$k_x, k_y, k_z = 0, \\pm 2\\pi/L, \\pm 4\\pi/L, \\dots$，相鄰兩容許波向量的間隔為 $2\\pi/L$。',
        },
      ],
    },
  ],
};
