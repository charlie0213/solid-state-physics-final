export default {
  id: 'ch8-1',
  code: 'CH8-1',
  chapter: 8,
  title: '半導體能隙、雜質能帶與直接／間接光學躍遷',
  date: '2026-12-14',
  duration: '48:43',
  youtubeId: 'maJVxLuX1wY',
  youtubeUrl: 'https://www.youtube.com/watch?v=maJVxLuX1wY',
  overview:
    '本集正式進入第八章「半導體晶體（Semiconductor Crystals）」，建立半導體物理最核心的基礎觀念。首先定義能隙 $E_g$ 為導帶最低點與價帶最高點之間的能量差，並強調判斷材料性質不能只看 $E_g$，必須比較無因次比值 $E_g / (k_B T)$；透過 Ge 與 Si 的載子濃度對溫度（對數刻度）曲線，說明為何半導體能作為數位開關（0 與 1），而金屬與絕緣體無法做到。接著逐一導覽課本 Table 1 的常見半導體能隙數據（包含元素半導體與化合物半導體，並特別提醒 $\\alpha$-Sn 與半金屬 HgTe），以及室溫 $300\\text{ K}$ 熱能約為 $0.025\\text{ eV}$（$25\\text{ meV}$）的隨堂小測。隨後補充課本未細講的實務關鍵——刻意摻入雜質（impurity）在禁帶中形成「雜質能帶（impurity band）」作為電子躍遷的跳板，藉此區分本質（intrinsic）與外質調控。後半堂完整對比直接能隙（direct gap）與間接能隙（indirect gap）的 $E(k)$ 能帶結構與光學吸收光譜，釐清光子能量 $\\hbar\\omega$ 與聲子能量 $\\hbar\\Omega$ 的符號差異，並整理老師對間接躍遷起始能量 $E_g - \\hbar\\Omega$ 與課本寫法 $E_g + \\hbar\\Omega$ 的評論。',
  examHighlights: [
    {
      tag: '行政公告',
      title: '期末考日期暫定第 17 週或第 18 週週一',
      detail: '老師開場表示原訂第 17 週週一進行期末考，但視本週進度是否能講完預期內容，可能順延至第 18 週週一，本週結束後或課後會確定公告。',
      timestamp: '02:28',
      seconds: 148,
    },
    {
      tag: '核心觀念',
      title: 'E_g / (k_B T) 控制「本質（intrinsic）」導電度與載子濃度',
      detail: '描述材料不能只講能隙 E_g 多大，必須與所處溫度的熱能尺度 k_B T 比較。且板書特別用黃線標出 intrinsic（本質），代表不添加任何外來雜質時的性質。',
      timestamp: '08:35',
      seconds: 515,
    },
    {
      tag: '隨堂小測',
      title: '室溫 300 K 的熱能 k_B T 約等於 0.025 eV（1/40 eV）',
      detail: '老師當場考全班「300 K = ? eV」，標準粗估答案為 1/40 eV ≈ 0.025 eV = 25 meV（精確值約 0.02585 eV）。所有常見半導體能隙都大於此值，但 Si 與 Ge 適中，足以在室溫運作。',
      timestamp: '17:19',
      seconds: 1039,
    },
    {
      tag: '實務延伸',
      title: '雜質能帶（Impurity band）作為電子躍遷的「跳板」',
      detail: '老師強調課本此處未細講，但這是台積電等高科技產業的核心手段：在材料（如 HgTe）中摻入少量雜質 X，於禁帶中形成雜質能帶，讓價帶電子可兩段式跳躍（hop twice）進入導帶，突破 Table 1 原本能隙的限制。',
      timestamp: '20:52',
      seconds: 1252,
    },
    {
      tag: '符號易錯',
      title: '區分光子能量 ħω（小寫）與聲子能量 ħΩ（大寫）',
      detail: '兩者在英文唸法上都唸 omega，但板書明確規定：小寫 ω 代表光子頻率（ħω = photon energy），大寫 Ω 代表聲子頻率（ħΩ = phonon energy），抄筆記與作答務必分清楚。',
      timestamp: '44:47',
      seconds: 2687,
    },
    {
      tag: '課本勘誤討論',
      title: '間接躍遷起始能量：板書寫 E_g − ħΩ，課本寫 E_g + ħΩ',
      detail: '老師認為既然聲子幫忙提供動量與能量 ħΩ，光子能量只需補足差額 E_g − ħΩ 即可提早發生吸收，因此對課本寫成 E_g + ħΩ 提出質疑。助教補充：物理上「吸收聲子」對應起始點 E_g − ħΩ，「發射（產生）聲子」對應起始點 E_g + ħΩ。',
      timestamp: '48:02',
      seconds: 2882,
    },
  ],
  sections: [
    {
      id: 'ch8-1-s1',
      title: '能隙定義與關鍵參數 E_g / (k_B T)：為何半導體能做開關？',
      timestampStart: '02:28',
      timestampEnd: '14:56',
      plainExplanation: [
        '在正式開始前，老師先提醒期末考時間將視課程進度，決定落在第 17 週週一或第 18 週週一，隨後切入第八章「半導體晶體（Semiconductor Crystals）」。',
        '第一個核心定義是**能隙（band gap, $E_g$）**：它是指上方**導帶的最低點（lowest point of the conduction band）**與下方**價帶的最高點（highest point of the valence band）**之間的能量差。',
        '但老師立刻強調：光說一個材料的能隙「大」或「小」其實沒有意義，**真正決定材料電性的關鍵是無因次比值 $E_g / (k_B T)$**——也就是把能隙大小跟材料所處環境的熱能尺度 $k_B T$ 拿來比較。你可以用高電壓類比：再好的絕緣體，只要外加的電能大到足以跨越能隙，一樣會失去絕緣性；溫度帶來的熱能 $k_B T$ 也是同樣道理。',
        '從投影片上鍺（Ge）與矽（Si）的**載子濃度 vs. 溫度曲線**（特別注意縱軸是**對數刻度 log scale**，每一格差 10 倍！）可以看出這件事有多驚人：Ge 的溫度只從 $200\\text{ K}$ 升到 $305\\text{ K}$（變化約 $105\\text{ K}$），載子濃度就暴增了將近 **4 個數量級（$10^4$ 倍）**；Si 的溫度從 $275\\text{ K}$ 升到 $450\\text{ K}$（變化 $175\\text{ K}$），載子濃度更暴增了將近 **5 個數量級（$10^5$ 倍）**。',
        '這正是半導體在現代科技中如此有用的原因：**載子濃度極易調控**。老師舉了一個直覺的例子——在矽晶體上繞一圈銅線通直流電加熱，只要稍微調整溫度，就能讓它輕鬆在高載子濃度狀態（定義為數位訊號 **`1`**）與低載子濃度狀態（定義為 **`0`**）之間切換，成為電子世界的**開關（switch）**。金屬因為載子濃度永遠太高，絕緣體因為能隙太大導致載子濃度永遠太低，兩者在一般溫度範圍內都幾乎不受溫度調控，所以都沒辦法像半導體這樣當開關。',
      ],
      boardContent: [
        {
          type: 'note',
          label: '板書定義：Band Gap（能隙）',
          text: 'A band gap $E_g$ is the difference in energy between the **[lowest point of the conduction band]** and the **[highest point of the valence band]**.',
        },
        {
          type: 'equation',
          label: '決定本質電性的關鍵無因次參數',
          latex: '\\frac{E_g}{k_B T} \\quad \\text{controls the \\underline{intrinsic} conductivity and carrier concentrations.}',
          note: '老師在黑板上特別以黃色底線標註 intrinsic（本質），意指未摻雜任何外來雜質時的材料特性。',
        },
        {
          type: 'diagram',
          label: '投影片重繪：Ge 與 Si 之本質載子濃度對溫度變化趨勢（對數刻度）',
          svg: `<svg viewBox="0 0 680 265" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:680px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-81-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>

  <!-- Left Plot: Ge -->
  <text x="190" y="24" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="bold" fill="#0f172a">(a) 鍺 Ge：200–305 K（約跨 4 個數量級）</text>
  <!-- Grid lines Ge -->
  <g stroke="#e2e8f0" stroke-width="1">
    <line x1="70" y1="45" x2="310" y2="45"/>
    <line x1="70" y1="81" x2="310" y2="81"/>
    <line x1="70" y1="117" x2="310" y2="117"/>
    <line x1="70" y1="153" x2="310" y2="153"/>
    <line x1="70" y1="189" x2="310" y2="189"/>
    <line x1="118" y1="45" x2="118" y2="225"/>
    <line x1="166" y1="45" x2="166" y2="225"/>
    <line x1="214" y1="45" x2="214" y2="225"/>
    <line x1="262" y1="45" x2="262" y2="225"/>
  </g>
  <!-- Axes Ge -->
  <line x1="70" y1="225" x2="318" y2="225" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-1)"/>
  <line x1="70" y1="225" x2="70" y2="38" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-1)"/>
  <!-- Y labels Ge (log) -->
  <g font-family="serif" font-size="10.5" fill="#334155" text-anchor="end">
    <text x="64" y="49">10¹⁴</text>
    <text x="64" y="85">10¹³</text>
    <text x="64" y="121">10¹²</text>
    <text x="64" y="157">10¹¹</text>
    <text x="64" y="193">10¹⁰</text>
    <text x="64" y="229">10⁹</text>
  </g>
  <!-- X labels Ge -->
  <g font-family="serif" font-size="10.5" fill="#334155" text-anchor="middle">
    <text x="70" y="241">200</text>
    <text x="118" y="241">220</text>
    <text x="166" y="241">245</text>
    <text x="214" y="241">265</text>
    <text x="262" y="241">285</text>
    <text x="308" y="241">305</text>
    <text x="190" y="257" font-family="sans-serif" font-size="11">Temperature (K)</text>
  </g>
  <!-- Ge Curve (approx from slide: 200K->7e9, 245K->5e11, 305K->3.5e13) -->
  <path d="M 70 195 Q 150 135 235 90 T 308 61" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <text x="180" y="114" font-family="serif" font-size="13" font-weight="bold" fill="#2563eb">Ge</text>
  <!-- Vertical Y title -->
  <text x="18" y="135" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#334155" transform="rotate(-90 18 135)">載子濃度 (cm⁻³，對數刻度)</text>

  <!-- Right Plot: Si -->
  <text x="520" y="24" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="bold" fill="#0f172a">(b) 矽 Si：275–450 K（約跨 5 個數量級）</text>
  <!-- Grid lines Si -->
  <g stroke="#e2e8f0" stroke-width="1">
    <line x1="400" y1="45" x2="640" y2="45"/>
    <line x1="400" y1="81" x2="640" y2="81"/>
    <line x1="400" y1="117" x2="640" y2="117"/>
    <line x1="400" y1="153" x2="640" y2="153"/>
    <line x1="400" y1="189" x2="640" y2="189"/>
    <line x1="448" y1="45" x2="448" y2="225"/>
    <line x1="496" y1="45" x2="496" y2="225"/>
    <line x1="544" y1="45" x2="544" y2="225"/>
    <line x1="592" y1="45" x2="592" y2="225"/>
  </g>
  <!-- Axes Si -->
  <line x1="400" y1="225" x2="648" y2="225" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-1)"/>
  <line x1="400" y1="225" x2="400" y2="38" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-1)"/>
  <!-- Y labels Si (log) -->
  <g font-family="serif" font-size="10.5" fill="#334155" text-anchor="end">
    <text x="394" y="49">10¹⁴</text>
    <text x="394" y="85">10¹³</text>
    <text x="394" y="121">10¹²</text>
    <text x="394" y="157">10¹¹</text>
    <text x="394" y="193">10¹⁰</text>
    <text x="394" y="229">10⁹</text>
  </g>
  <!-- X labels Si -->
  <g font-family="serif" font-size="10.5" fill="#334155" text-anchor="middle">
    <text x="400" y="241">275</text>
    <text x="448" y="241">310</text>
    <text x="496" y="241">345</text>
    <text x="544" y="241">380</text>
    <text x="592" y="241">415</text>
    <text x="638" y="241">450</text>
    <text x="520" y="257" font-family="sans-serif" font-size="11">Temperature (K)</text>
  </g>
  <!-- Si Curve (approx from slide: 275K->1.5e9, 350K->4e11, 450K->9e13) -->
  <path d="M 400 218 Q 475 150 560 92 T 638 47" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <text x="505" y="114" font-family="serif" font-size="13" font-weight="bold" fill="#dc2626">Si</text>
</svg>`,
          caption: '依據投影片（Kittel 課本 Fig. 2）重繪：縱軸為對數刻度（log scale），溫度微幅改變即可讓載子濃度劇烈變動 4–5 個數量級。',
        },
        {
          type: 'table',
          label: '金屬、半導體與絕緣體在「可調控開關」應用上的比較',
          headers: ['材料類型', '能隙大小 $E_g$（相較於 $k_B T$）', '加熱時的載子濃度變化', '能否當作開關（0 / 1）'],
          rows: [
            ['金屬 (Metal)', '無能隙（重疊）', '載子濃度永遠很高，幾乎不變', '不能'],
            ['半導體 (Semiconductor)', '適中（約 $0.5\\text{–}1.5\\text{ eV}$）', '暴增數個數量級（$10^4\\text{–}10^5$ 倍）', '**可以**（易區分 0 與 1）'],
            ['絕緣體 (Insulator)', '極大（$E_g \\gg k_B T$）', '載子濃度永遠很低，幾乎不變', '不能'],
          ],
        },
      ],
      teacherTips: [
        '看圖表一定要先確認座標軸刻度：這裡縱軸是 **log scale**（對數刻度），不是線性刻度，所以看似平緩的斜直線，其實代表指數級的巨大變化。',
        '老師提到 switch 是中文的「開關」，不是任天堂 Switch；重點在於需要「高低態差異夠大」，才能清楚定義數位訊號 0 與 1。',
      ],
      quiz: [
        {
          id: 'ch8-1-q1',
          question: '關於半導體能隙（band gap, $E_g$）的嚴格定義，下列何者正確？',
          options: [
            '導帶的最低點與價帶的最高點之間的能量差',
            '導帶的最高點與價帶的最低點之間的能量差',
            '費米能階到真空能階之間的能量差',
            '價帶的最高點與費米能階之間的能量差',
          ],
          answerIndex: 0,
          explanation: '板書明確定義 $E_g$ 是「lowest point of the conduction band」與「highest point of the valence band」之間的能量差。選項 (B) 則是整個兩個能帶的總跨度；(C) 是功函數概念。',
        },
        {
          id: 'ch8-1-q2',
          question: '為何在評估一種固體材料的本質導電度與載子濃度時，不能只看能隙 $E_g$，而必須看 $E_g / (k_B T)$？',
          options: [
            '因為必須將能隙大小與材料所在溫度的熱能尺度 $k_B T$ 比較，才能判斷電子是否容易被熱激發',
            '因為 $E_g$ 會隨外加磁場線性改變，必須除以 $k_B T$ 才能消去磁場',
            '因為 $k_B T$ 代表晶格常數的倒數，用來修正波向量單位',
            '因為只有高於室溫時能隙才存在，低溫下能隙自動歸零',
          ],
          answerIndex: 0,
          explanation: '溫度提供熱能尺度 $k_B T$，決定電子跨過能隙 $E_g$ 的機率。同一種材料在極低溫下可能是絕緣體，升溫後熱能足夠時載子濃度就會劇增。',
        },
        {
          id: 'ch8-1-q3',
          question: '根據課本 Ge 與 Si 的載子濃度對溫度曲線（縱軸為對數刻度），下列敘述何者正確？',
          options: [
            'Si 在 275 K 到 450 K 之間，載子濃度變化將近 5 個數量級，因此適合用來做可調控的電子開關',
            '金屬在同樣溫度範圍內加熱，載子濃度變化比 Si 更劇烈',
            '絕緣體因為能隙極大，加熱時載子濃度反而比半導體更容易跨越 5 個數量級',
            '曲線的縱軸為線性刻度，因此每升高一格代表載子濃度增加固定數值',
          ],
          answerIndex: 0,
          explanation: 'Ge（200–305 K）變化將近 4 個數量級，Si（275–450 K）變化將近 5 個數量級。金屬載子濃度永遠很高、絕緣體永遠很低，兩者都不適合用來當開關；且縱軸是對數刻度（每格差 10 倍）。',
        },
      ],
    },
    {
      id: 'ch8-1-s2',
      title: '常見半導體能隙總表（Table 1）與室溫熱能 300 K 小測',
      timestampStart: '14:56',
      timestampEnd: '19:46',
      plainExplanation: [
        '接著老師展示課本 **Table 1（Energy gap between the valence and conduction bands）**，列出常見半導體在 $0\\text{ K}$ 與 $300\\text{ K}$ 的能隙值（單位：eV），並標記該材料屬於間接能隙（`i = indirect gap`）或直接能隙（`d = direct gap`）。',
        '老師特別點出幾個值得留意的材料：表內能隙最大的是**鑽石（Diamond, $5.4\\text{ eV}$ at $0\\text{ K}$）**（老師笑稱實驗室做研究也有用鑽石）；常見的**元素半導體**除了鑽石（C）、矽（Si）、鍺（Ge）與碲（Te）之外，還有 **$\\alpha$-Sn（灰錫）**——老師特別解釋，一般生活中的錫（Sn）是導體，但元素會隨溫度或生長條件改變晶體結構，固定在 $\\alpha$ 結構時它就是能隙為 $0.00\\text{ eV}$ 的半導體。其餘多數則是化合物半導體（如 III–V 族的 GaAs、InSb、InP，以及 II–VI 族的 CdS、ZnO 等）。表尾註腳也提醒：**HgTe（$E_g = -0.30\\text{ eV}$）其實是半金屬（semimetal），其能帶彼此重疊**。',
        '講到這裡，老師突然出了一題隨堂小測：**室溫 $300\\text{ K}$ 的熱能 $k_B T$ 大約等於多少 eV？** 學生喊了 $\\frac{1}{20}$、$\\frac{1}{40}$，老師確認正確答案是 **$\\frac{1}{40}\\text{ eV} \\approx 0.025\\text{ eV} = 25\\text{ meV}$**！這個數字非常值得記死：只要把常見半導體的能隙（例如 Si $1.11\\text{ eV}$、Ge $0.66\\text{ eV}$）拿來跟 $0.025\\text{ eV}$ 比較，就知道它們的能隙其實都遠大於室溫熱能；不過 Si 與 Ge 算是適中，已經非常適合製作室溫元件。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '室溫隨堂小測：300 K 的熱能尺度',
          latex: 'k_B T \\Big|_{T = 300\\,\\text{K}} \\approx \\frac{1}{40}\\,\\text{eV} = 0.025\\,\\text{eV} = 25\\,\\text{meV}',
          note: '精確值約為 0.02585 eV，做物理數量級估算時一律記 1/40 eV ≈ 0.025 eV。',
        },
        {
          type: 'table',
          label: '投影片重排：Table 1 常見晶體的能隙值（i = indirect gap；d = direct gap；單位：eV）',
          headers: ['晶體 (Crystal)', '類型', '$E_g$ (0 K)', '$E_g$ (300 K)', '晶體 (Crystal)', '類型', '$E_g$ (0 K)', '$E_g$ (300 K)'],
          rows: [
            ['Diamond', '`i`', '5.4', '—', 'HgTe$^*$', '`d`', '−0.30', '—'],
            ['Si', '`i`', '1.17', '1.11', 'PbS', '`d`', '0.286', '0.34–0.37'],
            ['Ge', '`i`', '0.744', '0.66', 'PbSe', '`i`', '0.165', '0.27'],
            ['$\\alpha$-Sn', '`d`', '0.00', '0.00', 'PbTe', '`i`', '0.190', '0.29'],
            ['InSb', '`d`', '0.23', '0.17', 'CdS', '`d`', '2.582', '2.42'],
            ['InAs', '`d`', '0.43', '0.36', 'CdSe', '`d`', '1.840', '1.74'],
            ['InP', '`d`', '1.42', '1.27', 'CdTe', '`d`', '1.607', '1.44'],
            ['GaP', '`i`', '2.32', '2.25', 'ZnO', '—', '3.436', '3.2'],
            ['GaAs', '`d`', '1.52', '1.43', 'ZnS', '—', '3.91', '3.6'],
            ['GaSb', '`d`', '0.81', '0.68', 'SnTe', '`d`', '0.3', '0.18'],
            ['AlSb', '`i`', '1.65', '1.6', 'AgCl', '—', '—', '3.2'],
            ['SiC (hex)', '`i`', '3.0', '—', 'AgI', '—', '—', '2.8'],
            ['Te', '`d`', '0.33', '—', 'Cu$_2$O', '`d`', '2.172', '—'],
            ['ZnSb', '—', '0.56', '0.56', 'TiO$_2$', '—', '3.03', '—'],
          ],
        },
        {
          type: 'note',
          label: 'Table 1 註腳與觀察',
          text: '• $^*$ **HgTe is a semimetal; the bands overlap.**（能帶重疊，故 $E_g$ 記為負值 $-0.30\\text{ eV}$。）\n• 仔細看 PbS、PbSe、PbTe 的溫度趨勢：這三種鉛鹽化合物從 0 K 升溫到 300 K 時能隙反而**變大**，與 Si、Ge、GaAs 等常見半導體升溫能隙縮小的趨勢相反。',
        },
      ],
      teacherTips: [
        '考試雖然不會叫你背完整張 Table 1，但**常見三巨頭的基本印象**一定要有：Si（約 1.1 eV，間接）、Ge（約 0.66 eV，間接）、GaAs（約 1.43 eV，直接），以及室溫 $k_B T \\approx 0.025\\text{ eV}$。',
        '注意同素異形體的差別：一般常見的錫是金屬導體，唯有 **$\\alpha$-Sn**（鑽石結構）才是零能隙半導體。',
      ],
      quiz: [
        {
          id: 'ch8-1-q4',
          question: '室溫 $T = 300\\text{ K}$ 時，熱能尺度 $k_B T$ 大約等於多少 eV？',
          options: [
            '$0.025\\text{ eV}$（約 $\\frac{1}{40}\\text{ eV}$）',
            '$0.05\\text{ eV}$（約 $\\frac{1}{20}\\text{ eV}$）',
            '$0.25\\text{ eV}$（約 $\\frac{1}{4}\\text{ eV}$）',
            '$1.1\\text{ eV}$',
          ],
          answerIndex: 0,
          explanation: '課堂隨堂小測強調：$k_B T$ 在 $300\\text{ K}$ 時約為 $\\frac{1}{40}\\text{ eV} = 0.025\\text{ eV} = 25\\text{ meV}$。選項 (B) 是學生最初猜錯的數字；(D) 則是室溫矽的能隙。',
        },
        {
          id: 'ch8-1-q5',
          question: '依據 Table 1 的資料，下列哪一組材料的敘述完全正確？',
          options: [
            'Si 與 Ge 屬於間接能隙半導體，而 GaAs 與 InSb 屬於直接能隙半導體',
            'Si 與 GaAs 皆屬於直接能隙半導體',
            '一般常見的金屬錫（Sn）與 $\\alpha$-Sn 都是寬能隙半導體',
            'Diamond 是表內能隙最小的材料（$0\\text{ K}$ 時為 $0.00\\text{ eV}$）',
          ],
          answerIndex: 0,
          explanation: '查閱 Table 1 可知：Si (`i`, 1.11 eV at 300 K) 與 Ge (`i`, 0.66 eV) 是間接能隙；GaAs (`d`, 1.43 eV) 與 InSb (`d`, 0.17 eV) 是直接能隙。Diamond 能隙最大（5.4 eV），一般錫是導體而 $\\alpha$-Sn 才是零能隙半導體。',
        },
        {
          id: 'ch8-1-q6',
          question: 'Table 1 中 HgTe 在 $0\\text{ K}$ 的能隙標記為 $-0.30\\text{ eV}$，這代表什麼物理意義？',
          options: [
            '它是半金屬（semimetal），導帶與價帶彼此重疊',
            '它是不會導電的絕緣體，測量時符號寫反',
            '它是超導體，能隙小於零代表電阻為負',
            '它只會在高溫下才會形成能帶結構',
          ],
          answerIndex: 0,
          explanation: 'Table 1 底部註腳明確說明：HgTe is a semimetal; the bands overlap. 導帶最低點低於價帶最高點，所以形式上的能隙為負值。',
        },
      ],
    },
    {
      id: 'ch8-1-s3',
      title: '本質（Intrinsic）vs. 雜質能帶（Impurity Band）調控技巧',
      timestampStart: '19:46',
      timestampEnd: '23:42',
      plainExplanation: [
        '回到黑板上的那句話：`$E_g / (k_B T)$ controls the intrinsic conductivity and carrier concentrations.` 老師特別停下來解釋為什麼要強調 **`intrinsic`（本質）**這個字——因為它指的是「**什麼外來物都不加**」的純材料性質。',
        '如果我們只能被動接受純材料的能隙，人類的生活就被 Table 1 那張表死死限制住了。所以像台積電（TSMC）這樣的高科技半導體廠，實際上玩的關鍵技巧是：**刻意摻入少量雜質（impurity）來調控系統**（這就是摻雜 doping）。',
        '老師用 `HgTe + X` 當例子（示意性說法，並幽默表示實際配方是商業機密）：原本的純晶體只有下方的價帶與上方的導帶，電子想躍遷上去必須一次跳過整個 $E_g$。但如果我們摻入少量雜質 `X`，這些雜質原子會在原本的禁帶裡面（費米能階 $E_F$ 附近）額外創造出一條**雜質能帶（impurity band / impurity state）**。',
        '這條雜質能帶就像一座**橋樑／跳板（bridge to hop）**：原本電子必須一躍跨越整個 $E_g$ 才能導電，現在它可以**跳兩次（hop twice）**——先跳到雜質能帶，再從雜質能帶跳到導帶！所需的單次激發門檻大幅降低，材料的導電度與光電性質也就因此變得可以人工客製化。',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: '板書重繪：摻入雜質 X 在禁帶中形成 Impurity Band（躍遷跳板）',
          svg: `<svg viewBox="0 0 600 245" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:600px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-81-imp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="arr-81-hop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>

  <!-- Title -->
  <text x="300" y="24" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="bold" fill="#0f172a">本質材料（無雜質） vs. 摻入雜質 X（形成雜質能帶）</text>

  <!-- Axes -->
  <line x1="75" y1="205" x2="295" y2="205" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-imp)"/>
  <line x1="185" y1="220" x2="185" y2="42" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-imp)"/>
  <text x="302" y="209" font-family="serif" font-size="15" font-style="italic" fill="#0f172a">k</text>
  <text x="176" y="46" text-anchor="end" font-family="serif" font-size="15" font-style="italic" fill="#0f172a">E</text>

  <!-- Conduction Band -->
  <path d="M 105 58 Q 185 112 265 58" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <text x="270" y="64" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#2563eb">導帶 CB</text>

  <!-- Valence Band -->
  <path d="M 105 198 Q 185 144 265 198" fill="none" stroke="#0f766e" stroke-width="2.5"/>
  <text x="270" y="196" font-family="sans-serif" font-size="11.5" font-weight="bold" fill="#0f766e">價帶 VB</text>

  <!-- Impurity Band (X) -->
  <line x1="118" y1="128" x2="252" y2="128" stroke="#dc2626" stroke-width="3"/>
  <ellipse cx="185" cy="128" rx="28" ry="12" fill="rgba(220,38,38,0.08)" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="108" y="132" text-anchor="end" font-family="serif" font-size="13" font-weight="bold" fill="#dc2626">X</text>
  <text x="260" y="132" font-family="serif" font-size="12.5" font-style="italic" fill="#dc2626">E_F</text>

  <!-- Eg bracket -->
  <line x1="145" y1="88" x2="145" y2="168" stroke="#475569" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="139" y="132" text-anchor="end" font-family="serif" font-size="12" fill="#334155">E_g</text>

  <!-- Two-step hop arrows -->
  <path d="M 185 168 L 185 136" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-81-hop)"/>
  <path d="M 185 120 L 185 90" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-81-hop)"/>

  <!-- Right side explanation box -->
  <rect x="350" y="62" width="225" height="140" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
  <text x="366" y="88" font-family="sans-serif" font-size="12.5" font-weight="bold" fill="#0f172a">雜質能帶（Impurity Band）</text>
  <text x="366" y="112" font-family="sans-serif" font-size="11.5" fill="#334155">• 無雜質 X：電子必須一次獲得</text>
  <text x="378" y="130" font-family="serif" font-size="12" fill="#334155">ΔE ≥ E_g 才能跨進導帶</text>
  <text x="366" y="156" font-family="sans-serif" font-size="11.5" fill="#dc2626" font-weight="bold">• 加入雜質 X：形成中間跳板</text>
  <text x="378" y="174" font-family="sans-serif" font-size="11.5" fill="#334155">電子可兩段式跳躍（hop twice），</text>
  <text x="378" y="191" font-family="sans-serif" font-size="11.5" fill="#334155">有效調控導電度與元件特性。</text>
</svg>`,
          caption: '板書示意圖：在禁帶內引入雜質能帶 X（紅色水平線）後，電子可分段躍遷，不再受限於純材料的原始能隙。',
        },
        {
          type: 'interactive',
          widget: 'semiconductor-doping',
        },
      ],
      teacherTips: [
        '「本質（intrinsic）」一詞在考題中看到時，代表**未摻雜（pure, without adding anything）**；一旦刻意加入雜質，導電度就不再單純由原本的 $E_g / (k_B T)$ 決定。',
        '老師提醒：雜質能帶（impurity state / band）這一段在課本此處並未特別展開，是幫助大家連結產業應用的補充概念。',
      ],
      quiz: [
        {
          id: 'ch8-1-q7',
          question: '在半導體物理中，「intrinsic semiconductor（本質半導體）」代表什麼意思？',
          options: [
            '未刻意添加任何外來雜質的純半導體材料',
            '已經摻入高濃度施體或受體雜質的半導體',
            '只存在於絕對零度下的超導材料',
            '只能用光激發而無法用熱激發的絕緣體',
          ],
          answerIndex: 0,
          explanation: '老師特別強調 key word 是 intrinsic，意指材料在沒有添加任何外來雜質（without adding anything）時本身具備的性質。',
        },
        {
          id: 'ch8-1-q8',
          question: '半導體工業常刻意在純晶體中加入少量雜質 `X` 形成雜質能帶（impurity band），其主要物理作用為何？',
          options: [
            '在原本的禁帶中提供中間能態當「跳板」，讓電子能分段躍遷並調控導電度',
            '讓原本的導帶與價帶距離拉得無限遠，變成絕對絕緣體',
            '消滅電子自旋，使每個能帶的軌域數減半',
            '讓晶體永遠維持在 $T = 0\\text{ K}$ 狀態',
          ],
          answerIndex: 0,
          explanation: '雜質能帶位於價帶與導帶之間的禁帶中，可讓價帶電子先跳到雜質能帶、再跳入導帶（hop twice），大幅降低單次躍遷所需能量並調控材料性質。',
        },
      ],
    },
    {
      id: 'ch8-1-s4',
      title: '直接能隙（Direct Gap）vs. 間接能隙（Indirect Gap）',
      timestampStart: '23:42',
      timestampEnd: '30:11',
      plainExplanation: [
        '接下來我們把鏡頭拉近到動量空間（$k$ 空間）的 $E(k)$ 能帶圖，討論半導體最核心的分類：**直接能隙（direct band gap）**與**間接能隙（indirect band gap）**。',
        '先介紹兩個專有名詞：導帶的最低點叫做**導帶邊緣（conduction band edge）**；價帶的最高點叫做**價帶邊緣（valence band edge）**。',
        '判斷直接或間接能隙的標準只有一個：**這兩個邊緣是否落在同一個波向量 $k$ 上**。',
        '• **直接能隙（Direct gap）**：導帶最低點與價帶最高點**在同一個 $k$ 點**（通常畫在 $k = 0$）。兩者正對著彼此，垂直的能量差就是 $E_g$。',
        '• **間接能隙（Indirect gap）**：導帶最低點與價帶最高點**不在同一個 $k$ 點**！例如板書畫的：價帶最高點在 $k = 0$，但導帶的最低點卻偏移到左右兩側的谷底（$k \\neq 0$）。我們依然把「導帶最低點減去價帶最高點」定義為 $E_g$，但它是一條**斜的跨距**，不是同一 $k$ 值下的垂直能量差。',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: '板書重繪：Direct Band Gap vs. Indirect Band Gap 的 E(k) 能帶對照',
          svg: `<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:680px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-81-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="arr-81-eg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ca8a04"/>
    </marker>
  </defs>

  <!-- Left: Direct Gap -->
  <text x="175" y="24" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="bold" fill="#0f172a">直接能隙（Direct Gap）</text>
  <line x1="55" y1="205" x2="295" y2="205" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-b)"/>
  <line x1="175" y1="220" x2="175" y2="42" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-b)"/>
  <text x="302" y="209" font-family="serif" font-size="15" font-style="italic" fill="#0f172a">k</text>
  <text x="166" y="45" text-anchor="end" font-family="serif" font-size="15" font-style="italic" fill="#0f172a">E</text>

  <!-- CB & VB Direct -->
  <path d="M 95 56 Q 175 135 255 56" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <path d="M 95 202 Q 175 135 255 202" fill="none" stroke="#0f766e" stroke-width="2.6"/>
  <!-- Shift slightly for clear gap -->
  <rect x="60" y="92" width="230" height="80" fill="#ffffff" opacity="0.95"/>
  <path d="M 95 58 Q 175 148 255 58" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <path d="M 95 202 Q 175 128 255 202" fill="none" stroke="#0f766e" stroke-width="2.6"/>
  <!-- Dots -->
  <circle cx="175" cy="103" r="4.5" fill="#2563eb"/>
  <circle cx="175" cy="165" r="4.5" fill="#0f766e"/>
  <!-- Vertical Eg arrow -->
  <line x1="175" y1="158" x2="175" y2="110" stroke="#ca8a04" stroke-width="2.2" marker-start="url(#arr-81-eg)" marker-end="url(#arr-81-eg)"/>
  <text x="184" y="139" font-family="serif" font-size="13.5" font-weight="bold" fill="#a16207">E_g</text>
  <!-- Edge labels -->
  <text x="230" y="102" font-family="sans-serif" font-size="10.5" fill="#2563eb" font-weight="bold">Conduction band edge</text>
  <text x="115" y="169" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#0f766e" font-weight="bold">Valence</text>
  <text x="115" y="182" text-anchor="end" font-family="sans-serif" font-size="10.5" fill="#0f766e" font-weight="bold">band edge</text>
  <text x="175" y="236" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#334155">兩邊緣位於相同 k（如 GaAs, InSb）</text>

  <!-- Right: Indirect Gap -->
  <text x="515" y="24" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="bold" fill="#0f172a">間接能隙（Indirect Gap）</text>
  <line x1="395" y1="205" x2="635" y2="205" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-b)"/>
  <line x1="515" y1="220" x2="515" y2="42" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-b)"/>
  <text x="642" y="209" font-family="serif" font-size="15" font-style="italic" fill="#0f172a">k</text>
  <text x="506" y="45" text-anchor="end" font-family="serif" font-size="15" font-style="italic" fill="#0f172a">E</text>

  <!-- CB Indirect (double valley) -->
  <path d="M 412 68 Q 452 152 485 95 Q 515 58 545 95 Q 578 152 618 68" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <!-- VB Indirect (peak at k=0) -->
  <path d="M 425 202 Q 515 128 605 202" fill="none" stroke="#0f766e" stroke-width="2.6"/>

  <!-- Reference horizontal dotted lines -->
  <line x1="452" y1="115" x2="605" y2="115" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
  <line x1="515" y1="165" x2="605" y2="165" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>

  <!-- Dots -->
  <circle cx="454" cy="115" r="4.5" fill="#2563eb"/>
  <circle cx="576" cy="115" r="4.5" fill="#2563eb"/>
  <circle cx="515" cy="165" r="4.5" fill="#0f766e"/>

  <!-- Eg vertical difference arrow -->
  <line x1="600" y1="158" x2="600" y2="122" stroke="#ca8a04" stroke-width="2.2" marker-start="url(#arr-81-eg)" marker-end="url(#arr-81-eg)"/>
  <text x="608" y="144" font-family="serif" font-size="13.5" font-weight="bold" fill="#a16207">E_g</text>

  <!-- Δk note -->
  <text x="515" y="236" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#334155">兩邊緣位於不同 k（如 Si, Ge）</text>
</svg>`,
          caption: '直接能隙的導帶底與價帶頂對齊在同一個 k 點；間接能隙則彼此錯開，躍遷時必須改變波向量 k（動量）。',
        },
        {
          type: 'table',
          label: '直接能隙 vs. 間接能隙重點比較',
          headers: ['比較項目', '直接能隙 (Direct Gap)', '間接能隙 (Indirect Gap)'],
          rows: [
            ['導帶底與價帶頂的 $k$ 值', '**相同**（$\\Delta k = 0$）', '**不同**（$\\Delta k \\neq 0$）'],
            ['$E_g$ 在能帶圖上的位置', '垂直能量差（同一 $k$ 點）', '兩極值點的高度差（不同 $k$ 點）'],
            ['典型材料（Table 1）', 'GaAs、InP、InSb、InAs、CdSe', 'Si、Ge、GaP、AlSb、Diamond'],
          ],
        },
      ],
      teacherTips: [
        '畫能帶圖時，記得標清楚 `conduction band edge`（導帶最低點）和 `valence band edge`（價帶最高點），這樣才能一眼區分 $E_g$。',
      ],
      quiz: [
        {
          id: 'ch8-1-q9',
          question: '直接能隙（direct gap）與間接能隙（indirect gap）最根本的判別標準是什麼？',
          options: [
            '導帶最低點與價帶最高點是否位於相同的波向量 $k$ 點',
            '能隙 $E_g$ 是否大於室溫熱能 $0.025\\text{ eV}$',
            '材料是否為元素半導體或化合物半導體',
            '材料在 $300\\text{ K}$ 下是否會發熱',
          ],
          answerIndex: 0,
          explanation: '兩者的定義完全看 $E(k)$ 圖上 conduction band edge 與 valence band edge 是否落在相同的 $k$ 值：相同為 direct gap，不同則為 indirect gap。',
        },
        {
          id: 'ch8-1-q10',
          question: '對於間接能隙半導體（例如價帶最高點在 $k=0$，導帶最低點在 $k = k_0 \\neq 0$），電子從價帶頂躍遷到導帶底時，除了獲得能量外還必須發生什麼事？',
          options: [
            '波向量 $k$（即動量）必須改變',
            '電子電荷必須從負變為正',
            '溫度必須降到 $0\\text{ K}$',
            '材料必須轉變成金屬晶格結構',
          ],
          answerIndex: 0,
          explanation: '在晶體中不同的 $k$ 點代表不同的晶體動量（crystal momentum），因此間接躍遷除了能量守恆外，還需要改變動量（後續會看到需由聲子協助）。',
        },
      ],
    },
    {
      id: 'ch8-1-s5',
      title: '光學吸收光譜與聲子輔助躍遷（ħω vs. ħΩ）',
      timestampStart: '30:11',
      timestampEnd: '48:36',
      plainExplanation: [
        '區分直接與間接能隙最直接的實驗手段，就是**打光測光學吸收光譜（absorption vs. photon energy $\\hbar\\omega$）**。你可以把橫軸光子能量 $\\hbar\\omega$ 想成光的頻率軸。',
        '**情形一：直接能隙（Direct gap）**——結果很直觀。當光子能量 $\\hbar\\omega < \\hbar\\omega_g = E_g$ 時，光子能量不夠電子跳上導帶，所以**完全沒有吸收**，這段區域稱為**透明區（transparent）**。一旦 $\\hbar\\omega \\ge \\hbar\\omega_g = E_g$，吸收會立刻陡峭上升，這個起始點叫做 `onset of direct photon transition`。每當一顆電子（`e`）吸光跳到導帶，原本價帶留下的空位就是**電洞（hole, `h`）**，因此這個過程的產物是：**產生一個電子與一個電洞（an electron and a hole form）**。',
        '**情形二：間接能隙（Indirect gap）**——吸收光譜出現一個明顯差異：**在低於 $E_g$ 的地方，就已經提早開始有微弱吸收了！** 這個較早出現的起始點叫做 `onset of indirect photon transition`，等到光子能量真正達到 $E_g$ 時，才進入較陡峭的 `onset of direct photon transition`。',
        '為什麼光子能量不到 $E_g$ 也能激發電子、而且還能跨到不同 $k$ 點？答案是**聲子（phonon）**！把晶格振動量子化成一顆「球（聲子）」後，三顆粒子（電子、光子、聲子）碰撞就很好理解：光子幾乎不帶動量，但聲子能提供改變 $k$ 點所需的動量，同時也參與能量交換。',
        '這裡老師特別提醒**符號陷阱**：在英文裡小寫 $\\omega$ 跟大寫 $\\Omega$ 都唸 omega，但板書明確規定：**$\\hbar\\omega$（小寫）是光子能量（photon energy），$\\hbar\\Omega$（大寫 `\\Omega`）是聲子能量（phonon energy）**，絕對不能混用！',
        '最後是一個關鍵的討論：既然需要聲子幫忙，板書上寫的間接吸收起始能量是 **$E_g - \\hbar\\Omega$**，理由是「聲子已經幫忙提供了一份能量 $\\hbar\\Omega$，所以光子只需要補足剩下的 $E_g - \\hbar\\Omega$ 就夠了」。老師當場吐槽說課本寫的是 $E_g + \\hbar\\Omega$，「我覺得課本寫錯了，但我不懂理論學家的想法」。**助教專業補充**：其實這兩個式子對應到兩個不同的物理通道——「**吸收一顆聲子**」時光子只需提供 $E_g - \\hbar\\Omega$（所以會比 $E_g$ 提早開始吸收，符合這張圖）；而「**發射（產生）一顆聲子**」（板書寫的 `a phonon form`）時，光子必須額外多付一份能量去產生聲子，門檻就是 $E_g + \\hbar\\Omega$！兩者在真實半導體中都存在，考試時請看清楚題目問的是吸收聲子還是發射聲子。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '符號區分（老師特別強調！）',
          latex: '\\hbar\\omega = \\text{photon energy (光子能量，小寫 }\\omega\\text{)} \\qquad \\hbar\\Omega = \\text{phonon energy (聲子能量，大寫 }\\Omega\\text{)}',
          note: '兩者發音相同，但物理意義截然不同。',
        },
        {
          type: 'equation',
          label: '直接與間接光學吸收門檻',
          latex: '\\begin{aligned} &\\text{Direct onset:} && \\hbar\\omega_g = E_g \\quad (\\text{產生 } e + h) \\\\ &\\text{Indirect onset (板書):} && \\hbar\\omega = E_g - \\hbar\\Omega \\quad (\\text{聲子輔助吸收，比 } E_g \\text{ 早開始}) \\end{aligned}',
          note: '助教補充：若題目討論「發射（產生）聲子」的通道，能量守恆為 ħω = E_g + ħΩ；「吸收聲子」的通道才是 ħω = E_g − ħΩ。',
        },
        {
          type: 'diagram',
          label: '板書重繪：直接能隙 vs. 間接能隙的光學吸收光譜對照',
          svg: `<svg viewBox="0 0 680 250" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:680px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-81-abs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="arr-81-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>

  <!-- Left: Direct absorption -->
  <text x="175" y="24" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="bold" fill="#0f172a">直接能隙：光學吸收光譜</text>
  <line x1="55" y1="185" x2="295" y2="185" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-abs)"/>
  <line x1="55" y1="185" x2="55" y2="42" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-abs)"/>
  <text x="48" y="48" text-anchor="end" font-family="sans-serif" font-size="11" fill="#334155">Absorption</text>
  <text x="175" y="205" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Photon energy ħω</text>

  <!-- Transparent shading -->
  <rect x="57" y="55" width="98" height="129" fill="#f1f5f9" opacity="0.65"/>
  <text x="106" y="118" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#64748b">Transparent</text>
  <text x="106" y="134" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">（透明區）</text>

  <!-- Dashed line at hbar omega_g -->
  <line x1="155" y1="55" x2="155" y2="185" stroke="#ca8a04" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="155" y="199" text-anchor="middle" font-family="serif" font-size="12" font-weight="bold" fill="#a16207">ħω_g = E_g</text>

  <!-- Absorption curve Direct -->
  <path d="M 155 185 Q 168 95 270 58" fill="none" stroke="#2563eb" stroke-width="2.8"/>
  <!-- Hatching lines -->
  <path d="M 155 185 L 270 58 L 270 185 Z" fill="rgba(37,99,235,0.08)"/>

  <!-- Result label -->
  <text x="175" y="226" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b" font-weight="bold">⇒ 產生一個電子 (e) 與一個電洞 (h)</text>

  <!-- Right: Indirect absorption -->
  <text x="515" y="24" text-anchor="middle" font-family="sans-serif" font-size="13.5" font-weight="bold" fill="#0f172a">間接能隙：光學吸收光譜</text>
  <line x1="395" y1="185" x2="635" y2="185" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-abs)"/>
  <line x1="395" y1="185" x2="395" y2="42" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-81-abs)"/>
  <text x="388" y="48" text-anchor="end" font-family="sans-serif" font-size="11" fill="#334155">Absorption</text>
  <text x="515" y="205" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Photon energy ħω</text>

  <!-- Dashed line at Eg -->
  <line x1="518" y1="55" x2="518" y2="185" stroke="#ca8a04" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="518" y="199" text-anchor="middle" font-family="serif" font-size="12" font-weight="bold" fill="#a16207">E_g</text>

  <!-- Indirect tail curve starting at Eg - hbar Omega -->
  <path d="M 465 185 Q 492 178 518 162" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <path d="M 518 162 Q 535 90 618 56" fill="none" stroke="#2563eb" stroke-width="2.8"/>
  <path d="M 465 185 Q 492 178 518 162 Q 535 90 618 56 L 618 185 Z" fill="rgba(37,99,235,0.06)"/>

  <!-- Annotation for indirect onset -->
  <circle cx="465" cy="185" r="3.5" fill="#dc2626"/>
  <line x1="465" y1="181" x2="442" y2="140" stroke="#dc2626" stroke-width="1.3" marker-start="url(#arr-81-red)"/>
  <text x="442" y="122" text-anchor="middle" font-family="serif" font-size="11.5" font-weight="bold" fill="#dc2626">E_g − ħΩ</text>
  <text x="442" y="136" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#dc2626">indirect onset</text>

  <!-- Annotation for direct onset -->
  <circle cx="518" cy="162" r="3.5" fill="#2563eb"/>
  <text x="572" y="156" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#2563eb" font-weight="bold">direct onset</text>

  <!-- Result label -->
  <text x="515" y="226" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#1e293b" font-weight="bold">⇒ 涉及電子 (e)、電洞 (h) 與聲子 (phonon)</text>
</svg>`,
          caption: '直接能隙在 ħω < E_g 時完全透明；間接能隙因有聲子輔助，會在 E_g − ħΩ 處提早出現吸收尾（indirect onset），在 E_g 處才陡峭進入直接躍遷。',
        },
      ],
      teacherTips: [
        '在板書最末，老師寫下間接躍遷產物為：`an electron, a hole, and a phonon form`，並特別強調聲子的粒子化觀點（把振動想像成一顆球）能讓動量與能量守恆分析變得直觀。',
        '若考試同時問到課本的 $E_g + \\hbar\\Omega$ 與老師板書的 $E_g - \\hbar\\Omega$，記得區分：**吸收聲子**（phonon absorption）是減號 $E_g - \\hbar\\Omega$，**產生／發射聲子**（phonon emission）是加號 $E_g + \\hbar\\Omega$。',
      ],
      quiz: [
        {
          id: 'ch8-1-q11',
          question: '對於直接能隙半導體，當入射光子的能量 $\\hbar\\omega < E_g$ 時，理想情況下會發生什麼現象？',
          options: [
            '光子能量不足以跨越能隙，幾乎不被吸收，材料呈透明（transparent）狀態',
            '光子會被大量吸收並產生雙倍的電子電洞對',
            '光子能量會直接轉化為磁場能量',
            '材料會自動轉變成間接能隙半導體',
          ],
          answerIndex: 0,
          explanation: '在直接能隙的光學吸收光譜中，$\\hbar\\omega < \\hbar\\omega_g = E_g$ 區域稱為 transparent（透明區），直到光子能量大於或等於 $E_g$ 才開始強烈吸收。',
        },
        {
          id: 'ch8-1-q12',
          question: '在本集板書的符號慣例中，$\\hbar\\omega$（小寫 $\\omega$）與 $\\hbar\\Omega$（大寫 $\\Omega$）分別代表什麼物理量？',
          options: [
            '$\\hbar\\omega$ 是光子能量，$\\hbar\\Omega$ 是聲子能量',
            '$\\hbar\\omega$ 是聲子能量，$\\hbar\\Omega$ 是光子能量',
            '$\\hbar\\omega$ 是能隙寬度，$\\hbar\\Omega$ 是費米能量',
            '兩者都是光子能量，只是單位分別為 J 與 eV',
          ],
          answerIndex: 0,
          explanation: '老師特別在 44:47–45:51 停下來強調兩者發音一樣但符號不同：小寫 $\\omega$ 代表光子頻率（$\\hbar\\omega =$ photon energy），大寫 $\\Omega$ 代表聲子頻率（$\\hbar\\Omega =$ phonon energy）。',
        },
        {
          id: 'ch8-1-q13',
          question: '關於間接能隙半導體的「間接光子躍遷（indirect photon transition）」，為何吸收光譜可以在低於 $E_g$ 的位置（如 $E_g - \\hbar\\Omega$）就提早開始出現吸收？',
          options: [
            '因為有聲子（phonon）協助改變波向量 $k$（動量），並在吸收聲子時補充能量 $\\hbar\\Omega$',
            '因為電子在間接能隙中質量為負，所以不需要任何能量就能跳上導帶',
            '因為光子的動量遠大於晶格倒向量，能獨自完成大角度散射',
            '因為間接能隙半導體的價帶與導帶彼此重疊',
          ],
          answerIndex: 0,
          explanation: '間接躍遷需要改變波向量 $k$（動量），單靠光子無法做到，因此必須有聲子參與。老師板書指出在聲子協助提供能量 $\\hbar\\Omega$ 的情況下，起始光子能量降為 $E_g - \\hbar\\Omega$。',
        },
        {
          id: 'ch8-1-q14',
          question: '（進階觀念辨析）老師提到板書寫 $E_g - \\hbar\\Omega$ 而課本寫 $E_g + \\hbar\\Omega$。從嚴格的能量守恆來看，這兩個式子分別對應哪種聲子過程？',
          options: [
            '$E_g - \\hbar\\Omega$ 對應「吸收聲子」，$E_g + \\hbar\\Omega$ 對應「發射（產生）聲子」',
            '$E_g - \\hbar\\Omega$ 對應「發射聲子」，$E_g + \\hbar\\Omega$ 對應「吸收聲子」',
            '兩者都只適用在金屬，不適用在半導體',
            '兩者在數學上完全等價，因為 $\\hbar\\Omega = 0$',
          ],
          answerIndex: 0,
          explanation: '電子原本能量為價帶頂，躍遷到導帶底需增加總能量 $E_g$。若「吸收」一顆能量為 $\\hbar\\Omega$ 的聲子：$\\hbar\\omega + \\hbar\\Omega = E_g \\Rightarrow \\hbar\\omega = E_g - \\hbar\\Omega$；若「產生（發射）」一顆聲子：$\\hbar\\omega = E_g + \\hbar\\Omega$。',
        },
      ],
    },
  ],
};
