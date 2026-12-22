export default {
  id: 'ch7-5',
  code: 'CH7-5',
  chapter: 7,
  title: '能帶填滿判據：金屬、半金屬與絕緣體',
  date: '2026-12-10',
  duration: '48:42',
  youtubeId: 'oKjVglL0Yx0',
  youtubeUrl: 'https://www.youtube.com/watch?v=oKjVglL0Yx0',
  overview:
    '本集為第七章的收尾總結，將前一集「每個能帶有 $2N$ 個獨立軌域」的結論，直接應用於判斷固體到底是金屬（metal）、半金屬（semi-metal）還是絕緣體（insulator）。課程首先比較三種能帶填滿情境（半滿 half filled 與全滿 exactly filled）；接著列出絕緣體的課本三大條件，並補上老師額外強調的第四條件「費米能階 $E_F$ 必須落在能隙內」以及「價電子數必須為偶數」。隨後透過能帶示意圖區分金屬與半金屬，特別點出課本未明說的關鍵物理：半金屬跨能帶躍遷需要**聲子（phonon）提供動量轉移**。最後歸納元素週期表規則，解釋為何擁有偶數價電子的鹼土金屬（Be, Mg, Ca）仍能導電（能帶在不同 $k$ 點重疊），並提醒簡單計數規則僅適用於元素固體；面對化合物時可能出現著名的**金屬–絕緣體轉變（Metal–Insulator Transition, MIT）**。片尾公告作業 **HW #4**。',
  examHighlights: [
    {
      tag: '老師補充考點',
      title: '絕緣體的第四個條件：費米能階 E_F 必須落在能隙（gap）內',
      detail: '課本列出三個條件（價電子剛好填滿能帶、更高能帶全空、兩者間存在能隙）。老師特別補上第四點「E_F stays within the gap」，因為就連金屬也會因 Bragg 反射而在其他能量處出現能隙，差別在於金屬的 E_F 並未落在能隙裡。',
      timestamp: '14:52',
      seconds: 892,
    },
    {
      tag: '核心觀念',
      title: '絕緣體必備條件：每個原胞的價電子數必須為偶數',
      detail: '因為每個能帶總共可容納 2N 個軌域（考慮自旋 up / down），要剛好把某個能帶填滿（exactly filled）而不留下半滿能帶，總電子數必須是 2N 的倍數，即每個原胞的價電子數必為偶數；奇數（如 1 個）一定無法填滿。',
      timestamp: '28:33',
      seconds: 1713,
    },
    {
      tag: '課本未寫的重點',
      title: '半金屬導電需要聲子（phonon）提供動量轉移',
      detail: '半金屬的價帶頂端與導帶底端雖然在能量上重疊，但位於不同的波向量 k 點。電子即使能量足夠，仍須改變動量（Δk ≠ 0）才能跨能帶躍遷，必須仰賴晶格振動的聲子（phonon）提供額外動量；因此溫度太低、聲子凍結時不利躍遷，且半金屬導電度整體仍不如一般金屬。',
      timestamp: '31:03',
      seconds: 1863,
    },
    {
      tag: '常見例外／易錯陷阱',
      title: '鹼土金屬（Be, Mg, Ca）有偶數價電子，卻不是絕緣體',
      detail: '鹼土金屬每個原胞有 2 個價電子，照單一能帶規則似乎會成為絕緣體；但實際上它們的導帶與價帶在不同 k 點發生能量重疊（類似半金屬），因此仍可導電，只是導電能力不如鹼金屬（如 Li, Na, K）。',
      timestamp: '42:18',
      seconds: 2538,
    },
    {
      tag: '研究與適用範圍提醒',
      title: '簡單計數規則只適用於單一元素固體，化合物可能發生 MIT',
      detail: '老師強調本章的填滿規則主要用來理解最簡單的單一元素固體；在化合物（compound）中規則常會失效，原本數電子以為是絕緣體的材料實際上卻可能是金屬，稱為金屬–絕緣體轉變（Metal–Insulator Transition, MIT）。',
      timestamp: '46:48',
      seconds: 2808,
    },
    {
      tag: '作業公告',
      title: '作業四（HW #4）',
      detail: '老師於課程最後公告本次只有一項作業，即 HW #4。',
      timestamp: '48:15',
      seconds: 2895,
    },
  ],
  sections: [
    {
      id: 'ch7-5-s1',
      title: '能帶填滿的三種基本情境：Half-filled 與 Exactly Filled',
      timestampStart: '00:00',
      timestampEnd: '09:50',
      plainExplanation: [
        '延續上一集（CH7-4）最重要的結論：一塊由 $N$ 個原胞（primitive cells）組成的晶體，在第一布里淵區（1st Brillouin zone）內共有 $N$ 個獨立的波向量 $k$ 點；考慮到電子自旋向上（spin up）與向下（spin down）兩種狀態後，**每一個能帶總共有 $2N$ 個獨立軌域（orbitals）**。',
        '知道「一個容器可以裝 $2N$ 個電子」之後，接下來就可以像排座位一樣，把價電子由低能量往高能量填進去。老師忽略了緊束縛的內層核心電子（inner core electrons），只看最外層決定導電性的價電子，並列出三種最經典的情境：',
        '1. **每個原胞 1 個原子，每個原子貢獻 1 個價電子**（例如週期表第一行鹼金屬 Li, Na, K）：總電子數為 $N$，只填了 $2N$ 個軌域的一半，稱為 **半滿（half filled）**。',
        '2. **每個原胞 1 個原子，每個原子貢獻 2 個價電子**（例如週期表第二行鹼土金屬 Be, Mg, Ca）：總電子數為 $2N$，剛好把一個能帶完全塞滿，稱為 **全滿（exactly filled）**。',
        '3. **每個原胞 2 個原子，每個原子貢獻 1 個價電子**：每個原胞同樣貢獻 $2 \\times 1 = 2$ 個價電子，全晶體共有 $2N$ 個價電子，因此結果也是 **全滿（exactly filled）**。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '前情提要（板書左側）',
          text: '• The total # of points is $N$, which is the # of primitive cells.\n• The total # of orbitals is $2N$.（含自旋向上與向下，因此單一能帶最多容納 $2N$ 個電子）',
        },
        {
          type: 'equation',
          label: '單一能帶電子填充數關係',
          latex: 'N_{\\text{orbitals}} = 2N, \\qquad N_{\\text{valence}} = N \\cdot n_{\\text{atom/cell}} \\cdot z_{\\text{e/atom}}',
          note: '其中 $N$ 為原胞總數，$n_{\\text{atom/cell}}$ 為每個原胞的原子數，$z_{\\text{e/atom}}$ 為每個原子貢獻的價電子數（忽略內層核心電子）。',
        },
        {
          type: 'table',
          label: '三種能帶填滿情境對照表（重排板書內容）',
          headers: ['情境', '每原胞原子數', '每原子價電子數', '總價電子數', '能帶填滿狀態', '代表元素／說明'],
          rows: [
            ['情境一', '1', '1', '$N$', '**half filled（半滿）**', '週期表第一行：Li, Na, K 等'],
            ['情境二', '1', '2', '$2N$', '**exactly filled（全滿）**', '週期表第二行：Be, Mg, Ca 等'],
            ['情境三', '2', '1', '$2N$', '**exactly filled（全滿）**', '雙原子基元晶體，每原胞共貢獻 2 個電子'],
          ],
        },
      ],
      teacherTips: [
        '計算填滿程度時，只考慮最外層的價電子，**忽略內層核心電子（inner core electrons）**。',
        '關鍵不是「單一原子」有幾個電子，而是「**每個原胞（primitive cell）**總共貢獻幾個價電子」。',
      ],
      quiz: [
        {
          id: 'ch7-5-q1',
          question: '若一維晶體共有 $N$ 個原胞，考慮電子自旋（up / down）後，單一能帶總共可容納多少個電子？',
          options: ['$2N$ 個', '$N$ 個', '$N/2$ 個', '$4N$ 個'],
          answerIndex: 0,
          explanation: '第一布里淵區內有 $N$ 個獨立的 $k$ 點（空間軌域），每個空間軌域因包立不相容原理可容納自旋向上與向下各 1 個電子，故總共 $2N$ 個軌域。',
        },
        {
          id: 'ch7-5-q2',
          question: '某單原子晶體（每原胞 1 個原子）每個原子貢獻 1 個價電子（如 Li, Na, K），其最高佔據能帶的填滿狀態為何？',
          options: ['half filled（半滿）', 'exactly filled（全滿）', 'empty（全空）', '填滿兩個能帶'],
          answerIndex: 0,
          explanation: '全晶體共有 $N$ 個價電子，而一個能帶的軌域數為 $2N$，故僅填滿一半（$N / 2N = 1/2$），即 half filled。',
        },
        {
          id: 'ch7-5-q3',
          question: '若某晶體的每個原胞含有 2 個原子，且每個原子各貢獻 1 個價電子，其能帶填滿狀態與下列何者相同？',
          options: [
            '每個原胞含 1 個原子、每原子貢獻 2 個價電子的晶體（皆為 exactly filled）',
            '每個原胞含 1 個原子、每原子貢獻 1 個價電子的晶體（皆為 half filled）',
            '全空能帶',
            '無法判斷，一定為半滿',
          ],
          answerIndex: 0,
          explanation: '判斷填滿程度看的是「每個原胞的總價電子數」。$2 \\times 1 = 2$ 個電子／原胞，全晶體共 $2N$ 個電子，剛好填滿單一能帶（exactly filled）。',
        },
      ],
    },
    {
      id: 'ch7-5-s2',
      title: '絕緣體（Insulator）的四大條件與導帶／價帶',
      timestampStart: '09:50',
      timestampEnd: '22:42',
      plainExplanation: [
        '搞懂填滿狀態後，我們先來定義最單純的**絕緣體（Insulator）**。課本列出了三個必要條件：第一，價電子剛好填滿一個或多個能帶（valence electrons exactly fill one or more bands）；第二，能量更高的其他能帶完全是空的（other bands at higher energy are empty）；第三，全滿的能帶與全空的能帶之間存在一個**能隙（energy gap, $E_g$）**。',
        '不過老師在黑板上特別用 `+` 號補上**課本沒寫的第四個條件**：**費米能階 $E_F$ 必須落在能隙內（$E_F$ stays within the gap）**。為什麼要補這一點？因為就連金屬，只要有週期晶格造成的 Bragg 反射，在其他高能量位置也可能存在能隙；決定材料是否為絕緣體的關鍵，是**最高填滿能量（$E_F$）有沒有正好卡在能隙裡**。',
        '在最簡單的簡化能帶圖（$k \\in [0, \\pi/a]$，將第二能帶折疊回第一布里淵區）中，下方填滿電子的能帶稱為**價帶（valence band）**，上方全空的能帶稱為**導帶（conduction band）**。老師分享了他的記憶法：想讓材料導電，必須把電子激發跳到上面那個能帶去，所以負責「導電（conduction）」的上面那條就叫 **conduction band**，這樣永遠不會搞反！',
        '絕緣體並非「永遠不導電」，而是取決於外界提供的能量與能隙 $E_g$ 的比較。在教室室溫（約 $25^\\circ\\text{C} \\approx 298\\,\\text{K}$）下，熱能量尺度為 $k_B T \\approx 0.026\\,\\text{eV}$。若 $k_B T \\ll E_g$，電子根本跳不上去，所以表現為絕緣體。想讓絕緣體導電有兩種方式：**加熱**（但往往還沒導電前晶格就先融化了）或施加**高電壓**（這也是高壓電警告標誌的意義——電壓夠高時任何絕緣體都會被擊穿而導電）。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '絕緣體（Insulator）的四大條件（重排板書）',
          text: '1. Valence electrons **exactly fill** one or more bands.（價電子剛好填滿一個或多個能帶）\n2. Other bands (at higher energy) are **empty**.（更高能量的其他能帶全空）\n3. There is an **energy gap ($E_g$)** between ① & ②.（滿帶與空帶之間存在能隙）\n4. **（老師補充，課本未寫）** $E_F$ **stays within the gap**.（費米能階落在能隙內）',
        },
        {
          type: 'diagram',
          label: '絕緣體的簡化能帶結構圖（第一布里淵區折疊畫法）',
          svg: `<svg viewBox="0 0 560 280" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:560px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-75-ins" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <pattern id="hatch-ins" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#65a30d" stroke-width="2.2" stroke-opacity="0.75"/>
    </pattern>
  </defs>
  <!-- Title -->
  <text x="280" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Insulator（絕緣體）：E_F 落在能隙 E_g 內</text>
  <!-- Axes -->
  <line x1="90" y1="230" x2="365" y2="230" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-75-ins)"/>
  <line x1="90" y1="230" x2="90" y2="42" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-75-ins)"/>
  <text x="372" y="235" font-family="serif" font-size="16" font-style="italic" fill="#0f172a">k</text>
  <text x="80" y="45" text-anchor="end" font-family="serif" font-size="16" font-style="italic" fill="#0f172a">E</text>
  <text x="86" y="248" text-anchor="middle" font-family="serif" font-size="13" fill="#0f172a">0</text>
  <!-- Zone boundary -->
  <line x1="295" y1="230" x2="295" y2="55" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,5"/>
  <text x="295" y="250" text-anchor="middle" font-family="serif" font-size="15" fill="#0f172a">π/a</text>
  <!-- Filled Valence Band -->
  <path d="M 90 228 Q 200 218 295 156 L 295 230 L 90 230 Z" fill="url(#hatch-ins)" stroke="none"/>
  <path d="M 90 228 Q 200 218 295 156" fill="none" stroke="#15803d" stroke-width="2.6"/>
  <!-- Empty Conduction Band -->
  <path d="M 90 62 Q 190 112 295 112" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <!-- Fermi Level EF -->
  <line x1="90" y1="134" x2="335" y2="134" stroke="#ea580c" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="78" y="139" text-anchor="end" font-family="serif" font-size="15" font-weight="bold" fill="#ea580c">E_F</text>
  <!-- Energy Gap Eg -->
  <line x1="312" y1="114" x2="312" y2="154" stroke="#dc2626" stroke-width="1.8" marker-start="url(#arr-75-ins)" marker-end="url(#arr-75-ins)"/>
  <text x="322" y="139" font-family="serif" font-size="15" font-weight="bold" fill="#dc2626">E_g</text>
  <!-- Labels -->
  <text x="385" y="96" font-family="sans-serif" font-size="13" font-weight="bold" fill="#2563eb">Conduction band</text>
  <text x="385" y="114" font-family="sans-serif" font-size="12" fill="#475569">導帶（全空，empty）</text>
  <text x="385" y="182" font-family="sans-serif" font-size="13" font-weight="bold" fill="#15803d">Valence band</text>
  <text x="385" y="200" font-family="sans-serif" font-size="12" fill="#475569">價帶（全滿，filled）</text>
  <text x="280" y="272" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#475569">室溫熱能 k_B T ≪ E_g 時，價帶電子無法躍遷至導帶</text>
</svg>`,
          caption: '簡化絕緣體能帶圖：斜線區代表已填滿電子的價帶，上方藍線為全空導帶，橘色虛線 E_F 落在能隙 E_g 之中。',
        },
        {
          type: 'equation',
          label: '室溫熱能尺度與絕緣條件',
          latex: 'k_B T \\ll E_g \\qquad (T \\approx 25^\\circ\\text{C} = 298\\,\\text{K} \\implies k_B T \\approx 0.026\\,\\text{eV})',
          note: '若外界能量（熱能 $k_B T$ 或高電場加速能量）遠小於能隙 $E_g$，電子無法跨過能隙進入導帶，材料表現為絕緣體。',
        },
        {
          type: 'interactive',
          widget: 'band-gap',
        },
      ],
      teacherTips: [
        '記得老師特別補上的**第 4 條**：$E_F$ stays within the gap！金屬也會有能隙（由 Bragg 反射產生），只是 $E_F$ 沒有落在能隙內。',
        '記憶法：必須提供足夠能量把電子送到**導帶（conduction band）**才會導電，所以上面空的能帶叫導帶、下面填滿的叫價帶。',
      ],
      quiz: [
        {
          id: 'ch7-5-q4',
          question: '除了課本列出的三個絕緣體條件外，老師在黑板上特別補充了哪一個關鍵的第四條件？',
          options: [
            '費米能階 $E_F$ 必須落在能隙（gap）之內',
            '材料在室溫下必須是晶體結構的液態',
            '能隙 $E_g$ 必須嚴格等於零',
            '導帶與價帶必須在 $k=0$ 處重疊',
          ],
          answerIndex: 0,
          explanation: '老師強調，就連金屬也會因週期晶格的 Bragg 反射而在其他能量處形成能隙；唯有當費米能階 $E_F$ 落在該能隙內時，材料才是絕緣體。',
        },
        {
          id: 'ch7-5-q5',
          question: '在簡化的絕緣體能帶圖中，位於能隙上方（全空）與能隙下方（全滿）的能帶分別稱為什麼？',
          options: [
            '上方為導帶（conduction band），下方為價帶（valence band）',
            '上方為價帶（valence band），下方為導帶（conduction band）',
            '上方為核心帶，下方為自由帶',
            '兩者皆稱為費米帶',
          ],
          answerIndex: 0,
          explanation: '電子必須獲得足夠能量跳上上方的空帶才能導電，因此上方稱為導帶（conduction band），下方已填滿的稱為價帶（valence band）。',
        },
        {
          id: 'ch7-5-q6',
          question: '關於「如何讓絕緣體開始導電」，下列敘述何者正確？',
          options: [
            '提供足夠能量（如加熱或施加高電壓），但加熱常在導電前就讓晶格融化',
            '只要把溫度降到絕對零度即可',
            '絕緣體在任何高電壓下都絕對不可能導電',
            '只要讓能隙 $E_g$ 變得比 $k_B T$ 更大即可',
          ],
          answerIndex: 0,
          explanation: '老師指出可透過加熱或高電壓提供能量讓電子跨越 $E_g$；加熱可能在導電前先熔化材料，而高壓電警告牌則提醒大家夠高的電壓會讓任何絕緣體變成導體。',
        },
      ],
    },
    {
      id: 'ch7-5-s3',
      title: '金屬（Metal）的能帶特徵與絕緣體的偶數電子判據',
      timestampStart: '22:42',
      timestampEnd: '29:20',
      plainExplanation: [
        '對照絕緣體，**金屬（Metal）**的能帶圖就非常直觀：電子一路把下方的能帶填滿後，還有多餘的電子必須繼續填入上方的導帶（conduction band），也就是說**費米能階 $E_F$ 直接穿過導帶（部分填滿）**。因為在 $E_F$ 附近緊鄰著大量未佔據的空狀態，只要施加微小的電場，電子就能輕鬆加速並形成電流。',
        '講完金屬與半金屬的初步畫法後，老師突然回頭補了一個給絕緣體的小測驗（板書左側黃色粉筆）：「**要剛好填滿絕緣體的價帶，每個原胞的價電子數有什麼限制？**」',
        '答案很乾淨：**必須是偶數（# of valence electrons must be an even #）**！因為每個能帶總共可容納 $2N$ 個電子（偶數個軌域）。如果晶體總價電子數是 $N$（即每個原胞貢獻奇數個電子），你永遠不可能把某個能帶「剛好填滿」，一定會留下一條半滿（half filled）的能帶。',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: '金屬（Metal）的簡化能帶結構圖',
          svg: `<svg viewBox="0 0 560 270" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:560px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-75-met" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <pattern id="hatch-met" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#65a30d" stroke-width="2.2" stroke-opacity="0.75"/>
    </pattern>
  </defs>
  <text x="280" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Metal（金屬）：E_F 落在部分填滿的導帶內</text>
  <!-- Axes -->
  <line x1="90" y1="225" x2="365" y2="225" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-75-met)"/>
  <line x1="90" y1="225" x2="90" y2="42" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-75-met)"/>
  <text x="372" y="230" font-family="serif" font-size="16" font-style="italic" fill="#0f172a">k</text>
  <text x="80" y="45" text-anchor="end" font-family="serif" font-size="16" font-style="italic" fill="#0f172a">E</text>
  <text x="86" y="243" text-anchor="middle" font-family="serif" font-size="13" fill="#0f172a">0</text>
  <!-- Zone boundary -->
  <line x1="295" y1="225" x2="295" y2="55" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,5"/>
  <text x="295" y="245" text-anchor="middle" font-family="serif" font-size="15" fill="#0f172a">π/a</text>
  <!-- Filled Lower Band -->
  <path d="M 90 223 Q 200 213 295 156 L 295 225 L 90 225 Z" fill="url(#hatch-met)" stroke="none"/>
  <path d="M 90 223 Q 200 213 295 156" fill="none" stroke="#15803d" stroke-width="2.5"/>
  <!-- Partially Filled Upper Band (below EF = 92) -->
  <path d="M 160 92 Q 225 112 295 112 L 295 92 Z" fill="url(#hatch-met)" stroke="none"/>
  <!-- Upper Band Curve -->
  <path d="M 90 60 Q 190 112 295 112" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <!-- EF line -->
  <line x1="90" y1="92" x2="335" y2="92" stroke="#ea580c" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="78" y="97" text-anchor="end" font-family="serif" font-size="15" font-weight="bold" fill="#ea580c">E_F</text>
  <!-- Annotations -->
  <text x="382" y="96" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#ea580c">E_F 穿過導帶</text>
  <text x="382" y="114" font-family="sans-serif" font-size="12" fill="#475569">導帶部分填滿（斜線區）</text>
  <text x="382" y="132" font-family="sans-serif" font-size="12" fill="#475569">上方仍有大量空軌域 → 易導電</text>
  <text x="382" y="182" font-family="sans-serif" font-size="12" fill="#15803d">下層能帶全滿</text>
</svg>`,
          caption: '金屬能帶示意圖：電子填滿下層能帶後進一步填入上層導帶，E_F 直接落在導帶之中（注意：本圖為第二能帶部分填滿的示意，亦可用第一能帶半滿代表鹼金屬）。',
        },
        {
          type: 'note',
          label: '老師補上的絕緣體黃字結論（板書左側，28:33）',
          text: '• **# of valence electrons must be an even #.**\n• 原因：單一能帶有 $2N$ 個軌域（偶數）。若總電子數是 $N$（每原胞奇數個價電子），不可能剛好填滿任何一個能帶。',
        },
      ],
      teacherTips: [
        '「價電子數為偶數」是成為絕緣體的**必要條件**（但不是充分條件！後面會看到鹼土金屬與半金屬就算有偶數個價電子，仍可能因為能帶重疊而導電）。',
      ],
      quiz: [
        {
          id: 'ch7-5-q7',
          question: '在金屬的簡化能帶圖中，費米能階 $E_F$ 的位置具有什麼特徵？',
          options: [
            '$E_F$ 落在部分填滿的能帶（導帶）之內',
            '$E_F$ 嚴格落在寬廣的能隙正中央',
            '$E_F$ 高於所有存在的能帶',
            '$E_F$ 低於價帶底部',
          ],
          answerIndex: 0,
          explanation: '金屬之所以易導電，是因為 $E_F$ 穿過部分填滿的能帶（導帶），使費米面附近緊鄰大量空軌域，電子受極小外加電場即可移動。',
        },
        {
          id: 'ch7-5-q8',
          question: '下列關於「價電子數為偶數」與絕緣體關係的敘述，何者正確？',
          options: [
            '是絕緣體的必要條件，因為單一能帶可容納 $2N$ 個軌域',
            '是絕緣體的充要條件，只要是偶數就絕對是絕緣體',
            '絕緣體的每原胞價電子數必須是奇數',
            '價電子數的奇偶與是否填滿能帶毫無關係',
          ],
          answerIndex: 0,
          explanation: '單一能帶有 $2N$ 個軌域，故奇數價電子必留下半滿能帶（無法成為絕緣體）；但偶數價電子也不保證一定是絕緣體，因為若能帶重疊仍會形成半金屬／導體。',
        },
      ],
    },
    {
      id: 'ch7-5-s4',
      title: '半金屬（Semi-metal）：能帶重疊與聲子動量轉移',
      timestampStart: '29:20',
      timestampEnd: '34:01',
      plainExplanation: [
        '接著來到情況比較複雜的**半金屬（semi-metal）**。它的關鍵幾何特徵是：**導帶的底端（bottom of conduction band）在能量上比價帶的頂端（top of valence band）還要低，但兩者發生在不同的波向量 $k$ 點！**',
        '當我們畫出費米能階 $E_F$ 時，它會**同時切過價帶與導帶**：結果在較小 $k$ 點的導帶底部會填進一小袋電子（electron pocket），而在靠近 $\\pi/a$ 的價帶頂端則會留下一小塊**空的區域（板書特別用紅筆圈出 `empty`）**。因此它不是典型的良導體金屬，卻依然能夠導電，故稱為 semi-metal（semi 意即「一半」）。',
        '這裡老師特別停下來講了一個**課本沒寫、但極具物理深度的重點（31:03–33:57）**：假設我們想讓電子從價帶頂端跑到同一能量的導帶底端，能量看起來已經相同了，那還缺什麼？觀察兩點的位置會發現——**它們的 $k$ 值不一樣！**',
        '在量子力學中，$k$ 代表晶體動量（momentum）。因此電子跨越時**需要的是動量轉移（momentum transfer），而不只是能量**！這份額外的動量從哪裡來？答案是晶格振動的**聲子（phonon）**！正因如此，溫度較高（聲子振動活躍）對躍遷有幫助；而在低溫下聲子幾乎凍結（"phonons are dead"），不利於這種轉移。整體而言，比較絕對導電度時，**一般金屬仍優於半金屬**。',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: '半金屬（Semi-metal）能帶結構與聲子動量轉移示意圖',
          svg: `<svg viewBox="0 0 600 290" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:600px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-75-sm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="arr-75-ph" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
    <pattern id="hatch-sm" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="8" stroke="#65a30d" stroke-width="2.2" stroke-opacity="0.75"/>
    </pattern>
  </defs>
  <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Semi-metal（半金屬）：導帶底低於價帶頂（位於不同 k 點）</text>
  <!-- Axes -->
  <line x1="85" y1="230" x2="365" y2="230" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-75-sm)"/>
  <line x1="85" y1="230" x2="85" y2="42" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-75-sm)"/>
  <text x="372" y="235" font-family="serif" font-size="16" font-style="italic" fill="#0f172a">k</text>
  <text x="75" y="45" text-anchor="end" font-family="serif" font-size="16" font-style="italic" fill="#0f172a">E</text>
  <text x="81" y="248" text-anchor="middle" font-family="serif" font-size="13" fill="#0f172a">0</text>
  <!-- Zone boundary -->
  <line x1="295" y1="230" x2="295" y2="55" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,5"/>
  <text x="295" y="250" text-anchor="middle" font-family="serif" font-size="15" fill="#0f172a">π/a</text>
  <!-- Valence band filled below EF (146) -->
  <path d="M 85 228 Q 185 215 245 146 L 295 146 L 295 230 L 85 230 Z" fill="url(#hatch-sm)" stroke="none"/>
  <!-- Valence band curve -->
  <path d="M 85 228 Q 195 212 295 112" fill="none" stroke="#15803d" stroke-width="2.6"/>
  <!-- Empty pocket highlight near pi/a -->
  <path d="M 245 146 Q 270 124 295 112 L 295 146 Z" fill="#fee2e2" fill-opacity="0.7" stroke="#dc2626" stroke-width="1.8"/>
  <text x="307" y="133" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#dc2626">empty（空洞）</text>
  <!-- Conduction band pocket filled below EF -->
  <path d="M 118 146 Q 152 174 188 146 Z" fill="url(#hatch-sm)" stroke="none"/>
  <!-- Conduction band curve (minimum lower than valence band top!) -->
  <path d="M 85 60 Q 130 220 295 78" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <!-- EF line -->
  <line x1="85" y1="146" x2="345" y2="146" stroke="#ea580c" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="73" y="151" text-anchor="end" font-family="serif" font-size="15" font-weight="bold" fill="#ea580c">E_F</text>
  <!-- Electron momentum transfer arrow -->
  <circle cx="268" cy="146" r="4" fill="#0f172a"/>
  <circle cx="152" cy="146" r="4" fill="#7c3aed"/>
  <line x1="262" y1="146" x2="160" y2="146" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#arr-75-ph)"/>
  <text x="208" y="166" text-anchor="middle" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#7c3aed">Δk ≠ 0（需 phonon）</text>
  <!-- Right notes -->
  <text x="415" y="96" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#2563eb">Conduction band</text>
  <text x="415" y="114" font-family="sans-serif" font-size="11.5" fill="#475569">底端低於價帶頂端</text>
  <text x="415" y="165" font-family="sans-serif" font-size="12" font-weight="bold" fill="#7c3aed">跨能帶需要聲子</text>
  <text x="415" y="182" font-family="sans-serif" font-size="11.5" fill="#475569">• 同能量但 k 不同</text>
  <text x="415" y="199" font-family="sans-serif" font-size="11.5" fill="#475569">• 低溫聲子凍結 → 不利躍遷</text>
  <text x="415" y="216" font-family="sans-serif" font-size="11.5" fill="#475569">• 導電度：Metal &gt; Semi-metal</text>
  <text x="300" y="276" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#475569">畫圖重點：務必記得標出價帶頂端高於 E_F 的紅框 empty 區域</text>
</svg>`,
          caption: '半金屬能帶圖：導帶底部能量低於價帶頂端（不同 k 點），E_F 同時切過兩能帶，且價帶頂部留有 empty 區域；電子等能跨能帶須靠聲子提供 Δk。',
        },
        {
          type: 'equation',
          label: '半金屬跨能帶躍遷的動量守恆概念',
          latex: 'E_{\\text{cb,min}} < E_{\\text{vb,max}}, \\qquad k_{\\text{cb,min}} \\neq k_{\\text{vb,max}} \\implies \\Delta \\mathbf{p} = \\hbar \\Delta \\mathbf{k} \\;(\\text{由聲子提供})',
          note: '老師補充：此處不是差能量，而是差在波向量 $k$（晶體動量），必須透過 phonon vibration（聲子振動）完成動量轉移。',
        },
      ],
      teacherTips: [
        '畫半金屬能帶圖時，老師特別叮嚀：**一定要把價帶頂端高於 $E_F$ 的那塊標成 empty**，不要全部塗滿斜線！',
        '若考試問「半金屬不同 $k$ 點重疊時，電子躍遷需要什麼機制幫忙？」直接答：**聲子（phonon）振動提供動量轉移**。',
      ],
      quiz: [
        {
          id: 'ch7-5-q9',
          question: '半金屬（semi-metal）與絕緣體在能帶幾何上的最主要差異為何？',
          options: [
            '半金屬的導帶底端能量低於價帶頂端（位於不同 $k$ 點），$E_F$ 同時切過兩能帶',
            '半金屬完全沒有導帶',
            '半金屬的價帶完全是空的',
            '半金屬的能隙 $E_g$ 遠大於絕緣體',
          ],
          answerIndex: 0,
          explanation: '半金屬的導帶底端在能量上低於價帶頂端，使兩能帶在能量軸上重疊（不同 $k$ 點），導致價帶頂端局部清空（empty）、導帶底端局部填入電子而可導電。',
        },
        {
          id: 'ch7-5-q10',
          question: '在半金屬中，即使價帶電子與導帶空狀態具有相同的能量，跨能帶躍遷仍必須仰賴什麼機制？',
          options: [
            '聲子（phonon）振動提供動量轉移（改變波向量 $k$）',
            '將材料冷卻至絕對零度以增加電子質量',
            '把晶體融化以消除所有能帶',
            '不需要任何機制，波向量 $k$ 會自動守恆',
          ],
          answerIndex: 0,
          explanation: '老師特別補充（課本未寫）：由於兩處位於不同 $k$ 點，代表晶體動量不同，因此需要聲子（phonon）提供額外的動量轉移（momentum transfer）。',
        },
        {
          id: 'ch7-5-q11',
          question: '關於溫度對半金屬中聲子輔助躍遷的影響，以及其與一般金屬導電度的比較，何者正確？',
          options: [
            '較高溫度有利聲子輔助躍遷；整體而言一般金屬導電度仍優於半金屬',
            '絕對零度下聲子最活躍',
            '半金屬的導電度通常遠高於鹼金屬',
            '溫度變化對聲子數目完全沒有影響',
          ],
          answerIndex: 0,
          explanation: '低溫時聲子振動幾乎凍結（dead），不利提供動量轉移；而比較絕對導電度時，半金屬仍不如擁有大量自由載子的一般金屬（如鹼金屬）。',
        },
      ],
    },
    {
      id: 'ch7-5-s5',
      title: '元素分類規則、鹼土金屬例外與化合物的 MIT',
      timestampStart: '34:01',
      timestampEnd: '48:42',
      plainExplanation: [
        '最後老師將前面學到的能帶判據套用到真實的元素週期表上，整理出兩個主要族群：',
        '1. **鹼金屬（Alkali metals，週期表第一行）與貴金屬（Noble metals，板書列舉 `Cu, Ru, Rh, Ag, Pt, ...`）**：老師將它們歸類為每個原胞具有 1 個價電子，因此最高佔據能帶呈**半滿（half filled）**狀態，屬於典型的良導體金屬。（助教補充：嚴格而言，Kittel 課本最經典的單價貴金屬為 Cu, Ag, Au［$d^{10}s^1$］；至於 Ru, Rh, Pt 屬於鉑系過渡金屬，除了 $s$ 帶外還有部分填滿的 $d$ 帶共同參與導電，但重點物理同樣是能帶未填滿。）',
        '*(課堂小插曲：老師順帶分享貴金屬價格與自己的研究——他曾在 2020 年前研究 $\\text{Ni}_{1-x}\\text{Rh}_x$（$x = 0\\text{–}0.375$）合金，當時還負擔得起銠（Rh）樣品，但疫情後 Rh 價格暴漲，在課堂舉手投票中也拿下最貴第一名［Rh: 12 票、Pt: 8 票、Ru: 2 票、Au: 1 票］。)*',
        '2. **鹼土金屬（Alkali earth metals：Be, Mg, Ca, ...）**：屬於週期表第二行，每個原胞有 **2 個價電子（偶數）**。如果單純套用前面的奇偶規則，你會以為它們全部應該是絕緣體！**但它們顯然不是絕緣體。**原因正如上一節的半金屬：**導帶與價帶在不同的 $k$ 點發生能量重疊（overlap in energy at different $k$ points）**，因此它們依然是導體，只是導電能力不像鹼金屬那麼好。',
        '在第七章結尾，老師特別鄭重提醒大家這些規則的**適用邊界**：以上所有總結都是針對最簡單的**單一元素固體（elements）**。一旦來到**化合物（compounds）**，電子交互作用與能帶結構會變得複雜許多，單純數電子的方法往往會全部失效！有時原本預期是絕緣體的材料，實驗上卻是金屬——這就是當代凝聚態物理中非常著名且常登上頂級期刊的研究主題：**金屬–絕緣體轉變（Metal–Insulator Transition, MIT）**。最後老師公告作業 **HW #4**。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '元素金屬與鹼土金屬規則（重排板書內容）',
          text: '• **The alkali metals and the noble metals** (板書：`Cu, Ru, Rh, Ag, Pt, ...`) have **one valence electron** per primitive cell. $\\implies$ 最高佔據能帶 **half filled**。\n• **The alkali earth metals** (`Be, Mg, Ca, ...`) have **two valence electrons** per primitive cell. **The conduction and valence bands overlap in energy at different $k$ points.** $\\implies$ 仍可導電，但導電度不如鹼金屬。',
        },
        {
          type: 'table',
          label: '固體材料分類與電子計數總整理',
          headers: ['材料類型', '每原胞價電子數', '能帶與 $E_F$ 關係', '導電性與備註'],
          rows: [
            ['鹼金屬 / 單價貴金屬', '1（奇數）', '最高能帶 half filled，$E_F$ 在帶內', '良導體（Metal）'],
            ['絕緣體（理想元素）', '偶數（如 2）', '價帶全滿、導帶全空，**$E_F$ 在能隙 $E_g$ 內**', '室溫 $k_B T \\ll E_g$ 不導電'],
            ['半金屬 / 鹼土金屬', '偶數（如 2）', '導帶底低於價帶頂（不同 $k$ 點重疊）', '可導電，但導電度不如鹼金屬；跨帶需 phonon'],
            ['複雜化合物（Compound）', '可能為偶數或奇數', '簡單計數規則常失效', '可能出現 **MIT（Metal–Insulator Transition）**'],
          ],
        },
        {
          type: 'note',
          label: '課程行政與課堂補充紀錄',
          text: '• **老師研究案例**：$\\text{Ni}_{1-x}\\text{Rh}_x$（$x = 0\\text{–}0.375$），2020 年後銠（Rh）價格大幅飆升。\n• **本集公告作業**：**HW #4**（黑板 48:35 明確標示）。',
        },
      ],
      teacherTips: [
        '鹼土金屬（Be, Mg, Ca）是考試最愛出的反例題：「每個原胞有 2 個價電子，為何仍是導體？」必答：**導帶與價帶在不同 $k$ 點能量重疊（overlap in energy at different $k$ points）**。',
        '本章規則只適用於單一元素固體；化合物中數電子預測與實驗不符時，常涉及 **Metal–Insulator Transition (MIT)**。',
      ],
      quiz: [
        {
          id: 'ch7-5-q12',
          question: '鹼土金屬（Be, Mg, Ca 等）每個原胞具有 2 個價電子（偶數），但實驗上卻是導體而非絕緣體，原因為何？',
          options: [
            '它們的導帶與價帶在不同的 $k$ 點發生能量重疊',
            '它們的價電子數其實是奇數',
            '它們的原子在室溫下不會排列成晶格',
            '它們的能隙 $E_g$ 大到讓電子自動隧穿',
          ],
          answerIndex: 0,
          explanation: '儘管有偶數個價電子，但鹼土金屬的導帶底端能量低於價帶頂端（位於不同 $k$ 點），因此類似半金屬，兩能帶同時部分佔據／清空而能導電，只是導電度不如鹼金屬。',
        },
        {
          id: 'ch7-5-q13',
          question: '關於第七章所整理之「金屬／絕緣體電子計數規則」的適用範圍，下列何者正確？',
          options: [
            '主要適用於最簡單的單一元素固體；面對化合物時常會失效',
            '適用於所有元素、合金與複雜過渡金屬氧化物，絕無例外',
            '只適用於氣體分子',
            '只適用於有機高分子',
          ],
          answerIndex: 0,
          explanation: '老師在 46:48 強調這些總結是針對最簡單的單一元素固體；在化合物中常失效，例如預測為絕緣體卻實際上呈現金屬行為。',
        },
        {
          id: 'ch7-5-q14',
          question: '在化合物研究中，當材料在原本預期為絕緣體與金屬行為之間轉變的現象，被稱為什麼？',
          options: [
            'Metal–Insulator Transition（MIT，金屬–絕緣體轉變）',
            'Bragg Reflection（布拉格反射）',
            'Pauli Exclusion（包立不相容）',
            'Hall Effect（霍爾效應）',
          ],
          answerIndex: 0,
          explanation: '老師於 47:49 特別介紹這個凝聚態物理重要術語：Metal–Insulator Transition（金屬–絕緣體轉變）。',
        },
      ],
    },
  ],
};
