export default {
  id: 'ch6-1',
  code: 'CH6-1',
  chapter: 6,
  title: '自由電子費米氣體導論與包立不相容原理',
  date: '2026-11-05',
  duration: '47:07',
  youtubeId: '39He82WbIGI',
  youtubeUrl: 'https://www.youtube.com/watch?v=39He82WbIGI',
  overview:
    '本集跳過第五章（聲子熱容量），直接進入第六章「自由電子費米氣體（Free Electron Fermi Gas）」，以金屬的導電行為為切入點。首先用簡化能帶圖比較金屬（傳導帶與價帶重疊）與絕緣體（存在 1–10 eV 能隙）；接著解釋為什麼傳導電子在金屬裡能幾乎自由地跨越許多原子距離（波動性與週期晶格、包立不相容原理抑制電子間散射）；最後從量子力學的波函數反對稱性推導包立不相容原理（Pauli exclusion principle）及其推論，對比費米子與玻色子在低溫填滿能階的差異，並預告下一節的一維離散能階問題。',
  examHighlights: [
    {
      tag: '核心觀念',
      title: '導電測量的是電子而非聲子／晶格',
      detail: '用三用電表兩支探針量金屬電阻並聽到逼逼聲時，量到的現象與聲子（phonon）或晶格振動無關，而是電子從價帶（VB）移到傳導帶（CB）的行為。',
      timestamp: '01:43',
      seconds: 103,
    },
    {
      tag: '必考觀念',
      title: '金屬與絕緣體簡化能帶結構對比',
      detail: '金屬中傳導帶（CB，向上彎）與價帶（VB，向下彎）彼此重疊，不需額外注入能量即可導電；絕緣體的 CB 與 VB 之間存在約 1–10 eV 的禁帶（能隙 Δ），必須注入大於 Δ 的能量電子才能躍遷導電。',
      timestamp: '09:33',
      seconds: 573,
    },
    {
      tag: '必考觀念',
      title: '為何傳導電子幾乎能自由移動的兩大原因',
      detail: '(a) 電子在週期性結構中表現得像波（wave），在完美週期晶格中不易被反射散射；(b) 電子很少被其他電子散射，背後核心原因是包立不相容原理（Pauli exclusion principle）。',
      timestamp: '16:03',
      seconds: 963,
    },
    {
      tag: '易錯提醒',
      title: '包立不相容原理是基本原理，不是可證明的定理',
      detail: '老師特別強調「This is a principle, you cannot prove it.」費米子（如電子）的總波函數在交換兩粒子時必須為反對稱，這是量子力學的基本假設之一，必須區分「對稱空間態配反對稱自旋態」與「反對稱空間態配對稱自旋態（triplet 三重態）」。',
      timestamp: '24:13',
      seconds: 1453,
    },
    {
      tag: '易錯提醒',
      title: '別漏掉自旋三重態的另外兩個狀態 |↑↑⟩ 與 |↓↓⟩',
      detail: '老師在 40:15 特地回頭補上：當空間波函數為反對稱時，對稱的自旋態共有三個（spin triplet state），除了 (|↑↓⟩ + |↓↑⟩)/√2 之外，還有同向平行的 |↑↑⟩ 與 |↓↓⟩。正是這兩個狀態配合相同空間態時會導致 Φ_total = 0。',
      timestamp: '40:15',
      seconds: 2415,
    },
    {
      tag: '下節預告',
      title: '一維電子的離散能階',
      detail: '結尾（45:26）板書已寫出下一節標題「Energy levels in one dimension」，並提醒電子被限制在一維線段中時能量是離散（discrete）的，將於 CH6-2 展開推導。',
      timestamp: '45:26',
      seconds: 2726,
    },
  ],
  sections: [
    {
      id: 'ch6-1-s1',
      title: '第六章開場與金屬簡化能帶結構',
      timestampStart: '00:00',
      timestampEnd: '09:06',
      plainExplanation: [
        '課程一開始，老師說明今天暫時跳過第五章（聲子振動的比熱／熱容量），直接進入第六章「Free Electron Fermi Gas（自由電子費米氣體）」，有時間再回頭補第五章。這一章的主角是金屬（metals）。',
        '想像你拿著三用電表（multimeter）的兩支探針碰在一塊金屬兩端，切到導通檔會聽到「逼——」的聲音，或是讀到一個很小的電阻值。晶格原子確實構成了金屬的骨架，但你在電表上量到的現象，其實和聲子（phonon）或晶格振動無關，主角是金屬裡的「電子」。',
        '為了讓非物理系背景的同學也能掌握圖像，老師先畫出極簡版的「能帶結構（band structure）」：把電子的能量 $E$ 畫在縱軸、波向量 $k$（k-space / reciprocal lattice vector）畫在橫軸。雖然嚴格來說量子力學中的能階是離散（discrete）的，但我們先近似畫成連續的帶狀區域。',
        '向上凹（concave up）的能帶稱為傳導帶（conduction band, CB），向下凹（concave down）的稱為價帶（valence band, VB），兩者中間穿過一條水平虛線標示費米能階（Fermi level, $E_F$）。金屬最大的特徵就是：**VB 與 CB 重疊（overlap）**。所謂「導電（conduction）」就是電子從 VB 移動到 CB，因為兩帶已經重疊，不用額外提供能量，金屬隨時都處在可導電狀態。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '板書章節標題與核心定義',
          text: 'Chap 6: **Free electron Fermi gas (metals)**\n- Introduction: Simplified band structure of electrons\n- **Conduction**: an electron moves from **VB** (valence band) to **CB** (conduction band).',
        },
        {
          type: 'diagram',
          label: '金屬簡化能帶結構（Metal: E vs. k）',
          svg: `<svg viewBox="0 0 600 280" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:600px;display:block;margin:0 auto;">
  <defs>
    <marker id="arrow-s1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Title -->
  <text x="300" y="28" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="bold" fill="#0f172a">Metal（金屬）：CB 與 VB 重疊</text>
  <!-- Axes -->
  <line x1="120" y1="240" x2="120" y2="48" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow-s1)"/>
  <line x1="120" y1="240" x2="450" y2="240" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow-s1)"/>
  <text x="98" y="60" font-family="serif" font-size="18" font-style="italic" font-weight="bold" fill="#0f172a">E</text>
  <text x="458" y="245" font-family="serif" font-size="18" font-style="italic" font-weight="bold" fill="#0f172a">k</text>
  <!-- Conduction Band (shaded concave up) -->
  <path d="M 175 62 C 175 182, 345 182, 345 62 Z" fill="#cbd5e1" fill-opacity="0.7" stroke="#334155" stroke-width="2"/>
  <path d="M 175 62 C 175 182, 345 182, 345 62" fill="none" stroke="#334155" stroke-width="2.5"/>
  <!-- Valence Band (shaded concave down, overlapping) -->
  <path d="M 175 232 C 175 112, 345 112, 345 232 Z" fill="#fef08a" fill-opacity="0.72" stroke="#ca8a04" stroke-width="2"/>
  <path d="M 175 232 C 175 112, 345 112, 345 232" fill="none" stroke="#ca8a04" stroke-width="2.5"/>
  <!-- Overlap highlight label -->
  <text x="260" y="146" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#854d0e">重疊區</text>
  <text x="260" y="162" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#854d0e">(overlap)</text>
  <!-- Fermi level -->
  <line x1="120" y1="147" x2="405" y2="147" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,5"/>
  <text x="415" y="152" font-family="serif" font-size="16" font-style="italic" font-weight="bold" fill="#dc2626">E_F</text>
  <!-- Labels -->
  <text x="360" y="85" font-family="sans-serif" font-size="13" font-weight="bold" fill="#334155">Conduction band (CB)</text>
  <text x="360" y="102" font-family="sans-serif" font-size="11" fill="#475569">向上凹（concave up）</text>
  <text x="360" y="205" font-family="sans-serif" font-size="13" font-weight="bold" fill="#a16207">Valence band (VB)</text>
  <text x="360" y="222" font-family="sans-serif" font-size="11" fill="#713f12">向下凹（concave down）</text>
</svg>`,
          caption: '重繪自老師 08:05 板書：金屬中向上凹的傳導帶（CB）與向下凹的價帶（VB）在費米能階 E_F 附近重疊，電子無需跨越能隙即可自由進入 CB 導電。',
        },
        {
          type: 'note',
          label: '為什麼要從能帶看電子能量分布？',
          text: '在一塊金屬裡，不是所有電子都有相同的能量或動量；它們遵循特定規則分布在不同的能量 $E$ 與波向量 $k$ 上，形成色散關係（dispersion）與能帶結構。',
        },
      ],
      teacherTips: [
        '老師提醒非物理系同學：這裡畫的 $k$ 代表倒空間（k-space）或倒晶格向量（reciprocal lattice vector），能帶其實是一堆非常密集的離散能階，先以連續色塊理解即可。',
        '記住口訣：向上凹（concave up）是 conduction band（CB），向下凹（concave down）是 valence band（VB）。',
      ],
      quiz: [
        {
          id: 'ch6-1-q1',
          question: '用三用電表測量一塊金屬的電阻並聽到導通提示音時，所量到的物理性質主要來自哪個機制？',
          options: [
            '金屬中電子的行為（電子從價帶移至傳導帶）',
            '晶格振動所產生的聲子（phonon）傳導',
            '原子核之間的靜電斥力振盪',
            '金屬表面氧化層的熱輻射',
          ],
          answerIndex: 0,
          explanation: '老師在 02:04–02:14 明確強調，用三用電表量金屬電阻「has nothing to do with phonons, with lattice」，量到的是電子的導電行為（電子從 VB 移動到 CB）。B、C、D 皆非電表量測金屬導電的主因。',
        },
        {
          id: 'ch6-1-q2',
          question: '在老師繪製的簡化能帶圖中，金屬（metal）之所以不需要額外注入能量就能隨時導電，最關鍵的特徵是什麼？',
          options: [
            '金屬中完全沒有價帶（VB）',
            '金屬中所有電子都具有完全相同的能量與動量',
            '金屬的傳導帶（CB）與價帶（VB）彼此重疊（overlap）',
            '金屬的費米能階 $E_F$ 必須等於零',
          ],
          answerIndex: 2,
          explanation: '金屬的 VB 與 CB 彼此重疊，使部分原本在 VB 的電子同時也屬於 CB，因此不需額外提供能量就能導電。A 錯（金屬仍有 VB）；B 錯（電子有能量與 k 的色散分布）；D 錯（$E_F$ 並非等於零）。',
        },
        {
          id: 'ch6-1-q3',
          question: '在嚴格的量子力學觀點下，金屬能帶中的電子能量狀態其實是如何分布的？',
          options: [
            '嚴格連續且無限細分',
            '由許多離散（discrete）的能階構成',
            '全部擠在同一個單一能量值上',
            '只允許負能量狀態存在',
          ],
          answerIndex: 1,
          explanation: '老師在 06:10–06:24 指出，若從量子力學角度來看，能量不是連續的，而是離散（discrete）能階；只是為了先建立直覺，才暫時畫成連續的能帶。',
        },
      ],
    },
    {
      id: 'ch6-1-s2',
      title: '絕緣體能帶與能隙（Band Gap）的對比',
      timestampStart: '09:06',
      timestampEnd: '13:37',
      plainExplanation: [
        '為了凸顯金屬的特別，老師立刻在下方畫出絕緣體（insulator）的簡化能帶圖作對照。座標軸同樣是 $E$ 與 $k$，中間也有一條費米能階 $E_F$ 的虛線。',
        '但絕緣體的傳導帶（CB）和價帶（VB）**完全分開**，中間隔著一大塊「空白地帶」，稱為能隙（band gap, $\\Delta$），大小約為 $1\\text{–}10\\text{ eV}$。這裡的單位 eV（electron volt，電子伏特）是一種能量尺度，跟大家平常熟悉的焦耳（Joule）一樣都是在量能量。',
        '所謂「gap」的意思是：**這段能量區間是不被允許的**，電子不能停留在能隙裡面。因此，如果你想讓絕緣體導電，就必須從 VB 抓一顆電子，給它**大於或等於能隙 $\\Delta$** 的能量，硬把它激發（pump）跳過能隙送到上方的 CB。',
        '這正好解釋了生活經驗：平常拿絕緣體碰家裡的 110 V 插座不會觸電，因為能量遠遠不足以跨越絕緣體的能隙；但如果你跑去電廠寫著「高壓電勿近」的地方，那裡的高壓能量大到足以跨越能隙，就連平常的絕緣體（甚至人體）都會瞬間變成很好的導體！',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '絕緣體典型能隙量級',
          latex: '\\Delta \\approx 1\\text{--}10\\ \\text{eV}',
          note: '電子伏特（eV）為固態物理常用的能量尺度；電子必須獲得大於能隙 Δ 的能量，才能從 VB 躍遷至 CB 產生導電。',
        },
        {
          type: 'diagram',
          label: '金屬 vs. 絕緣體簡化能帶對照圖',
          svg: `<svg viewBox="0 0 640 290" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:640px;display:block;margin:0 auto;">
  <defs>
    <marker id="arrow-s2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <!-- Left: Metal -->
  <text x="155" y="28" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#0f172a">Metal（金屬）</text>
  <line x1="55" y1="248" x2="55" y2="50" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow-s2)"/>
  <line x1="55" y1="248" x2="265" y2="248" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow-s2)"/>
  <text x="38" y="60" font-family="serif" font-size="16" font-style="italic" font-weight="bold" fill="#0f172a">E</text>
  <text x="272" y="253" font-family="serif" font-size="16" font-style="italic" font-weight="bold" fill="#0f172a">k</text>
  <path d="M 90 66 C 90 182, 220 182, 220 66 Z" fill="#cbd5e1" fill-opacity="0.7" stroke="#334155" stroke-width="2"/>
  <path d="M 90 236 C 90 118, 220 118, 220 236 Z" fill="#fef08a" fill-opacity="0.72" stroke="#ca8a04" stroke-width="2"/>
  <line x1="55" y1="150" x2="235" y2="150" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
  <text x="241" y="155" font-family="serif" font-size="14" font-style="italic" font-weight="bold" fill="#dc2626">E_F</text>
  <text x="155" y="95" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">CB</text>
  <text x="155" y="212" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#854d0e">VB</text>
  <text x="155" y="274" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475569">CB 與 VB 重疊，隨時導電</text>

  <!-- Divider -->
  <line x1="315" y1="40" x2="315" y2="265" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="4,4"/>

  <!-- Right: Insulator -->
  <text x="475" y="28" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#0f172a">Insulator（絕緣體）</text>
  <line x1="365" y1="248" x2="365" y2="50" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow-s2)"/>
  <line x1="365" y1="248" x2="590" y2="248" stroke="#1e293b" stroke-width="2" marker-end="url(#arrow-s2)"/>
  <text x="348" y="60" font-family="serif" font-size="16" font-style="italic" font-weight="bold" fill="#0f172a">E</text>
  <text x="598" y="253" font-family="serif" font-size="16" font-style="italic" font-weight="bold" fill="#0f172a">k</text>
  <!-- Upper CB -->
  <path d="M 405 60 C 405 118, 535 118, 535 60 Z" fill="#cbd5e1" fill-opacity="0.7" stroke="#334155" stroke-width="2"/>
  <text x="545" y="88" font-family="sans-serif" font-size="13" font-weight="bold" fill="#334155">CB</text>
  <!-- Lower VB -->
  <path d="M 405 240 C 405 182, 535 182, 535 240 Z" fill="#fef08a" fill-opacity="0.72" stroke="#ca8a04" stroke-width="2"/>
  <text x="545" y="218" font-family="sans-serif" font-size="13" font-weight="bold" fill="#854d0e">VB</text>
  <!-- Fermi level inside gap -->
  <line x1="365" y1="150" x2="545" y2="150" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4,4"/>
  <text x="552" y="154" font-family="serif" font-size="14" font-style="italic" font-weight="bold" fill="#475569">E_F</text>
  <!-- Gap double arrow -->
  <line x1="490" y1="108" x2="490" y2="192" stroke="#0f172a" stroke-width="1.6" marker-start="url(#arrow-s2)" marker-end="url(#arrow-s2)"/>
  <text x="500" y="140" font-family="sans-serif" font-size="12" font-weight="bold" fill="#b45309">Δ ≈ 1–10 eV</text>
  <!-- Electron excitation arrow -->
  <line x1="450" y1="205" x2="450" y2="92" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arrow-red)"/>
  <circle cx="450" cy="205" r="4.5" fill="#dc2626"/>
  <circle cx="450" cy="92" r="4.5" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
  <text x="415" y="145" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">需注入 ≥ Δ</text>
  <text x="475" y="274" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#475569">能隙區不允許電子存在</text>
</svg>`,
          caption: '重繪自老師 10:35 與 13:50 板書：絕緣體 CB 與 VB 之間存在約 1–10 eV 的能隙 Δ，紅色箭頭表示電子必須獲得足夠能量躍遷至 CB 才會發生導電。',
        },
        {
          type: 'table',
          label: '金屬與絕緣體簡化比較表',
          headers: ['特性', '金屬（Metal）', '絕緣體（Insulator）'],
          rows: [
            ['CB 與 VB 關係', '彼此重疊（overlap）', '完全分離，存在能隙 Δ'],
            ['典型能隙 Δ', '無（重疊，可視為 0）', '約 1–10 eV（非常大）'],
            ['費米能階 E_F 位置', '位於重疊的能帶區內', '位於禁帶（能隙）之中'],
            ['導電條件', '不需額外能量即可持續導電', '需注入 ≥ Δ 的能量激發電子躍遷'],
          ],
        },
      ],
      teacherTips: [
        '記住「gap」的物理意義：是禁止電子擁有的能量區間（not allowed），而不是空間上的距離。',
        '110 V 家用插座不足以使一般絕緣體跨越能隙導電；但高壓電廠的高電壓會讓絕緣體也發生導通（擊穿）。',
      ],
      quiz: [
        {
          id: 'ch6-1-q4',
          question: '關於老師板書中絕緣體的能隙（band gap, $\\Delta$），下列敘述何者正確？',
          options: [
            '絕緣體的能隙大小通常約為 1–10 eV',
            '能隙指的是電子在空間中無法通過的真空層厚度',
            '只要有微小的電壓，電子就可以穩穩停留在能隙中間',
            '金屬的能隙通常比絕緣體更大',
          ],
          answerIndex: 0,
          explanation: '老師在 10:06 板書標註絕緣體能隙 $\\Delta \\approx 1\\text{–}10\\text{ eV}$。能隙是能量上「不被允許」的區間（非空間距離），電子不能停留在能隙中，金屬則沒有能隙（CB 與 VB 重疊）。',
        },
        {
          id: 'ch6-1-q5',
          question: '想讓一塊絕緣體導電，必須滿足什麼條件？',
          options: [
            '將溫度降到接近絕對零度',
            '注入大於或等於能隙 $\\Delta$ 的能量，使電子從 VB 躍遷到 CB',
            '只需把它插上家用 110 V 插座即可',
            '將其晶格的聲子振動全部停止',
          ],
          answerIndex: 1,
          explanation: '只有當電子獲得大於能隙 $\\Delta$ 的能量時，才能從價帶（VB）躍遷至傳導帶（CB）產生導電，這也是為何高壓電廠會標示「高壓電勿近」。',
        },
        {
          id: 'ch6-1-q6',
          question: '電子伏特（eV）在物理上是測量哪一種物理量的單位？',
          options: [
            '電壓（Voltage）',
            '電流（Current）',
            '能量（Energy）',
            '電阻（Resistance）',
          ],
          answerIndex: 2,
          explanation: '老師在 10:27–10:44 明確提醒 eV 是另一種能量尺度（energy scale），如同大家熟悉的焦耳（Joule）一樣是用來量測能量的。',
        },
      ],
    },
    {
      id: 'ch6-1-s3',
      title: '為何金屬中傳導電子幾乎能自由移動？',
      timestampStart: '13:37',
      timestampEnd: '21:56',
      plainExplanation: [
        '介紹完金屬的能帶後，老師拋出一個乍聽之下很違反直覺的事實：**金屬中的傳導電子，幾乎可以自由地移動，橫跨許多個原子間距！**',
        '用古典物理的角度想，這簡直難以置信：金屬裡面塞滿了週期性排列的原子核，還有數不清的其他電子，電子在裡面跑應該動不動就撞到原子核反彈、或者跟其他電子互撞才對，怎麼可能像在空曠空間裡一樣自由移動？',
        '老師在黑板上列出兩個核心的量子物理原因來化解這個矛盾：',
        '第一，**(a) 電子在週期性結構中表現得像「波（wave）」**。波在完美週期的晶格結構中傳播時，不會像彈珠撞牆一樣「看到」原子核的反射或阻礙，它可以順暢穿透過去！當然，如果晶格裡出現缺陷（defect）或雜質（impurity），週期性被破壞，波就會感覺到它並發生散射。',
        '第二，**(b) 電子很少被其他電子散射**。這背後最重要的物理法則，就是接下來要隆重介紹的**包立不相容原理（Pauli exclusion principle）**。因為低能量的量子態多半已被佔滿，電子彼此碰撞時往往找不到合法的空態可以散射過去，所以散射機率大幅下降。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '核心物理陳述（13:48–20:20 板書完整抄錄）',
          text: '**A conduction electron in a metal can move almost freely over many atomic distances.**\n\n原因有二：\n- **(a)** Electrons behave like a **wave** in a **periodic structure**.\n- **(b)** The electron is **scattered infrequently** by another electron. $\\Rightarrow$ **Pauli exclusion principle.**',
        },
        {
          type: 'table',
          label: '古典直覺 vs. 量子真實圖像',
          headers: ['對象', '古典彈珠圖像的疑問', '真實的量子物理機制'],
          rows: [
            ['電子 vs. 離子實／原子核', '原子核密密麻麻，電子應該一直撞到反彈', '電子表現為波，在完美週期結構中可順暢通過而不易被反射（有缺陷時才會散射）'],
            ['電子 vs. 其他電子', '這麼多電子擠在一起，應該頻繁互撞', '受包立不相容原理限制，電子很少被其他電子散射'],
          ],
        },
      ],
      teacherTips: [
        '這是「自由電子氣體模型」為何能成功描述金屬性質的物理基礎，考觀念題時非常適合用來問「列出兩個原因」。',
        '老師口頭補充：如果人為把雜質或缺陷放進原本週期性的晶格中，電子波就能「感覺」到它，散射（電阻）就會變大。',
      ],
      quiz: [
        {
          id: 'ch6-1-q7',
          question: '金屬中的傳導電子為何不會頻繁被週期性排列的原子核阻擋反彈？',
          options: [
            '因為金屬中根本沒有原子核',
            '因為電子在週期性結構中表現得像波（wave），能穿透週期晶格而不易感受反射',
            '因為電子質量比原子核大得多，會直接撞飛原子核',
            '因為原子核都帶有負電荷會吸引電子繞過',
          ],
          answerIndex: 1,
          explanation: '老師板書 (a) 明確寫出：Electrons behave like a wave in a periodic structure. 波在完美週期結構中不會被反射，只有遇到缺陷或破壞週期性的結構才會產生散射。',
        },
        {
          id: 'ch6-1-q8',
          question: '金屬中傳導電子「很少被其他電子散射」，主要是歸因於下列哪一個物理原理？',
          options: [
            '庫侖定律（Coulomb law）',
            '包立不相容原理（Pauli exclusion principle）',
            '虎克定律（Hooke law）',
            '法拉第感應定律（Faraday law）',
          ],
          answerIndex: 1,
          explanation: '老師板書 (b) 直接用黃色粉筆寫出：The electron is scattered infrequently by another electron. ⇒ Pauli exclusion principle. 這是因為包立不相容原理限制了電子能散射去的終態。',
        },
      ],
    },
    {
      id: 'ch6-1-s4',
      title: '包立不相容原理的波函數表述（對稱與反對稱）',
      timestampStart: '21:56',
      timestampEnd: '35:47',
      plainExplanation: [
        '接下來進入本集最核心的數學與量子力學段落。老師先區分自然界中的兩大家族基本粒子：**費米子（fermions）**和**玻色子（bosons）**。電子屬於費米子。',
        '針對電子，老師寫下包立不相容原理的根本敘述：**因為電子是費米子，電子的總波函數（total wave function）在交換粒子時必須是反對稱（anti-symmetric）的。** 老師再三強調：「這是一個原理（principle），你不能證明它，也不是某條推導出來的法律。」',
        '以兩顆電子為例，我們可以把總波函數拆成「空間部分」與「自旋部分」的乘積：$\\Phi_{\\text{total}} = \\Psi_{\\text{space}}(r_1, r_2) \\times \\chi_{\\text{spin}}$。為什麼自旋會出現呢？因為電子有內禀自旋（spin），老師用右手比喻，自旋有兩種方向：向上（spin up, $|\\uparrow\\rangle$）與向下（spin down, $|\\downarrow\\rangle$）。對兩顆電子而言，自旋部分 $\\chi_{\\text{spin}}$ 就是四個基底態 $|\\uparrow\\uparrow\\rangle, |\\uparrow\\downarrow\\rangle, |\\downarrow\\uparrow\\rangle, |\\downarrow\\downarrow\\rangle$ 的線性組合。',
        '空間部分也很關鍵：假設第一種空間態函數叫 $\\phi$，第二種叫 $\\xi$（老師特別教發音 "kasi"）。因為電子是**全同、不可區分粒子（identical, indistinguishable particles）**，你不能貼標籤說「這顆永遠是電子 1、那顆永遠是電子 2」，所以必須同時包含兩者交換位置的情況，再除以歸一化常數 $\\sqrt{2}$。取正號是對稱（symmetric），取負號是反對稱（anti-symmetric）。',
        '最後就像「正負得負」一樣：因為總波函數 $\\Phi_{\\text{total}}$ **必為反對稱**，空間與自旋的對稱性必須剛好相反！空間對稱就要配自旋反對稱；空間反對稱就要配自旋對稱（spin triplet state，三重態）。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '包立不相容原理根本敘述',
          text: 'Since electrons are **fermions**, the **total wave function** of the electrons must be **anti-symmetric**.（這是基本原理 principle，無法證明。）',
        },
        {
          type: 'equation',
          label: '雙電子總波函數拆解',
          latex: '\\Phi_{\\text{total}} = \\Psi_{\\text{space}}(r_1, r_2) \\times \\chi_{\\text{spin}}',
          note: '其中 χ_spin 為四個雙電子自旋態 |↑↑⟩, |↑↓⟩, |↓↑⟩, |↓↓⟩ 的線性組合（linear combination）。',
        },
        {
          type: 'equation',
          label: '雙電子空間波函數（全同粒子交換對稱化）',
          latex: '\\Psi_{\\text{space}}(r_1, r_2) = \\frac{\\phi(r_1)\\xi(r_2) \\pm \\phi(r_2)\\xi(r_1)}{\\sqrt{2}}',
          note: '取「＋」為對稱（symmetric），交換 r₁ ↔ r₂ 不變號；取「－」為反對稱（anti-symmetric），交換 r₁ ↔ r₂ 多一個負號。',
        },
        {
          type: 'derivation',
          label: '讓總波函數必為反對稱的兩種配對',
          steps: [
            {
              text: '情況 1：若空間波函數為對稱（+），則自旋波函數必須為反對稱（−）（singlet state 自旋單態）',
              latex: '\\Psi_{\\text{space}}\\text{ is sym.} \\implies \\chi_{\\text{spin}}\\text{ is anti-sym.:}\\quad \\chi_{\\text{spin}} = \\frac{|\\uparrow\\downarrow\\rangle - |\\downarrow\\uparrow\\rangle}{\\sqrt{2}}',
            },
            {
              text: '情況 2：若空間波函數為反對稱（−），則自旋波函數必須為對稱（+）（spin triplet state 自旋三重態）',
              latex: '\\Psi_{\\text{space}}\\text{ is anti-sym.} \\implies \\chi_{\\text{spin}}\\text{ is sym.:}\\quad \\chi_{\\text{spin}} = \\frac{|\\uparrow\\downarrow\\rangle + |\\downarrow\\uparrow\\rangle}{\\sqrt{2}},\\; |\\uparrow\\uparrow\\rangle,\\; \\text{or } |\\downarrow\\downarrow\\rangle',
            },
          ],
        },
        {
          type: 'table',
          label: '雙電子對稱性配對總覽',
          headers: ['Ψ_space(r₁, r₂)', 'χ_spin', '總波函數 Φ_total', '自旋態名稱與形式'],
          rows: [
            ['對稱（+）', '反對稱（−）', '反對稱（−）', 'Singlet：(|↑↓⟩ − |↓↑⟩) / √2'],
            ['反對稱（−）', '對稱（+）', '反對稱（−）', 'Triplet：(|↑↓⟩ + |↓↑⟩) / √2, |↑↑⟩, |↓↓⟩'],
          ],
        },
      ],
      teacherTips: [
        '注意老師在 34:20 板書一開始只寫了 (|↑↓⟩ + |↓↑⟩)/√2，後來在 40:15 特地回頭補寫「or |↑↑⟩, or |↓↓⟩」，複習時務必把這三個對稱自旋態全部記齊！',
        '記得關鍵邏輯：「對稱 × 反對稱 = 反對稱」，這樣就不怕配反。',
      ],
      quiz: [
        {
          id: 'ch6-1-q9',
          question: '因為電子是費米子（fermions），雙電子系統的總波函數 $\\Phi_{\\text{total}}$ 在交換兩顆電子時必須滿足什麼條件？',
          options: [
            '必須為對稱（symmetric）',
            '必須為反對稱（anti-symmetric）',
            '必須恆等於零',
            '沒有任何對稱性限制',
          ],
          answerIndex: 1,
          explanation: '包立不相容原理指出，費米子的總波函數在交換粒子時必須為反對稱（anti-symmetric）。只有玻色子（bosons）才要求總波函數為對稱。',
        },
        {
          id: 'ch6-1-q10',
          question: '為什麼我們寫雙電子空間波函數時不能只寫成 $\\phi(r_1)\\xi(r_2)$，而必須加入交換項 $\\pm \\phi(r_2)\\xi(r_1)$ 並除以 $\\sqrt{2}$？',
          options: [
            '因為兩顆電子之間存在萬有引力',
            '因為電子是全同、不可區分粒子（identical, indistinguishable particles），無法指明誰是電子 1、誰是電子 2',
            '因為電子自旋必須等於整數',
            '為了讓波函數的能量變成負值',
          ],
          answerIndex: 1,
          explanation: '老師在 30:00–30:55 解釋：全同粒子不可區分，因此不能貼標籤區分電子 1 與電子 2，必須允許交換位置後形成線性組合，並除以歸一化因子 $\\sqrt{2}$。',
        },
        {
          id: 'ch6-1-q11',
          question: '當雙電子的空間波函數 $\\Psi_{\\text{space}}(r_1, r_2)$ 為「對稱（+）」時，其自旋波函數 $\\chi_{\\text{spin}}$ 必須是哪一個？',
          options: [
            '$|\\uparrow\\uparrow\\rangle$',
            '$|\\downarrow\\downarrow\\rangle$',
            '$\\frac{|\\uparrow\\downarrow\\rangle + |\\downarrow\\uparrow\\rangle}{\\sqrt{2}}$',
            '$\\frac{|\\uparrow\\downarrow\\rangle - |\\downarrow\\uparrow\\rangle}{\\sqrt{2}}$',
          ],
          answerIndex: 3,
          explanation: '因為總波函數必須為反對稱，空間部分已經是對稱（+），自旋部分就必須是反對稱（−），即 $\\frac{|\\uparrow\\downarrow\\rangle - |\\downarrow\\uparrow\\rangle}{\\sqrt{2}}$。A、B、C 全都是對稱自旋態（triplet）。',
        },
        {
          id: 'ch6-1-q12',
          question: '下列哪一組全部屬於「對稱」的自旋三重態（spin triplet state）？',
          options: [
            '$|\\uparrow\\uparrow\\rangle,\\; |\\downarrow\\downarrow\\rangle,\\; \\frac{|\\uparrow\\downarrow\\rangle + |\\downarrow\\uparrow\\rangle}{\\sqrt{2}}$',
            '$|\\uparrow\\uparrow\\rangle,\\; |\\downarrow\\downarrow\\rangle,\\; \\frac{|\\uparrow\\downarrow\\rangle - |\\downarrow\\uparrow\\rangle}{\\sqrt{2}}$',
            '$|\\uparrow\\downarrow\\rangle,\\; |\\downarrow\\uparrow\\rangle,\\; \\frac{|\\uparrow\\downarrow\\rangle - |\\downarrow\\uparrow\\rangle}{\\sqrt{2}}$',
            '只有 $\\frac{|\\uparrow\\downarrow\\rangle + |\\downarrow\\uparrow\\rangle}{\\sqrt{2}}$ 一個狀態',
          ],
          answerIndex: 0,
          explanation: '老師在 40:15–40:46 補齊的三重態（triplet）包含三個對稱狀態：$|\\uparrow\\uparrow\\rangle$、$|\\downarrow\\downarrow\\rangle$ 以及 $\\frac{|\\uparrow\\downarrow\\rangle + |\\downarrow\\uparrow\\rangle}{\\sqrt{2}}$。交換兩顆電子自旋後，這三個態都不會變號。',
        },
      ],
    },
    {
      id: 'ch6-1-s5',
      title: '包立不相容原理的推論、費米子 vs. 玻色子與一維能階預告',
      timestampStart: '35:47',
      timestampEnd: '47:07',
      plainExplanation: [
        '理解了抽象的對稱與反對稱波函數後，老師接著推導出大家在化學和普物就聽過、但現在能用量子力學說清楚的**重要推論（consequence）**。',
        '假設我們硬要把兩顆電子塞進**完全相同的空間態**（也就是主量子數 $n$ 相同、軌域角動量量子數 $l$ 也相同，代表兩顆電子的空間單粒子函數都是同一個 $\\phi$），而且還讓它們處在**相同的自旋態**（兩者都是 $s = \\frac{1}{2}$ 的 $|\\uparrow\\rangle$，或都是 $s = -\\frac{1}{2}$ 的 $|\\downarrow\\rangle$）。',
        '這時自旋態 $|\\uparrow\\uparrow\\rangle$ 或 $|\\downarrow\\downarrow\\rangle$ 是**對稱**的！為了讓總波函數保持反對稱，空間波函數必須取**負號（反對稱）**。但因為兩個空間函數都是同一個 $\\phi$，相減之後直接變成 $\\frac{\\phi(r_1)\\phi(r_2) - \\phi(r_2)\\phi(r_1)}{\\sqrt{2}} = 0$，於是總波函數 $\\Phi_{\\text{total}} = 0$！找到電子的機率（波函數平方的積分）也是 0——代表這件事**絕對不可能發生**。',
        '換句話說，兩顆電子不能處於完全相同的量子態；空間態 $(n, l)$ 或自旋態 $(s)$ 至少要有一個不同。如果你硬塞第三顆電子進一個已經住滿「一上一下」的軌域，它只好被迫去佔據**更高的能階**。這正是金屬裡的電子會一層一層往上堆疊、形成能帶與費米能階的根本原因！相反地，玻色子（bosons）沒有這個限制，溫度降到接近絕對零度時，所有玻色子都能舒服地擠在同一個基態（ground state）。',
        '影片最後兩分鐘（45:26 起），老師寫下下一節的標題 `Energy levels in one dimension`：把一顆電子限制在一維線段中，看看它能擁有什麼離散（discrete）的能量值。話剛說完下課鈴就響了，留待下一集繼續。',
      ],
      boardContent: [
        {
          type: 'derivation',
          label: 'Consequence of the Pauli exclusion principle（反證推導）',
          steps: [
            {
              text: '假設兩顆電子處於相同的空間態 (n, l)（函數皆為 φ）且相同的自旋態（s = +1/2 或 −1/2，即 |↑↑⟩ 或 |↓↓⟩）。',
              latex: '\\text{Same spatial state } (n, l) \\;\\&\\; \\text{same spin state } \\left(s = \\tfrac{1}{2} \\text{ or } -\\tfrac{1}{2}\\right)',
            },
            {
              text: '因 |↑↑⟩、|↓↓⟩ 為對稱自旋態，空間波函數必須取反對稱（負號）：',
              latex: '\\Psi_{\\text{space}} = \\frac{\\phi(r_1)\\phi(r_2) - \\phi(r_2)\\phi(r_1)}{\\sqrt{2}} = 0',
            },
            {
              text: '因此總波函數與出現機率積分皆為零，該狀態不可能存在：',
              latex: '\\Phi_{\\text{total}} = 0 \\implies \\int |\\Phi_{\\text{total}}|^2\\, d\\mathbf{r} = 0',
            },
          ],
        },
        {
          type: 'table',
          label: '費米子（Fermions）vs. 玻色子（Bosons）低溫行為對照',
          headers: ['性質', '費米子（如電子）', '玻色子（Bosons）'],
          rows: [
            ['包立不相容原理', '遵守（不能佔據相同量子態）', '不遵守（可無限多顆同態）'],
            ['總波函數交換對稱性', '反對稱（anti-symmetric）', '對稱（symmetric）'],
            ['降溫至接近絕對零度', '由低到高逐層填滿能階，形成費米海與能帶分布', '所有粒子可一起集中在最低能量的基態（ground state）'],
          ],
        },
        {
          type: 'diagram',
          label: '低溫填滿能階示意：Fermions vs. Bosons',
          svg: `<svg viewBox="0 0 620 250" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:620px;display:block;margin:0 auto;">
  <defs>
    <marker id="arrow-s5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Left: Fermions -->
  <text x="165" y="28" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#0f172a">Fermions（電子）</text>
  <text x="165" y="47" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#475569">每層最多 2 顆（↑ 與 ↓），被迫往高能階填</text>
  <line x1="65" y1="215" x2="65" y2="62" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arrow-s5)"/>
  <text x="48" y="72" font-family="serif" font-size="15" font-style="italic" font-weight="bold" fill="#0f172a">E</text>
  <!-- Energy levels -->
  <line x1="95" y1="200" x2="235" y2="200" stroke="#334155" stroke-width="2.5"/>
  <line x1="95" y1="158" x2="235" y2="158" stroke="#334155" stroke-width="2.5"/>
  <line x1="95" y1="116" x2="235" y2="116" stroke="#334155" stroke-width="2.5"/>
  <line x1="95" y1="74" x2="235" y2="74" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5,4"/>
  <!-- Arrows representing spins -->
  <text x="142" y="193" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#2563eb">↑</text>
  <text x="188" y="193" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#dc2626">↓</text>
  <text x="142" y="151" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#2563eb">↑</text>
  <text x="188" y="151" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#dc2626">↓</text>
  <text x="142" y="109" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="bold" fill="#2563eb">↑</text>
  <text x="242" y="204" font-family="sans-serif" font-size="11" fill="#475569">n = 1</text>
  <text x="242" y="162" font-family="sans-serif" font-size="11" fill="#475569">n = 2</text>
  <text x="242" y="120" font-family="sans-serif" font-size="11" fill="#475569">n = 3</text>
  <text x="165" y="232" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#b91c1c">第 3 顆電子被迫跳到上一層</text>

  <!-- Divider -->
  <line x1="315" y1="30" x2="315" y2="232" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="4,4"/>

  <!-- Right: Bosons -->
  <text x="465" y="28" text-anchor="middle" font-family="sans-serif" font-size="15" font-weight="bold" fill="#0f172a">Bosons（玻色子）</text>
  <text x="465" y="47" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#475569">接近絕對零度時，可全部擠在基態</text>
  <line x1="365" y1="215" x2="365" y2="62" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arrow-s5)"/>
  <text x="348" y="72" font-family="serif" font-size="15" font-style="italic" font-weight="bold" fill="#0f172a">E</text>
  <line x1="395" y1="200" x2="535" y2="200" stroke="#334155" stroke-width="2.5"/>
  <line x1="395" y1="158" x2="535" y2="158" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5,4"/>
  <line x1="395" y1="116" x2="535" y2="116" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5,4"/>
  <!-- Bosons stacked in ground state -->
  <circle cx="422" cy="187" r="9" fill="#10b981" stroke="#047857" stroke-width="1.5"/>
  <circle cx="444" cy="187" r="9" fill="#10b981" stroke="#047857" stroke-width="1.5"/>
  <circle cx="466" cy="187" r="9" fill="#10b981" stroke="#047857" stroke-width="1.5"/>
  <circle cx="488" cy="187" r="9" fill="#10b981" stroke="#047857" stroke-width="1.5"/>
  <circle cx="510" cy="187" r="9" fill="#10b981" stroke="#047857" stroke-width="1.5"/>
  <text x="543" y="204" font-family="sans-serif" font-size="11" fill="#047857">Ground</text>
  <text x="543" y="216" font-family="sans-serif" font-size="11" fill="#047857">state</text>
  <text x="465" y="232" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#047857">不受包立不相容原理限制</text>
</svg>`,
          caption: '對應老師 43:27–45:00 的口頭說明：電子（費米子）因包立不相容原理被迫往高能階堆積，形成能帶分布；玻色子則可在極低溫下全數處於基態。',
        },
        {
          type: 'note',
          label: '下節預告（45:26 板書）',
          text: '**Energy levels in one dimension**\n將一顆電子限制在一維線段中，量子力學要求它只能擁有特定的離散（discrete）能量，將在 CH6-2 正式推導。',
        },
      ],
      teacherTips: [
        '只要「至少有一個量子數不同」就可以共存：例如兩顆都是 spin up，但一顆在 $n=1$、另一顆在 $n=2$，或者同樣在 $n=2$ 但一顆是 $2s$、另一顆是 $2p$，都是允許的！',
        '記住：老師板書把自旋量子數簡寫為 $s = \\frac{1}{2}$ 或 $-\\frac{1}{2}$（標準量子力學記法為自旋投影量子數 $m_s = \\pm\\frac{1}{2}$）。',
      ],
      quiz: [
        {
          id: 'ch6-1-q13',
          question: '兩顆電子若同時處於相同的空間態 $(n, l)$ 與相同的自旋態（例如皆為 spin up），其空間波函數 $\\Psi_{\\text{space}}$ 與總波函數 $\\Phi_{\\text{total}}$ 會等於多少？',
          options: [
            '$\\Psi_{\\text{space}} = 0,\\; \\Phi_{\\text{total}} = 0$',
            '$\\Psi_{\\text{space}} = 1,\\; \\Phi_{\\text{total}} = 1$',
            '$\\Psi_{\\text{space}} = \\sqrt{2},\\; \\Phi_{\\text{total}} = 0$',
            '$\\Psi_{\\text{space}} = 0,\\; \\Phi_{\\text{total}} = \\text{無窮大}$',
          ],
          answerIndex: 0,
          explanation: '相同自旋態為對稱態，迫使空間波函數必須反對稱；又因兩電子處於同一空間函數 $\\phi$，故 $\\Psi_{\\text{space}} = [\\phi(r_1)\\phi(r_2) - \\phi(r_2)\\phi(r_1)]/\\sqrt{2} = 0$，進而導致 $\\Phi_{\\text{total}} = 0$，出現機率為零。',
        },
        {
          id: 'ch6-1-q14',
          question: '依據老師在本集的舉例，下列哪一種雙電子配置是「被允許」的？',
          options: [
            '兩顆電子都在 $n=1, l=s$ 且都是 spin up',
            '兩顆電子都在 $n=2, l=s$ 且都是 spin down',
            '兩顆電子都是 spin up，但一顆在 $2s$、另一顆在 $2p$',
            '以上三種配置全都被禁止',
          ],
          answerIndex: 2,
          explanation: '老師在 42:41–43:05 明確舉例：兩顆電子可以都是 spin up，只要空間態不同（例如 $n=1$ 與 $n=2$，或同為 $n=2$ 但一個是 $2s$、一個是 $2p$），就符合包立不相容原理。A、B 兩者皆為空間態與自旋態完全相同，是被禁止的。',
        },
        {
          id: 'ch6-1-q15',
          question: '如果將大量的玻色子（bosons）冷卻到非常接近絕對零度，它們與電子（費米子）最大的行為差異為何？',
          options: [
            '玻色子會被迫佔據愈來愈高的能階',
            '玻色子可以全部停留在同一個最低能量的基態（ground state）',
            '玻色子的總波函數必須變成零',
            '玻色子會全部跳到絕緣體的能隙中間',
          ],
          answerIndex: 1,
          explanation: '老師在 43:27–44:56 說明，玻色子不遵守包立不相容原理，因此在極低溫下可以全部擠在同一個量子態（基態）；而電子（費米子）則被迫往上填滿更高能階，這也是金屬能帶結構形成的根本原因。',
        },
      ],
    },
  ],
};
