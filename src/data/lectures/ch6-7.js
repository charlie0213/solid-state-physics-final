export default {
  id: 'ch6-7',
  code: 'CH6-7',
  chapter: 6,
  title: '歐姆定律微觀推導、四點法量測與金屬電阻率溫度行為',
  date: '2026-11-26',
  duration: '52:20',
  youtubeId: 'I8qr6iYBgas',
  youtubeUrl: 'https://www.youtube.com/watch?v=I8qr6iYBgas',
  overview:
    '本集首先更正上集（CH6-6）板書中 Sommerfeld 係數 γ 的常數項筆誤（結論 γ ∝ m 不變），接著正式展開金屬電導與歐姆定律：從載子漂移速度 v_d = −(e/m)Eτ 出發，透過圓柱導線管推導電流密度 J = nev_d，代回電子電荷 −e 後得到歐姆定律微觀形式 J = σE = (1/ρ)E（Eq. 42–44），並以細長棒狀樣品（L ≫ √A）證明其等價於高中所學的 R = ρL/A = V/I。後半段進入實驗與物理核心：詳解為何物理上應報告電阻率 ρ 而非電阻 R，比較兩點法與四點法量測電路（特別提醒高電阻樣品誤用四點法會因電壓表內阻 ~20 MΩ 分流而低估電阻），最後介紹金屬電阻率在高溫（聲子散射 ρ_L）與極低溫（雜質／缺陷散射 ρ_imp）的表現，並拋出經驗式 ρ_tot = ρ_imp + ρ_L 與並聯電導率悖論作為下週伏筆。',
  examHighlights: [
    {
      tag: '上集勘誤',
      title: 'Sommerfeld 係數 γ 常數項修正（物理結論 γ ∝ m 不變）',
      detail: 'CH6-6 黑板將 E_F 代入 γ 時常數項有誤，正確結果應為 γ = (π²N/2E_F)k_B² = m(k_B²/ħ²)(NV²π²/9)^{1/3}。雖然常數修正了，但 γ 與電子質量 m 成正比的核心結論不變。',
      timestamp: '00:51',
      seconds: 51,
    },
    {
      tag: '符號易錯',
      title: '推導 J = nev_d 用正電荷，代回電子務必補上負號',
      detail: '推導 J = nev_d 時為了避開負號先假設正電荷；但因為漂移速度 v_d = −(e/m)Eτ 已將電子電荷取為 −e，代回時必須寫成 J = n(−e)v_d，兩個負號相消後得到 J = (ne²τ/m)E（與電場同向）。',
      timestamp: '16:28',
      seconds: 988,
    },
    {
      tag: '推導條件',
      title: '證明 R = V/I 必須滿足長棒條件 L ≫ √A 與均勻電場',
      detail: '只有將樣品做成細長棒狀（L ≫ √A）且假設內部電場均勻時，面積積分 ∫E·da 才能簡化為 EA，進一步得到 ρ(L/A) = EL/I = V/I。',
      timestamp: '24:13',
      seconds: 1453,
    },
    {
      tag: '核心觀念',
      title: '電阻 R 與形狀有關，物理上真正有意義的是電阻率 ρ',
      detail: '同一種純銅，10 m 長導線的電阻是 1 m 長的 10 倍，因此只報 R 沒有物理意義。實驗上應量測細長樣品的 R、L、A，反推出與幾何形狀無關的本質常數 ρ = RA/L。',
      timestamp: '33:05',
      seconds: 1985,
    },
    {
      tag: '實驗必考',
      title: '低電阻金屬用四點法；高電阻樣品（~10 MΩ）改用兩點法',
      detail: '兩點法含針腳電阻 r₁, r₂（<10 Ω），無法量測金屬低電阻（~10⁻³ Ω）。四點法利用電壓表高內阻（~20 MΩ）迫使電流全走樣品以消除引線電阻；但若樣品本身達 10 MΩ，電流會分流進電壓表，導致四點法「低估電阻」，此時必須改回兩點法。',
      timestamp: '43:15',
      seconds: 2595,
    },
    {
      tag: '下週伏筆',
      title: '經驗式 ρ_tot = ρ_imp + ρ_L 看似串聯，實則為並聯通道？',
      detail: '高溫（300 K）主導項為聲子碰撞 ρ_L，極低溫（4 K）主導項為雜質與缺陷碰撞 ρ_imp。實驗發現總電阻率可直接相加 ρ_tot = ρ_imp + ρ_L，但這只是經驗發現而非基本定律；照電路並聯觀念應是電導率相加（1/ρ_tot = 1/ρ_L + 1/ρ_imp），老師預告下週解釋原因。',
      timestamp: '50:45',
      seconds: 3045,
    },
  ],
  sections: [
    {
      id: 'ch6-7-s1',
      title: '開場勘誤：修正 γ 的常數項與回顧穩態漂移速度',
      timestampStart: '00:51',
      timestampEnd: '03:32',
      plainExplanation: [
        '課程一開始，老師先更正星期一（CH6-6）黑板上最後一行的筆誤。先前推導到 $\\gamma = \\frac{\\pi^2 N}{2E_F} k_B^2$ 這一步是正確的，但在把三維費米能 $E_F$ 代入展開時，常數項寫錯了。',
        '將正確的 $E_F = \\frac{\\hbar^2}{2m}\\left(\\frac{3\\pi^2 N}{V}\\right)^{2/3}$ 代入後，整理出來的正確式子是 $\\gamma = m\\frac{k_B^2}{\\hbar^2}\\left(\\frac{NV^2\\pi^2}{9}\\right)^{1/3}$。老師特別強調：**結論完全不變**，Sommerfeld 係數 $\\gamma$ 依然與電子質量 $m$ 成正比。',
        '修正筆記後，我們接續上集末尾的金屬導電導論：在外加電場 $\\vec{E}$ 下，當電子處於**穩態（steady state）**時，電場加速力與碰撞阻力達成平衡，電子的平均速度是一個常數，寫作 $\\vec{v}$ 或加上下標 $d$ 寫作 $\\vec{v}_d$，稱為**漂移速度（drift velocity）**。',
      ],
      boardContent: [
        {
          type: 'derivation',
          label: 'CH6-6 勘誤：Sommerfeld 係數 γ 正確展開',
          steps: [
            '\\gamma = \\frac{\\pi^2 N}{2 E_F} \\cdot k_B^2 \\qquad (\\text{此行原已正確})',
            '\\text{代入 } E_F = \\frac{\\hbar^2}{2m}\\left(\\frac{3\\pi^2 N}{V}\\right)^{2/3} : \\quad \\gamma = \\frac{\\pi^2 N k_B^2}{2} \\cdot \\frac{2m}{\\hbar^2}\\left(\\frac{V}{3\\pi^2 N}\\right)^{2/3}',
            '\\gamma = m \\, \\frac{k_B^2}{\\hbar^2} \\left(\\frac{N V^2 \\pi^2}{9}\\right)^{1/3} \\propto m',
          ],
          note: '板書左上方以方框標記「Correction」。物理結論「γ 與電子質量 m 成正比」完全維持不變。',
        },
        {
          type: 'equation',
          label: '穩態下電子的漂移速度（Drift Velocity）',
          latex: '\\text{In a steady state:} \\qquad \\vec{v}_d = -\\frac{e}{m} \\vec{E} \\cdot \\tau',
          note: '板書以黃色粉筆在 v_d 下方畫波浪線並註記 drift velocity。此處 τ 為電子兩次碰撞之間的平均時間（不同於熱容量公式中的 k_B T）。',
        },
      ],
      teacherTips: [
        '核對星期一的筆記，確認 $\\gamma$ 最後一行的 $k_B^2$ 與 $\\pi^2/9$ 的 $1/3$ 次方都已更正。',
        '$\\vec{v}_d$ 與 $\\vec{v}$ 代表同一個物理量（穩態平均速度），下標 $d$ 代表 drift（漂移）。',
      ],
      quiz: [
        {
          id: 'ch6-7-q1',
          question: '本集開場更正了 CH6-6 黑板上的 Sommerfeld 係數 γ 常數項，請問修正後的正確表示式為何？',
          options: [
            'γ = m (k_B²/ħ²) (NV²π²/9)^{1/3}',
            'γ = m (1/πħ²) (NV²/9)^{1/3}',
            'γ = (1/m) (k_B²/ħ²) (3π²N/V)^{2/3}',
            'γ = m² (k_B/ħ) (NVπ²/9)^{1/3}',
          ],
          answerIndex: 0,
          explanation: '將 E_F = (ħ²/2m)(3π²N/V)^{2/3} 代入 γ = (π²N/2E_F)k_B² 後，保留 k_B² 且 π²·(π²)^{-2/3} = π^{2/3}，合併進括號得到 γ = m(k_B²/ħ²)(NV²π²/9)^{1/3}。',
        },
        {
          id: 'ch6-7-q2',
          question: '更正 γ 的常數項後，γ 與電子質量 m 之間的相依關係是否有改變？',
          options: [
            '改變為 γ ∝ 1/m',
            '改變為 γ ∝ m²',
            '沒有改變，依然是 γ ∝ m（正比）',
            '改變為與 m 無關的常數',
          ],
          answerIndex: 2,
          explanation: '老師特別強調只有常數項筆誤，核心物理結論完全不變：γ 與電子（有效）質量 m 成一次方正比。',
        },
        {
          id: 'ch6-7-q3',
          question: '在穩態漂移速度公式 v_d = −(e/m)E·τ 中，負號的物理意義是什麼？',
          options: [
            '代表碰撞時間 τ 為負值',
            '代表電子帶負電，其漂移方向與外加電場 E 相反',
            '代表電子質量為負值',
            '代表電流方向與正電荷運動方向相反',
          ],
          answerIndex: 1,
          explanation: '電子電荷為 −e，受力 F = −eE 與電場 E 方向相反，因此在穩態下平均漂移速度 v_d 的方向也與電場 E 相反。',
        },
      ],
    },
    {
      id: 'ch6-7-s2',
      title: '從圓柱導線管推導電流密度 J = n e v_d',
      timestampStart: '03:32',
      timestampEnd: '15:12',
      plainExplanation: [
        '為了把微觀的漂移速度 $\\vec{v}_d$ 連結到巨觀可量測的電學量，老師先在黑板上推導大一普物（Halliday）教過的經典公式：**電流密度（current density）** $J = nev_d$。',
        '首先釐清定義：電流密度 $\\vec{J}$ 代表「每單位截面積流過多少安培的電流」，SI 單位為 $\\text{A}/\\text{m}^2$。',
        '為了暫時避開負號的干擾，我們先想像一條截面積為 $A$、長度為 $L$ 的圓柱形導線管，裡面裝著**正電荷**向右移動。既然是正電荷向右跑，漂移速度 $\\vec{v}_d$、傳統電流 $i$ 與電流密度 $\\vec{J}$ 三個箭頭**全部都指向右邊**。',
        '接著用「總電荷 ÷ 通過時間」三步就推完了：① 管子體積是 $A\\cdot L$，乘上**載子密度（carrier density）** $n$（單位 $1/\\text{m}^3$，即每立方公尺有幾顆載子）再乘每顆電量 $e$，得到總電量 $q = nALe$。② 假設載子以等速 $v_d$ 從左端跑到右端，所需時間為 $t = L/v_d$。③ 在**穩態（steady state）**下，電量隨時間穩定線性增加（$q$–$t$ 圖斜率為常數），所以瞬時電流 $i = dq/dt$ 就等於平均電流 $q/t = nAev_d$。最後除以截面積 $A$，消掉幾何面積，就得到 $J = i/A = nev_d$！',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: '板書重繪：圓柱導線管中正電荷漂移與電流密度',
          caption: '為了先避開負號，假設正電荷在截面積 A、長度 L 的管內向右以漂移速度 v_d 移動，此時 v_d、i、J 三者皆向右。',
          svg: `<svg viewBox="0 0 600 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect width="600" height="185" fill="#ffffff" rx="8"/>
  <!-- Cylinder -->
  <g transform="translate(80, 38)">
    <!-- Back half ellipse -->
    <ellipse cx="260" cy="40" rx="16" ry="34" fill="#f1f5f9" stroke="#334155" stroke-width="1.8"/>
    <!-- Body -->
    <rect x="20" y="6" width="240" height="68" fill="#f8fafc" stroke="none"/>
    <line x1="20" y1="6" x2="260" y2="6" stroke="#334155" stroke-width="1.8"/>
    <line x1="20" y1="74" x2="260" y2="74" stroke="#334155" stroke-width="1.8"/>
    <!-- Front ellipse (area A) -->
    <ellipse cx="20" cy="40" rx="16" ry="34" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
    <text x="20" y="45" text-anchor="middle" font-size="14" font-weight="700" fill="#1e293b">A</text>
    <!-- Length L dimension -->
    <line x1="20" y1="-12" x2="260" y2="-12" stroke="#475569" stroke-width="1.2"/>
    <line x1="20" y1="-18" x2="20" y2="-6" stroke="#475569" stroke-width="1.2"/>
    <line x1="260" y1="-18" x2="260" y2="-6" stroke="#475569" stroke-width="1.2"/>
    <rect x="126" y="-22" width="28" height="18" fill="#ffffff"/>
    <text x="140" y="-8" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">L</text>
    <!-- Positive charges moving right -->
    <circle cx="95" cy="28" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
    <text x="95" y="32" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">+</text>
    <line x1="108" y1="28" x2="148" y2="28" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrowRed)"/>
    <circle cx="155" cy="54" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
    <text x="155" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">+</text>
    <line x1="168" y1="54" x2="208" y2="54" stroke="#dc2626" stroke-width="1.8" marker-end="url(#arrowRed)"/>
  </g>
  <!-- Direction legend on the right -->
  <g transform="translate(390, 48)">
    <text x="0" y="0" font-size="13" font-weight="600" fill="#1e293b">v_d (漂移速度)</text>
    <line x1="105" y1="-4" x2="155" y2="-4" stroke="#d97706" stroke-width="2.2" marker-end="url(#arrowAmber)"/>
    <text x="0" y="30" font-size="13" font-weight="600" fill="#1e293b">i (電流)</text>
    <line x1="105" y1="26" x2="155" y2="26" stroke="#d97706" stroke-width="2.2" marker-end="url(#arrowAmber)"/>
    <text x="0" y="60" font-size="13" font-weight="600" fill="#1e293b">J (電流密度)</text>
    <line x1="105" y1="56" x2="155" y2="56" stroke="#d97706" stroke-width="2.2" marker-end="url(#arrowAmber)"/>
  </g>
  <!-- Summary bottom text -->
  <text x="300" y="158" text-anchor="middle" font-size="12" fill="#475569">單位：J 為 A/m²，載子密度 n 為 1/m³，管內體積 = A · L</text>
  <defs>
    <marker id="arrowRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="arrowAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
</svg>`,
        },
        {
          type: 'derivation',
          label: '電流與電流密度 J = n e v_d 完整推導',
          steps: [
            'q = n \\cdot A \\cdot L \\cdot e \\qquad (\\text{長度 } L \\text{ 管內的總電荷，} n \\text{ 單位為 } \\mathrm{m^{-3}})',
            't = \\frac{L}{v_d} \\qquad (\\text{載子等速由左端移到右端的時間間隔})',
            'i = \\frac{dq}{dt} \\overset{\\text{steady state}}{=} \\frac{q}{t}',
            'i = \\frac{n A L e}{L / v_d} = n A e v_d',
            'J = \\frac{i}{A} = n e v_d',
          ],
          note: '板書以「steady state」標紅強調：因為穩態下 q–t 圖斜率固定，微分 dq/dt 才能直接寫成 q/t。最後一行以方框框起作為關鍵結果。',
        },
      ],
      teacherTips: [
        '記住載子密度 $n$ 的 SI 單位是 $1/\\text{m}^3$，不是無因次個數；乘上體積 $AL$（$\\text{m}^3$）才會變成無因次的載子總數。',
        '這個推導在公式中沒有負號是因為暫時假設正電荷；下一節代回「電子」時，千萬記得把 $e$ 換成 $-e$。',
      ],
      quiz: [
        {
          id: 'ch6-7-q4',
          question: '電流密度 J 與載子密度 n 的 SI 單位分別為何？',
          options: [
            'J：A/m；n：1/m²',
            'J：A/m²；n：1/m³',
            'J：A·m²；n：m³',
            'J：C/s；n：1/m³',
          ],
          answerIndex: 1,
          explanation: '電流密度 J = i/A 是每單位截面積的電流（A/m²）；載子密度 n 是每單位體積的載子數（1/m³）。',
        },
        {
          id: 'ch6-7-q5',
          question: '在推導電流 i = dq/dt 時，需要滿足什麼條件才能直接改寫成 i = q/t？',
          options: [
            '導線必須是超導體',
            '載子必須是正電荷',
            '系統處於穩態（steady state），q–t 圖斜率為常數',
            '導線截面積 A 必須趨近於無窮大',
          ],
          answerIndex: 2,
          explanation: '唯有在穩態下電荷穩定流動、q 隨 t 線性變化（斜率為常數），瞬時變化率 dq/dt 才等於平均量 q/t。',
        },
        {
          id: 'ch6-7-q6',
          question: '若導線內正電荷載子密度加倍、截面積減半，且漂移速度 v_d 不變，則電流密度 J 會如何變化？',
          options: [
            '不變',
            '變為原來的 4 倍',
            '變為原來的 2 倍',
            '變為原來的 1/2',
          ],
          answerIndex: 2,
          explanation: '由 J = nev_d 可知，電流密度 J 與截面積 A 無關，只與 n、e、v_d 成正比，因此 n 加倍則 J 變為原來的 2 倍。',
        },
      ],
    },
    {
      id: 'ch6-7-s3',
      title: '歐姆定律微觀形式：電導率 σ 與電阻率 ρ（Eq. 42–44）',
      timestampStart: '15:12',
      timestampEnd: '22:20',
      plainExplanation: [
        '現在我們要把前面得到的 $J = nev_d$ 和穩態漂移速度 $\\vec{v}_d = -\\frac{e}{m}\\vec{E}\\tau$ 合體了！',
        '這裡有一個**極容易忘記的符號細節**：剛才推導 $J = nev_d$ 時，我們是拿正電荷（$+e$）來推的；但我們在推導 $\\vec{v}_d = -\\frac{e}{m}\\vec{E}\\tau$ 時，明確把電子的電量寫成 **$-e$**。為了前後一致，只要討論的對象是電子，就必須把公式中的電荷換成 $-e$，也就是 $\\vec{J} = n(-e)\\cdot\\vec{v}_d$。',
        '代入 $\\vec{v}_d$ 之後，兩個負號「負負得正」相消，得到課本 **Eq. (42)**：$\\vec{J} = \\frac{ne^2\\tau}{m}\\vec{E}$！物理上非常合理——雖然電子逆著電場跑，但因為電子帶負電，形成的傳統電流 $\\vec{J}$ 依然**順著電場 $\\vec{E}$ 的方向**。',
        '我們把前面那一串材料性質的係數打包定義為**電導率（conductivity）** $\\sigma = \\frac{ne^2\\tau}{m}$（Eq. 43），而它的倒數就是大家更常聽到的**電阻率（resistivity）** $\\rho = \\frac{1}{\\sigma} = \\frac{m}{ne^2\\tau}$（Eq. 44）。於是 $\\vec{J} = \\sigma\\vec{E} = \\frac{1}{\\rho}\\vec{E}$ 就是固態物理中**歐姆定律（Ohm’s law）的微觀理論形式**！',
      ],
      boardContent: [
        {
          type: 'derivation',
          label: '代入電子漂移速度 → Eq. (42)',
          steps: [
            '\\vec{J} = n(-e) \\cdot \\vec{v}_d \\qquad (\\text{電子電荷為 } -e)',
            '\\vec{J} = n(-e) \\left( -\\frac{e}{m} \\vec{E} \\tau \\right) = \\frac{n e^2 \\tau}{m} \\vec{E} \\qquad (42)',
          ],
          note: 'Eq. (42) 直接把可量測的電流密度 J 與外加電場 E 連結起來。兩個負號相乘得正號，故 J 與 E 同方向。',
        },
        {
          type: 'equation',
          label: '歐姆定律微觀形式 — Ohm’s Law',
          latex: '\\boxed{\\vec{J} = \\sigma \\vec{E} = \\frac{1}{\\rho} \\vec{E}} \\;\\equiv\\; R = \\frac{V}{I}',
          note: '板書以方框框起微觀形式，並在右側寫出「≡ R = V/I」，表示兩者在物理上完全等價。',
        },
        {
          type: 'equation',
          label: '電導率（Eq. 43）與電阻率（Eq. 44）',
          latex: '\\sigma = \\frac{n e^2 \\tau}{m} \\quad (\\text{conductivity}) \\;\\; (43), \\qquad \\rho = \\frac{m}{n e^2 \\tau} \\quad (\\text{resistivity}) \\;\\; (44)',
          note: '載子密度 n 越大、碰撞間隔時間 τ 越長，導電性 σ 越好、電阻率 ρ 越低；反之質量 m 越大（越難加速），電阻率越高。',
        },
      ],
      teacherTips: [
        '直覺檢驗 Eq. (43)–(44)：$\n$（電子多）和 $\\tau$（碰撞間隔久、比較少撞到東西）都在 $\\sigma$ 的分子、$\\rho$ 的分母，非常符合日常直覺。',
        '不要以為 $\\vec{J} = \\sigma\\vec{E}$ 跟高中學的 $R = V/I$ 是兩件不同的事，下一節馬上嚴格證明它們等價。',
      ],
      quiz: [
        {
          id: 'ch6-7-q7',
          question: '將漂移速度代入電流密度公式以推導 Eq. (42) 時，為何必須寫成 J = n(−e)v_d 而非 J = nev_d？',
          options: [
            '因為電流定義本身是負的',
            '因為討論對象是電子，且 v_d 的推導中已將電子電荷取為 −e，必須前後一致',
            '因為電導率 σ 是負數',
            '因為載子密度 n 可能是負數',
          ],
          answerIndex: 1,
          explanation: '前一段用正電荷推導只是為了教學方便避開負號；回到電子時電荷是 −e，代回後 (−e)(−e/m) = +e²/m，使 J 與 E 同方向。',
        },
        {
          id: 'ch6-7-q8',
          question: '根據 Eq. (43) 與 Eq. (44)，下列何者會讓金屬的電阻率 ρ 變大？',
          options: [
            '載子密度 n 增加',
            '碰撞間隔時間 τ 變長',
            '電子（有效）質量 m 增加或碰撞變頻繁（τ 變短）',
            '外加電場 E 增加',
          ],
          answerIndex: 2,
          explanation: '由 ρ = m/(ne²τ) 可見，ρ 與 m 成正比、與 n 和 τ 成反比，且在歐姆材料中與外加電場 E 無關。碰撞變頻繁會使 τ 變短，導致 ρ 上升。',
        },
        {
          id: 'ch6-7-q9',
          question: '電導率 σ 與電阻率 ρ 的關係為何？',
          options: [
            'σ = ρ',
            'σ = 1/ρ',
            'σ = −ρ',
            'σ = ρ²',
          ],
          answerIndex: 1,
          explanation: '電導率與電阻率互為倒數（σ = 1/ρ），因此 J = σE = (1/ρ)E。',
        },
      ],
    },
    {
      id: 'ch6-7-s4',
      title: '證明 J = (1/ρ)E 等價於 R = V/I，並區分 R 與 ρ',
      timestampStart: '22:20',
      timestampEnd: '35:25',
      plainExplanation: [
        '大家高中學到的歐姆定律是 $R = V/I$，為什麼課本寫成 $\\vec{J} = \\sigma\\vec{E}$？這一段老師直接證明兩者完全等價！',
        '先做一個合理的幾何假設：拿一塊**長棒狀樣品（long rod）**，長度為 $L$、截面積為 $A$，並且必須滿足細長條件 **$L \\gg \\sqrt{A}$**。只有夠細長，樣品內部的電場 $\\vec{E}$ 才能視為均勻（homogeneous），避免邊緣效應干擾。',
        '推導步驟非常乾淨：總電流 $I$ 就是電流密度對整個截面積積分 $I = \\int \\vec{J}\\cdot d\\vec{a}$。把歐姆定律 $\\vec{J} = \\frac{1}{\\rho}\\vec{E}$ 代進去，移項得到 $\\rho = \\frac{1}{I}\\int \\vec{E}\\cdot d\\vec{a}$。接著等號兩邊同乘幾何因子 $\\frac{L}{A}$，利用均勻電場假設把積分直接寫成 $E A$，分子分母的 $A$ 漂亮約掉，剩下 $\\frac{E L}{I}$。由靜電學我們知道均勻電場乘以長度就是電壓降 $V = EL$，再把 $\\rho\\frac{L}{A}$ 定義為電阻 $R$，立刻就得到熟悉的 **$R = \\frac{V}{I}$**！',
        '推導完之後，老師花了好幾分鐘強調一個**做實驗一定要懂的觀念**：**電阻 $R$ 本身並不是一個有意義的材料物理量！** 因為它跟幾何形狀綁在一起（同樣截面積的 10 公尺銅線，電阻一定是 1 公尺銅線的 10 倍）。所以實驗物理學家在量測材料時，會刻意把樣品切成細長棒狀（滿足 $L \\gg \\sqrt{A}$），量出 $R$ 之後，再利用 $R = \\rho\\frac{L}{A}$ 除以長度、乘回截面積，反推出與形狀無關的**電阻率 $\\rho$**。課本上寫的「純銅的電阻率」才是真正屬於材料本質的物理常數。',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: '板書重繪：證明 R = V/I 所採用的細長棒狀樣品',
          caption: '長棒條件 L ≫ √A（長度遠大於截面的特徵寬度），確保樣品內部電場 E 近似均勻。',
          svg: `<svg viewBox="0 0 560 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect width="560" height="155" fill="#ffffff" rx="8"/>
  <!-- 3D long rectangular bar -->
  <g transform="translate(80, 38)">
    <!-- Front face -->
    <rect x="0" y="20" width="320" height="44" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/>
    <!-- Top face -->
    <polygon points="0,20 35,0 355,0 320,20" fill="#f1f5f9" stroke="#334155" stroke-width="1.8"/>
    <!-- Right side face (area A) -->
    <polygon points="320,20 355,0 355,44 320,64" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/>
    <text x="372" y="36" font-size="14" font-weight="700" fill="#1e293b">截面積 A</text>
    <!-- Uniform E-field arrows inside -->
    <line x1="35" y1="42" x2="115" y2="42" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowBlue)"/>
    <line x1="130" y1="42" x2="210" y2="42" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowBlue)"/>
    <line x1="225" y1="42" x2="300" y2="42" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowBlue)"/>
    <text x="165" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">均勻電場 E</text>
    <!-- Length L dimension -->
    <line x1="0" y1="80" x2="320" y2="80" stroke="#475569" stroke-width="1.2"/>
    <line x1="0" y1="74" x2="0" y2="86" stroke="#475569" stroke-width="1.2"/>
    <line x1="320" y1="74" x2="320" y2="86" stroke="#475569" stroke-width="1.2"/>
    <rect x="148" y="72" width="24" height="18" fill="#ffffff"/>
    <text x="160" y="85" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">L</text>
  </g>
  <text x="280" y="142" text-anchor="middle" font-size="13" font-weight="600" fill="#dc2626">幾何判據：L ≫ √A（細長棒狀）</text>
  <defs>
    <marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
</svg>`,
        },
        {
          type: 'derivation',
          label: '由微觀歐姆定律 J = (1/ρ)E 推導巨觀 R = V/I',
          steps: [
            'I = \\int \\vec{J} \\cdot d\\vec{a}',
            '\\text{代入 } \\vec{J} = \\frac{1}{\\rho}\\vec{E} : \\quad I = \\int \\vec{J}\\cdot d\\vec{a} = \\frac{1}{\\rho}\\int \\vec{E}\\cdot d\\vec{a}',
            '\\therefore \\quad \\rho = \\frac{\\int \\vec{E}\\cdot d\\vec{a}}{I}',
            '\\text{兩邊同乘 } \\frac{L}{A} : \\quad \\rho \\cdot \\frac{L}{A} = \\frac{1}{I}\\left(\\int \\vec{E}\\cdot d\\vec{a}\\right)\\frac{L}{A}',
            '\\text{假設電場均勻} : \\quad \\rho \\frac{L}{A} = \\frac{1}{I} E \\cancel{A} \\frac{L}{\\cancel{A}} = \\frac{E L}{I} = \\frac{V}{I}',
            '\\text{定義 } R \\equiv \\rho \\frac{L}{A} \\;\\; (L \\gg \\sqrt{A}) \\quad \\Longrightarrow \\quad R = \\frac{V}{I}',
          ],
          note: '靜電學關係：在均勻電場下，電壓降 V = E · L。',
        },
      ],
      teacherTips: [
        '為什麼課本只給材料的電阻率 $\\rho$ 而不給電阻 $R$？因為 $R$ 依賴形狀（$L$ 與 $A$），只有消掉幾何因子的 $\\rho$ 才是純材料的本質特性。',
        '實驗中若沒有把樣品切成 $L \\gg \\sqrt{A}$ 的長棒，就不能直接套用簡單的 $R = \\rho L/A$。',
      ],
      quiz: [
        {
          id: 'ch6-7-q10',
          question: '在從 J = (1/ρ)E 推導 R = V/I 的過程中，為了讓電場 E 在樣品內部近似均勻，需要什麼幾何條件？',
          options: [
            'L ≪ √A（極扁平的圓盤）',
            'L = A',
            'L ≫ √A（細長棒狀）',
            '任何形狀都一樣，不需要條件',
          ],
          answerIndex: 2,
          explanation: '必須是長度 L 遠大於截面特徵寬度 √A 的細長棒狀樣品，才能忽略端點效應並假設電場 E 均勻分布，進而寫出 ∫E·da = EA。',
        },
        {
          id: 'ch6-7-q11',
          question: '同樣由無雜質純銅製成、截面積相同的兩條導線，長度分別為 1 m 與 10 m。下列敘述何者正確？',
          options: [
            '兩者的電阻 R 相同，但電阻率 ρ 相差 10 倍',
            '10 m 銅線的電阻 R 是 1 m 的 10 倍，但兩者的電阻率 ρ 相同',
            '10 m 銅線的電阻 R 與電阻率 ρ 都是 1 m 的 10 倍',
            '1 m 銅線的電阻 R 較大',
          ],
          answerIndex: 1,
          explanation: '由 R = ρ(L/A) 可知，電阻 R 與長度 L 成正比，所以 10 m 導線的電阻是 1 m 的 10 倍；而電阻率 ρ 是純銅的本質屬性，與形狀尺寸無關。',
        },
        {
          id: 'ch6-7-q12',
          question: '實驗物理學家在量測新材料的電阻特性時，為何要量測樣品的長度 L 與截面積 A？',
          options: [
            '為了確認樣品有沒有超過電壓表量程',
            '為了計算樣品的重量',
            '為了從儀器測得的 R 換算回與幾何形狀無關的電阻率 ρ = RA/L 來報告給學界',
            '因為三用電表只能顯示電阻率',
          ],
          answerIndex: 2,
          explanation: '儀器直接量測的是 R，但 R 與樣品大小形狀有關；必須搭配 L 與 A 反算出 ρ，才能跟其他實驗室或課本數據公平比較。',
        },
      ],
    },
    {
      id: 'ch6-7-s5',
      title: '電阻量測技術：兩點法 vs 四點法（含實驗陷阱）',
      timestampStart: '35:25',
      timestampEnd: '45:13',
      plainExplanation: [
        '既然實驗上要先量到樣品的電阻 $R_0$，那到底該怎麼量？老師直接用投影片對比了兩種方法：**兩點法（two-point method）**與**四點法（four-point method）**。',
        '一般大一普物實驗室用的三用電表（multimeter，紅黑兩支探棒）就是**兩點法**：電表裡面的恆電流源與電壓表接在同一對節點上，電流會依序流過左邊針腳電阻 $r_1$、待測樣品 $R_0$、右邊針腳電阻 $r_2$，所以測到的總電阻是串聯和 **$R_{\\text{total}} = r_1 + R_0 + r_2$**。雖然你可以先將紅黑棒短路測出 $r_1 + r_2$ 再扣掉，但問題來了：金屬導線針腳本身的電阻 $r_1, r_2$ 通常在 $1\\text{–}10\\,\\Omega$ 左右；如果你要測的金屬樣品電阻只有 **$10^{-3}\\,\\Omega$**（毫歐姆量級），$R_0$ 完全被淹沒在針腳電阻裡，根本沒有解析度！',
        '因此量測金屬低電阻時，必須使用**四點法**：把樣品接上四條導線——**外側兩條**負責通入與導出電流（$I^+, I^-$，引線電阻 $r_1, r_2$），**內側兩條**負責獨立接電壓表量壓降（$V^+, V^-$，引線電阻 $r_3, r_4$）。你可能會疑惑：多加兩條線不是多了 $r_3, r_4$ 嗎？關鍵機關在於**電壓表的內阻非常巨大，約為 $20\\text{ M}\\Omega = 20 \\times 10^6\\,\\Omega$**！電流流到內側接點時，面對高阻值的電壓表支路與低阻值的樣品支路，幾乎所有電流都會被迫走樣品 $R_0$，**不會流進電壓表**。因此 $r_1, r_2, r_3, r_4$ 全部不會影響電壓讀數，量到的純粹就是 $R_0$！',
        '**老師特別提醒做高電阻樣品的同學一個關鍵陷阱**：四點法**不是萬能的**！如果你測的樣品本身電阻非常高（例如絕緣性或半導體樣品高達 $10\\text{ M}\\Omega$），它就跟電壓表的內阻 $20\\text{ M}\\Omega$ 差不多大了！這時候電流會分流進電壓表，但我們卻誤以為全部電流都流過樣品，結果會**低估（underestimate）樣品的真實電阻**。遇到高電阻樣品，反而應該乖乖改用**兩點法**——因為對 $10\\text{ M}\\Omega$ 的樣品來說，$r_1, r_2 < 10\\,\\Omega$ 根本微不足道！',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: '投影片重繪：兩點法（Two-point）與四點法（Four-point）量測電路比較',
          caption: '左圖（兩點法）：電流源與電壓表共用節點，測得 R_total = r₁ + R₀ + r₂。右圖（四點法）：I± 與 V± 分離，靠電壓表超高內阻 ~20 MΩ 阻擋電流進入 V 支路。',
          svg: `<svg viewBox="0 0 680 255" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect width="680" height="255" fill="#ffffff" rx="8"/>
  <!-- Left Panel: Two-point -->
  <g transform="translate(20, 14)">
    <rect x="0" y="0" width="305" height="226" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="152" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">兩點法 (Two-point Method)</text>
    <!-- Current source -->
    <rect x="82" y="36" width="140" height="26" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
    <text x="152" y="53" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">Constant-Current Source</text>
    <!-- Voltmeter -->
    <rect x="97" y="74" width="110" height="26" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
    <text x="152" y="91" text-anchor="middle" font-size="11" font-weight="600" fill="#9a3412">Voltmeter (V)</text>
    <!-- Wires to shared nodes -->
    <polyline points="82,49 48,49 48,118 256,118 256,49 222,49" fill="none" stroke="#334155" stroke-width="1.4"/>
    <polyline points="97,87 48,87" fill="none" stroke="#334155" stroke-width="1.4"/>
    <polyline points="207,87 256,87" fill="none" stroke="#334155" stroke-width="1.4"/>
    <!-- Shared nodes -->
    <circle cx="48" cy="118" r="4.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="256" cy="118" r="4.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
    <!-- Lead resistors r1, r2 -->
    <line x1="48" y1="122" x2="48" y2="140" stroke="#334155" stroke-width="1.4"/>
    <rect x="42" y="140" width="12" height="28" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/>
    <text x="34" y="158" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">r₁</text>
    <line x1="48" y1="168" x2="48" y2="192" stroke="#334155" stroke-width="1.4"/>
    <line x1="48" y1="192" x2="88" y2="192" stroke="#334155" stroke-width="1.4"/>

    <line x1="256" y1="122" x2="256" y2="140" stroke="#334155" stroke-width="1.4"/>
    <rect x="250" y="140" width="12" height="28" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/>
    <text x="270" y="158" font-size="11" font-weight="700" fill="#dc2626">r₂</text>
    <line x1="256" y1="168" x2="256" y2="192" stroke="#334155" stroke-width="1.4"/>
    <line x1="256" y1="192" x2="216" y2="192" stroke="#334155" stroke-width="1.4"/>
    <!-- Sample R0 -->
    <rect x="88" y="178" width="128" height="28" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
    <text x="152" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Sample R₀</text>
    <text x="152" y="218" text-anchor="middle" font-size="10.5" fill="#475569">R_total = r₁ + R₀ + r₂（適用高電阻）</text>
  </g>
  <!-- Right Panel: Four-point -->
  <g transform="translate(355, 14)">
    <rect x="0" y="0" width="305" height="226" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="152" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">四點法 (Four-point Method)</text>
    <!-- Current source (outer loop) -->
    <rect x="82" y="36" width="140" height="26" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
    <text x="152" y="53" text-anchor="middle" font-size="11" font-weight="600" fill="#166534">Constant-Current Source</text>
    <!-- Voltmeter (inner loop) -->
    <rect x="87" y="74" width="130" height="26" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.4"/>
    <text x="152" y="91" text-anchor="middle" font-size="10.5" font-weight="600" fill="#9a3412">Voltmeter (~20 MΩ)</text>
    <!-- Outer wires (I+, I-) -->
    <polyline points="82,49 32,49 32,140" fill="none" stroke="#16a34a" stroke-width="1.5"/>
    <polyline points="222,49 272,49 272,140" fill="none" stroke="#16a34a" stroke-width="1.5"/>
    <!-- Inner wires (V+, V-) -->
    <polyline points="87,87 68,87 68,140" fill="none" stroke="#ea580c" stroke-width="1.5"/>
    <polyline points="217,87 236,87 236,140" fill="none" stroke="#ea580c" stroke-width="1.5"/>
    <!-- Labels I+, I-, V+, V- -->
    <text x="20" y="114" font-size="10" font-weight="700" fill="#15803d">I+</text>
    <text x="53" y="114" font-size="10" font-weight="700" fill="#c2410c">V+</text>
    <text x="240" y="114" font-size="10" font-weight="700" fill="#c2410c">V−</text>
    <text x="276" y="114" font-size="10" font-weight="700" fill="#15803d">I−</text>
    <!-- 4 Lead resistors -->
    <rect x="27" y="140" width="10" height="24" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>
    <text x="21" y="156" text-anchor="end" font-size="10" fill="#166534">r₁</text>
    <line x1="32" y1="164" x2="32" y2="192" stroke="#16a34a" stroke-width="1.4"/>
    <line x1="32" y1="192" x2="88" y2="192" stroke="#16a34a" stroke-width="1.4"/>

    <rect x="63" y="140" width="10" height="24" fill="#ffffff" stroke="#ea580c" stroke-width="1.3"/>
    <text x="57" y="156" text-anchor="end" font-size="10" fill="#9a3412">r₃</text>
    <line x1="68" y1="164" x2="68" y2="178" stroke="#ea580c" stroke-width="1.4"/>
    <line x1="68" y1="178" x2="88" y2="178" stroke="#ea580c" stroke-width="1.4"/>

    <rect x="231" y="140" width="10" height="24" fill="#ffffff" stroke="#ea580c" stroke-width="1.3"/>
    <text x="247" y="156" font-size="10" fill="#9a3412">r₄</text>
    <line x1="236" y1="164" x2="236" y2="178" stroke="#ea580c" stroke-width="1.4"/>
    <line x1="236" y1="178" x2="216" y2="178" stroke="#ea580c" stroke-width="1.4"/>

    <rect x="267" y="140" width="10" height="24" fill="#ffffff" stroke="#16a34a" stroke-width="1.3"/>
    <text x="283" y="156" font-size="10" fill="#166534">r₂</text>
    <line x1="272" y1="164" x2="272" y2="192" stroke="#16a34a" stroke-width="1.4"/>
    <line x1="272" y1="192" x2="216" y2="192" stroke="#16a34a" stroke-width="1.4"/>
    <!-- Sample R0 -->
    <rect x="88" y="172" width="128" height="30" rx="4" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
    <text x="152" y="191" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Sample R₀ (low R)</text>
    <text x="152" y="218" text-anchor="middle" font-size="10.5" fill="#475569">V 支路不進電流，消除 r₁–r₄（適用金屬低電阻）</text>
  </g>
</svg>`,
        },
        {
          type: 'equation',
          label: '板書關鍵數據：兩點法與四點法比較',
          latex: '\\text{Two-point: } R_{\\text{total}} = \\underbrace{r_1}_{<10\\,\\Omega} + \\underbrace{R_0}_{\\sim 10^{-3}\\,\\Omega} + \\underbrace{r_2}_{<10\\,\\Omega} \\qquad | \\qquad \\text{Four-point: } R_{\\text{voltmeter}} \\sim 20 \\times 10^6\\,\\Omega',
          note: '逐字稿中 Whisper 將 10⁻³ Ω 聽成 minus 3 ohm，板書清楚寫著 10⁻³ Ω。',
        },
        {
          type: 'note',
          label: '實驗選法口訣（老師特別叮嚀）',
          text: '• 低電阻樣品（如純金屬，R₀ ≪ 20 MΩ）：使用四點法，消除引線電阻 r₁, r₂, r₃, r₄ 的干擾。\n• 高電阻樣品（如 R₀ ~ 10 MΩ，與電壓表內阻相當）：不可使用四點法！否則電流會分流進電壓表，導致「低估」真實電阻；應改用兩點法（此時 r₁, r₂ < 10 Ω 可完全忽略）。',
        },
      ],
      teacherTips: [
        '這是成大物理系固態實驗與口試很常問的實務題：**為什麼四點法可以消掉引線電阻？** 標準答案一定要講出「電壓表內阻極高（~20 MΩ），迫使電流全流經低電阻樣品、不流入電壓表」。',
        '反問型陷阱：**如果樣品電阻高達 10 MΩ，還該用四點法嗎？** 不行，會低估電阻，要改用兩點法。',
      ],
      quiz: [
        {
          id: 'ch6-7-q13',
          question: '為什麼一般三用電表（兩點法）不適合用來量測純金屬樣品的低電阻（例如 R₀ ~ 10⁻³ Ω）？',
          options: [
            '因為三用電表沒有電流源',
            '因為金屬會把電壓表燒壞',
            '因為探針與導線電阻 r₁, r₂（<10 Ω）遠大於樣品電阻 R₀，會把真實數值淹沒',
            '因為金屬在室溫下沒有電阻',
          ],
          answerIndex: 2,
          explanation: '兩點法測得 R_total = r₁ + R₀ + r₂；當 R₀ 僅 10⁻³ Ω 而探針電阻達數歐姆時，解析度完全不足以分離出 R₀。',
        },
        {
          id: 'ch6-7-q14',
          question: '四點法能消除引線電阻 r₁, r₂, r₃, r₄ 干擾的核心物理機制是什麼？',
          options: [
            '四條導線互相抵消電感',
            '電壓表內阻非常高（約 20 MΩ），迫使電流全部流過低電阻樣品、幾乎不流經電壓表與 r₃, r₄',
            '將四條導線全部浸泡在液態氦中使電阻歸零',
            '把電流源與電壓表串聯在同一條路徑上',
          ],
          answerIndex: 1,
          explanation: '由於電壓表支路內阻高達 ~20 MΩ，電流不會流入電壓表，因此內側引線 r₃, r₄ 上沒有壓降，電壓表讀數純粹來自樣品 R₀。',
        },
        {
          id: 'ch6-7-q15',
          question: '若某高電阻樣品的電阻高達 10 MΩ，卻錯誤地使用四點法（電壓表內阻約 20 MΩ）量測，會發生什麼結果？',
          options: [
            '會高估真實電阻',
            '會得到完全精確的數值',
            '部分電流會分流進電壓表，導致低估真實電阻；應改用兩點法',
            '電壓表會讀到負值',
          ],
          answerIndex: 2,
          explanation: '當樣品電阻與電壓表內阻相當時，電流會分流進電壓表，使得「全部電流 I 都流經樣品」的假設失效，因此會低估真實電阻 R₀。此時引線電阻相對可忽略，應改用兩點法。',
        },
      ],
    },
    {
      id: 'ch6-7-s6',
      title: '金屬電阻率的溫度行為與 Matthiessen’s Rule 伏筆',
      timestampStart: '45:13',
      timestampEnd: '52:15',
      plainExplanation: [
        '掌握了量測電阻率的方法後，最後一段老師帶我們看真實金屬的電阻率 $\\rho(T)$ 隨溫度變化長什麼樣子。它明確分成**兩個溫度區間**：',
        '**A. 高溫／室溫區（例如 300 K）**：此時原子晶格劇烈熱振動，傳導電子往前衝的時候主要會撞到**晶格聲子（lattice phonons）**，這種散射主導了高溫電阻率，記作 $\\rho_L$（$L$ 代表 lattice）。',
        '**B. 極低溫／液態氦溫度區（4 K）**：降到極低溫後，晶格幾乎「凍結」不再振動（聲子貢獻 $\\rho_L$ 幾乎消失），但實驗上**仍然測得到非零的殘餘電阻率**！這來自電子撞到樣品裡無法完全消除的**雜質原子（impurity atoms）**，以及**晶格機械缺陷（mechanical imperfections）**——例如該有原子的地方空了一個洞（void）、或某些原子間距被擠歪了。這個與溫度無關的低溫殘餘項記作 $\\rho_{\\text{imp}}$。',
        '最後老師拋出了一個讓人非常驚訝的現象：自然界對我們很好，實驗上測到的總電阻率竟然可以直接當成「兩個電阻**串聯**」一樣直接相加：$\\rho_{\\text{tot}} = \\rho_{\\text{imp}} + \\rho_L$！老師特別強調，**這不是基本物理定律，而是一個經驗發現（empirical discovery）**。為什麼令人意外呢？因為如果你把「聲子散射」跟「雜質散射」想像成電流通過材料時的兩條平行通道（**並聯**），按照高中電路學，並聯時應該相加的是**電導率** $\\sigma_{\\text{tot}} = \\sigma_L + \\sigma_{\\text{imp}}$，也就是 $\\frac{1}{\\rho_{\\text{tot}}} = \\frac{1}{\\rho_L} + \\frac{1}{\\rho_{\\text{imp}}}$，根本不可能輕鬆拆成兩項相加！老師笑著收尾：「它叫起來像串聯一樣，但事實上是並聯的——下禮拜再講！」',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: '投影片與板書重繪：晶格缺陷示意與金屬 ρ(T) 溫度曲線',
          caption: '左圖：理想週期晶格 (a) vs 含雜質原子（深色實心點）與空缺/空洞（虛線圓）的實際晶格 (b)。右圖：金屬電阻率 ρ 隨溫度 T 的變化，低溫由 ρ_imp 主導，高溫由 ρ_L 主導。',
          svg: `<svg viewBox="0 0 680 220" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect width="680" height="220" fill="#ffffff" rx="8"/>
  <!-- Left: Ideal lattice (a) -->
  <g transform="translate(30, 32)">
    <rect x="0" y="0" width="140" height="140" rx="4" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
    <text x="70" y="160" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">(a) 理想週期晶格</text>
    <!-- 4x4 grid of ideal atoms -->
    <g fill="#ffffff" stroke="#334155" stroke-width="1.6">
      <circle cx="25" cy="25" r="7"/><circle cx="55" cy="25" r="7"/><circle cx="85" cy="25" r="7"/><circle cx="115" cy="25" r="7"/>
      <circle cx="25" cy="55" r="7"/><circle cx="55" cy="55" r="7"/><circle cx="85" cy="55" r="7"/><circle cx="115" cy="55" r="7"/>
      <circle cx="25" cy="85" r="7"/><circle cx="55" cy="85" r="7"/><circle cx="85" cy="85" r="7"/><circle cx="115" cy="85" r="7"/>
      <circle cx="25" cy="115" r="7"/><circle cx="55" cy="115" r="7"/><circle cx="85" cy="115" r="7"/><circle cx="115" cy="115" r="7"/>
    </g>
    <g fill="#334155">
      <circle cx="25" cy="25" r="1.5"/><circle cx="55" cy="25" r="1.5"/><circle cx="85" cy="25" r="1.5"/><circle cx="115" cy="25" r="1.5"/>
      <circle cx="25" cy="55" r="1.5"/><circle cx="55" cy="55" r="1.5"/><circle cx="85" cy="55" r="1.5"/><circle cx="115" cy="55" r="1.5"/>
      <circle cx="25" cy="85" r="1.5"/><circle cx="55" cy="85" r="1.5"/><circle cx="85" cy="85" r="1.5"/><circle cx="115" cy="85" r="1.5"/>
      <circle cx="25" cy="115" r="1.5"/><circle cx="55" cy="115" r="1.5"/><circle cx="85" cy="115" r="1.5"/><circle cx="115" cy="115" r="1.5"/>
    </g>
  </g>
  <!-- Middle: Imperfect lattice (b) -->
  <g transform="translate(195, 32)">
    <rect x="0" y="0" width="140" height="140" rx="4" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
    <text x="70" y="160" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">(b) 含雜質與空洞缺陷</text>
    <g fill="#ffffff" stroke="#334155" stroke-width="1.6">
      <circle cx="25" cy="25" r="7"/><circle cx="55" cy="25" r="7"/><circle cx="85" cy="25" r="7"/><circle cx="115" cy="25" r="7"/>
      <circle cx="25" cy="55" r="7"/><circle cx="55" cy="55" r="7"/><circle cx="115" cy="55" r="7"/>
      <circle cx="25" cy="85" r="7"/><circle cx="55" cy="85" r="7"/><circle cx="85" cy="85" r="7"/><circle cx="115" cy="85" r="7"/>
      <circle cx="25" cy="115" r="7"/><circle cx="85" cy="115" r="7"/><circle cx="115" cy="115" r="7"/>
    </g>
    <!-- Impurity atom -->
    <circle cx="85" cy="55" r="8.5" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/>
    <text x="103" y="42" font-size="9.5" font-weight="700" fill="#dc2626">雜質</text>
    <!-- Void / vacancy -->
    <circle cx="55" cy="115" r="7" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2"/>
    <text x="55" y="133" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">空洞 (void)</text>
  </g>
  <!-- Right: rho vs T curve -->
  <g transform="translate(395, 28)">
    <!-- Axes -->
    <line x1="0" y1="150" x2="245" y2="150" stroke="#334155" stroke-width="1.8" marker-end="url(#arrowAxis)"/>
    <line x1="0" y1="150" x2="0" y2="8" stroke="#334155" stroke-width="1.8" marker-end="url(#arrowAxis)"/>
    <text x="-12" y="14" text-anchor="end" font-size="14" font-weight="700" fill="#0f172a">ρ</text>
    <text x="242" y="168" text-anchor="end" font-size="14" font-weight="700" fill="#0f172a">T</text>
    <!-- Curve -->
    <path d="M 0 124 Q 55 123, 95 102 T 220 18" fill="none" stroke="#2563eb" stroke-width="2.5"/>
    <!-- Low-T circle highlight (rho_imp) -->
    <ellipse cx="22" cy="124" rx="22" ry="11" fill="none" stroke="#ea580c" stroke-width="1.8"/>
    <text x="12" y="96" font-size="12" font-weight="700" fill="#ea580c">ρ_imp</text>
    <text x="6" y="109" font-size="9.5" fill="#475569">(~4 K 雜質/缺陷)</text>
    <!-- High-T oval highlight (rho_L) -->
    <ellipse cx="158" cy="62" rx="46" ry="22" transform="rotate(-38 158 62)" fill="none" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="4,3"/>
    <text x="186" y="94" font-size="12" font-weight="700" fill="#16a34a">ρ_L</text>
    <text x="166" y="108" font-size="9.5" fill="#475569">(~300 K 聲子碰撞)</text>
  </g>
  <defs>
    <marker id="arrowAxis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
</svg>`,
        },
        {
          type: 'equation',
          label: '經驗發現（串聯形式） vs 並聯通道預期',
          latex: '\\text{經驗式：}\\; \\rho_{\\text{tot}} = \\rho_{\\text{imp}} + \\rho_L \\qquad \\text{vs.} \\qquad \\text{並聯預期：}\\; \\frac{1}{\\rho_{\\text{tot}}} = \\frac{1}{\\rho_L} + \\frac{1}{\\rho_{\\text{imp}}}',
          note: '老師指出：若將兩種機制視為平行通道（並聯），理論上能相加的是電導率 σ = σ_L + σ_imp；但實際上卻能直接寫成電阻率相加，原因留待下週（CH6-8）揭曉。',
        },
      ],
      teacherTips: [
        '高溫（300 K）主導機制是**晶格聲子（lattice phonons）**碰撞；極低溫（4 K）聲子凍結，主導機制是**雜質原子（impurity）與晶格缺陷（mechanical imperfections）**碰撞。',
        '務必記住老師強調的重點：$\\rho_{\\text{tot}} = \\rho_{\\text{imp}} + \\rho_L$ 是**經驗發現**，而非像歐姆定律一樣從第一原理自動成立的定理。',
      ],
      quiz: [
        {
          id: 'ch6-7-q16',
          question: '在室溫（300 K）下，大部分金屬的電阻率主要由哪一種散射機制所主導？',
          options: [
            '電子與電子之間的彈性碰撞',
            '傳導電子與晶格聲子（lattice phonons）的碰撞',
            '傳導電子與空缺（void）的碰撞',
            '外加磁場造成的勞侖茲力',
          ],
          answerIndex: 1,
          explanation: '在高溫／室溫區，晶格原子熱振動劇烈，電子與晶格聲子的碰撞（ρ_L）是金屬電阻率的主要來源。',
        },
        {
          id: 'ch6-7-q17',
          question: '在液態氦溫度（4 K）下，聲子振動幾乎停止，為何金屬樣品仍然測得到非零的電阻率 ρ_imp？',
          options: [
            '因為電子在低溫下會變成質子',
            '因為電子仍會與雜質原子（impurity atoms）及晶格機械缺陷（imperfections）碰撞',
            '因為四點法在 4 K 下一定會失效',
            '因為溫度太低導致導線斷裂',
          ],
          answerIndex: 1,
          explanation: '即使晶格不再振動，真實樣品中仍不可避免存在雜質原子、空洞（void）或原子間距畸變等缺陷，造成低溫殘餘電阻率 ρ_imp。',
        },
        {
          id: 'ch6-7-q18',
          question: '關於經驗式 ρ_tot = ρ_imp + ρ_L，老師在課末提出了哪一個物理疑問作為下週伏筆？',
          options: [
            '為什麼 ρ_imp 在高溫下會變成負數',
            '若將 ρ_L 與 ρ_imp 視為並聯的導電通道，照電路學應是電導率相加（1/ρ_tot = 1/ρ_L + 1/ρ_imp），為何實驗上卻能像串聯一樣直接將電阻率相加？',
            '為什麼金屬的電阻率隨溫度上升而下降',
            '為什麼必須使用直流電而非交流電',
          ],
          answerIndex: 1,
          explanation: '老師特別畫出並聯方塊圖並寫下 1/ρ_tot = 1/ρ_L + 1/ρ_imp，指出總電阻率能直接寫成「看似串聯」的 ρ_tot = ρ_imp + ρ_L 其實只是經驗發現，將於下週詳解背後的機制。',
        },
      ],
    },
  ],
};
