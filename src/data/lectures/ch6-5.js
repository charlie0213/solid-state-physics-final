export default {
  id: 'ch6-5',
  code: 'CH6-5',
  chapter: 6,
  title: '電子熱容量推導：從 ΔU 重組到 Eq. (32) 無因次積分',
  date: '2026-11-23',
  duration: '49:07',
  youtubeId: 'wX0MXKU8muE',
  youtubeUrl: 'https://www.youtube.com/watch?v=wX0MXKU8muE',
  overview:
    '本集接續 CH6-4 的總能量增量積分式 Eq. (24)，完整推導自由電子氣體熱容量 C_el = dU/dT 至課本 Eq. (32)。老師首先利用總電子數守恆建立 Eq. (25)，兩邊同乘費米能 E_F 得到 Eq. (26)；接著透過「減去左式、加上右式」的代數恆等變形，將 Eq. (24) 改寫為對稱的 Eq. (27)。對溫度 T 微分後，常數項 −1 消失、積分區間重新合併為 Eq. (28)。再依據金屬費米溫度極高（T ≪ T_F）的條件，說明 (E − E_F)(df/dT) 僅在 E_F 附近有顯著正峰，將 D(E_F) 提出積分得到 Eq. (29)。最後討論化學位勢 μ(T) 在低溫下的平坦近似（Fig. 7）、引入 τ ≡ k_B T 計算 df/dτ，並透過變數替換 x ≡ (E − E_F)/τ 完整化簡出關鍵的無因次積分 Eq. (32)。',
  examHighlights: [
    {
      tag: '推導關鍵',
      title: 'Eq. (25) → (26) → (27) 的「減左加右」零變形技巧',
      detail: '利用粒子數守恆兩邊同乘 E_F 得到 Eq. (26)（左式 = 右式）。在 Eq. (24) 中減去 Eq. (26) 左式並加上右式（淨值為 0），再依 [0, E_F] 與 [E_F, ∞) 分組並因式分解，才能順利得到對稱的 Eq. (27)。老師特別叮嚀大家務必親自動手練習這段代數整理。',
      timestamp: '09:39',
      seconds: 579,
    },
    {
      tag: '易錯提醒',
      title: 'Eq. (27) 省寫了變數 T，但 f(E) 其實就是 f(E, T)',
      detail: '老師坦言板書偷懶省略了 T，強調 f(E) 與 f(E, T) 完全相同，對溫度 T 微分時唯一要微分的因子就是 f(E)；至於 E、E_F、D(E) 以及 [f(E) − 1] 裡的常數 −1 全都與溫度無關，微分後歸零。',
      timestamp: '19:14',
      seconds: 1154,
    },
    {
      tag: '物理直覺',
      title: '為何 (E − E_F)(df/dT) 在 E_F 兩側都是「正峰」？',
      detail: '在感興趣的溫度範圍（室溫 300 K 以下，遠小於金屬費米溫度 T_F ~ 10⁵ K），遠離 E_F 處 df/dT ≈ 0。在 E > E_F 處 E − E_F > 0 且 df/dT > 0（正×正）；在 E < E_F 處 E − E_F < 0 且 df/dT < 0（負×負）。因此乘積只在 E_F 附近出現明顯正峰，才能把 D(E) 近似為 D(E_F) 提出積分。',
      timestamp: '29:26',
      seconds: 1766,
    },
    {
      tag: '重要近似',
      title: '低溫（τ = k_B T ≪ E_F）時化學位勢 μ(T) 可視為常數 E_F',
      detail: '嚴格來說費米–狄拉克分布中的 μ 是溫度函數 μ(T)，但課本 Fig. 7 顯示當 τ ≪ E_F（含室溫）時，μ 幾乎保持平坦等於 E_F，因此在計算 df/dT 時可安全地將 μ 固定為 E_F。',
      timestamp: '38:41',
      seconds: 2321,
    },
    {
      tag: '作業／必練',
      title: '自行推導 df/dτ，並特別注意 df/dT = k_B (df/dτ) 的連鎖律係數',
      detail: '老師把費米–狄拉克分布對 τ ≡ k_B T 的微分留作回家練習，並特別提醒：從 Eq. (29) 代入 Eq. (32) 時，變數從 T 換成 τ 會多出一個 k_B 因子；同時積分下限 E = 0 必須同步換成 x = −E_F/τ，且不可漏掉補回 dE = τ dx 與 E − E_F = τx。',
      timestamp: '44:35',
      seconds: 2675,
    },
  ],
  sections: [
    {
      id: 'ch6-5-s1',
      title: '總電子數守恆 Eq. (25) 與同乘 E_F 的恆等式 Eq. (26)',
      timestampStart: '00:05',
      timestampEnd: '08:19',
      plainExplanation: [
        '上集最後我們寫下了自由電子氣體從絕對零度 $T = 0$ 加熱到溫度 $T$ 的總能量增量 **Eq. (24)**。直接處理 Eq. (24) 並不好算，所以老師這集先鋪陳一個「恆等式工具」，等一下再把它套回 Eq. (24)。',
        '這個工具就是**總電子數守恆（particle number conservation）**：令 $N$ 為系統中電子佔據的總軌域數。因為不同能量 $E$ 的單位能量軌域數由狀態密度 $D(E)$ 決定，而每個軌域被電子佔據的機率是費米–狄拉克分布 $f(E, T)$，所以把 $D(E) f(E, T)$ 從 $0$ 積分到 $\\infty$，就等於總電子數 $N$。',
        '接著老師先寫出 $E > E_F$ 時分布函數趨近於 $0$ 的想法，隨即更正／明確化為**絕對零度 $T = 0$ 的精確條件**：在 $T = 0$ 時，$f(E, 0)$ 是完美的階梯函數——在 $0 \\le E \\le E_F$ 區間內為 $1$，而在 $E > E_F$ 處嚴格等於 $0$。因此積分上限自然可以從 $\\infty$ 截斷成 $E_F$，這就是課本的 **Eq. (25)**。',
        '最後一步非常簡單：將 **Eq. (25)** 的左右兩邊同時乘上常數費米能 $E_F$（左邊保留含溫度的 $f(E)$），並把左式的積分區間 $\\int_0^{\\infty}$ 拆成兩段：$\\int_0^{E_F} + \\int_{E_F}^{\\infty}$，得到 **Eq. (26)**。',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '回顧上集總能量增量 — Eq. (24)',
          latex: '\\Delta U(T = 0 \\to T) = \\int_0^{\\infty} dE \\, E \\, D(E) \\, f(E, T) - \\int_0^{E_F} dE \\, E \\, D(E) \\qquad (24)',
          note: '第二項在 T = 0 時因 0 ≤ E ≤ E_F 內 f(E, 0) = 1，已省略分布函數。',
        },
        {
          type: 'equation',
          label: '總電子數守恆 — Eq. (25)',
          latex: 'N = \\int_0^{\\infty} dE \\, D(E) \\, f(E, 0) = \\int_0^{E_F} dE \\, D(E) \\qquad (25)',
          note: '板書條件（橘色粉筆）：When E > E_F, f(E, 0) = 0。由於總電子數不隨溫度改變，因此任意溫度下也有 ∫₀^∞ dE D(E) f(E, T) = N。',
        },
        {
          type: 'derivation',
          label: 'Eq. (25) 兩邊同乘 E_F 並拆分積分區間 — Eq. (26)',
          steps: [
            '\\int_0^{\\infty} dE \\, E_F \\, D(E) \\, f(E) = \\int_0^{E_F} dE \\, E_F \\, D(E)',
            '\\left( \\int_0^{E_F} + \\int_{E_F}^{\\infty} \\right) dE \\, E_F \\, D(E) \\, f(E) = \\int_0^{E_F} dE \\, E_F \\, D(E) \\qquad (26)',
          ],
          note: '老師在 03:35 先寫了 f(E, T) 與「f(E, T) ≈ 0」，04:05 起修正強調為絕對零度精確條件 f(E, 0) = 0；在 Eq. (26) 左式則寫回一般 f(E)（即 f(E, T)）以便與 Eq. (24) 相減。',
        },
      ],
      teacherTips: [
        '狀態密度 $D(E)$ 的物理意義務必記熟：每單位能量的軌域數（number of orbitals per unit energy）。',
        'Eq. (26) 之所以能成立，是因為總電子數 $N$ 不論溫度高低都一樣，左式乘 $E_F$ 還是等於 $N E_F$，右式也等於 $N E_F$。',
      ],
      quiz: [
        {
          id: 'ch6-5-q1',
          question: '在總電子數守恆式 N = ∫₀^∞ dE D(E) f(E, T) 中，為什麼必須乘上費米–狄拉克分布 f(E, T)？',
          options: [
            '因為不同溫度下各能量的軌域佔據機率會改變，D(E) 本身只代表可用的軌域數',
            '因為 D(E) 在溫度升高時會變成負值，需要 f(E, T) 修正符號',
            '因為 f(E, T) 代表單一電子的動能',
            '因為 f(E, T) 是用來把能量單位轉換成溫度的常數',
          ],
          answerIndex: 0,
          explanation: 'D(E) 是每單位能量的可用軌域數，必須乘上該軌域在不同溫度下被電子佔據的機率 f(E, T)，積分後才是真正的總電子數 N。',
        },
        {
          id: 'ch6-5-q2',
          question: 'Eq. (25) 之所以能把積分上限從 ∞ 改寫成 E_F，依據的條件是什麼？',
          options: [
            '在絕對零度 T = 0 時，當 E > E_F，f(E, 0) = 0，而 E ≤ E_F 時 f(E, 0) = 1',
            '當 E > E_F 時，狀態密度 D(E) 恆為 0',
            '當 E > E_F 時，電子的能量變為負值',
            '因為費米能 E_F 就是系統允許的最大能量，沒有任何更高能量的軌域',
          ],
          answerIndex: 0,
          explanation: 'T = 0 的費米–狄拉克分布是階梯函數：在 E ≤ E_F 處等於 1，在 E > E_F 處嚴格為 0，因此 E_F 以上的區間對積分沒有貢獻。',
        },
        {
          id: 'ch6-5-q3',
          question: '推導 Eq. (26) 時，老師對 Eq. (25) 做了哪兩個操作？',
          options: [
            '等號兩邊同乘常數 E_F，並將左式積分區間拆成 [0, E_F] 與 [E_F, ∞)',
            '等號兩邊同時對溫度 T 微分',
            '將 E_F 替換成 k_B T 並乘上 D(E_F)',
            '將兩邊積分上限都改為 E_F',
          ],
          answerIndex: 0,
          explanation: 'Eq. (26) 是將 Eq. (25) 兩側同乘 E_F，再把左式 ∫₀^∞ 拆成 ∫₀^{E_F} + ∫_{E_F}^∞，方便後續與同樣拆分區間的 Eq. (24) 合併。',
        },
      ],
    },
    {
      id: 'ch6-5-s2',
      title: '代數重組技巧：從 Eq. (24) 推導出對稱的 Eq. (27)',
      timestampStart: '08:19',
      timestampEnd: '19:45',
      plainExplanation: [
        '現在我們要把 **Eq. (26)** 這個恆等式拿來改寫 **Eq. (24)**。首先照樣把 Eq. (24) 第一項的積分區間拆成 $\\int_0^{E_F} + \\int_{E_F}^{\\infty}$。',
        '接下來是本集第一個漂亮的數學技巧：既然 Eq. (26) 說「左式 $=$ 右式」，那我們在 Eq. (24) 後面**減去 Eq. (26) 的左式，再加上 Eq. (26) 的右式**，總值完全沒有改變（等於加上 $0$）！',
        '仔細看這四項：上面兩項是原本的 Eq. (24)，下面兩項是剛補進來的 Eq. (26)。它們長得幾乎一模一樣，唯一差別只在於**變數能量 $E$ 變成了常數費米能 $E_F$**。',
        '我們把「積分區間相同」的項各自合併：在 $[E_F, \\infty)$ 的兩項直接提出公因式變成 $(E - E_F) D(E) f(E)$；在 $[0, E_F]$ 的四項則利用國中學過的**分組提公因式（因式分解）**，整理成 $(E_F - E)[1 - f(E)] D(E)$，這就是課本的 **Eq. (27)**。',
        '最後老師再把第二項裡的兩個括號同時「反號」（負負得正），把 $(E_F - E)[1 - f(E)]$ 寫成 $(E - E_F)[f(E) - 1]$，讓兩項的括號都長成 $(E - E_F)$ 的形式，為下一步對溫度微分做好最乾淨的準備。',
      ],
      boardContent: [
        {
          type: 'derivation',
          label: '「減 Eq. (26) 左式、加 Eq. (26) 右式」完整推導步驟',
          steps: [
            '\\Delta U = \\left( \\int_0^{E_F} + \\int_{E_F}^{\\infty} \\right) dE \\, E \\, D(E) \\, f(E) - \\int_0^{E_F} dE \\, E \\, D(E)',
            '- \\left( \\int_0^{E_F} + \\int_{E_F}^{\\infty} \\right) dE \\, E_F \\, D(E) \\, f(E) + \\int_0^{E_F} dE \\, E_F \\, D(E)',
            '= \\int_{E_F}^{\\infty} dE \\left[ E \\, D(E) \\, f(E) - E_F \\, D(E) \\, f(E) \\right]',
            '+ \\int_0^{E_F} dE \\left[ E \\, D(E) \\, f(E) - E \\, D(E) - E_F \\, D(E) \\, f(E) + E_F \\, D(E) \\right]',
            '= \\int_{E_F}^{\\infty} dE \\, (E - E_F) \\, D(E) \\, f(E) + \\int_0^{E_F} dE \\, (E_F - E) \\left[ 1 - f(E) \\right] D(E) \\qquad (27)',
          ],
          note: '第二項四項的因式分解：E f - E - E_F f + E_F = E(f - 1) - E_F(f - 1) = (E - E_F)(f - 1) = (E_F - E)(1 - f)。',
        },
        {
          type: 'equation',
          label: '反號整理後（方便下一步微分）',
          latex: '\\Delta U = \\int_{E_F}^{\\infty} dE \\, (E - E_F) \\, D(E) \\, f(E) + \\int_0^{E_F} dE \\, (E - E_F) \\left[ f(E) - 1 \\right] D(E)',
          note: '板書說明（19:14–19:40）：老師省略了 T，此處的 f(E) 與 f(E, T) 完全等價，仍為溫度的函數。',
        },
        {
          type: 'note',
          label: '物理直覺補充（助教整理）',
          text: 'Eq. (27) 的兩項其實各自對應清楚的物理意義：\n- 第一項（$E > E_F$）：被熱激發到費米面以上的**電子**所增加的能量，佔據機率為 $f(E)$。\n- 第二項（$E < E_F$）：費米面以下電子離開後留下的**空位（電洞）**所對應的能量改變，空位機率為 $1 - f(E)$。',
        },
      ],
      teacherTips: [
        '老師提醒（14:30）：到 Eq. (27) 為止都是很直觀的代數整理，務必自己拿紙筆算過一遍，不要只用看的。',
        '反號時要同時翻轉 $(E_F - E)$ 和 $[1 - f(E)]$ 兩個括號，乘積才會保持正負號不變！',
      ],
      quiz: [
        {
          id: 'ch6-5-q4',
          question: '在 Eq. (24) 中減去 Eq. (26) 左式並加上 Eq. (26) 右式，為什麼不會改變 ΔU 的數值？',
          options: [
            '因為 Eq. (26) 的左式與右式相等，一減一加的淨貢獻等於 0',
            '因為 Eq. (26) 的左式和右式在 T > 0 時都等於 0',
            '因為 ΔU 本身只是近似值，可以忽略低階項',
            '因為這是只在 E = E_F 時才成立的邊界條件',
          ],
          answerIndex: 0,
          explanation: '這就是代數上的恆等變形：因為 LHS = RHS，所以 −LHS + RHS = 0，加到 Eq. (24) 上完全不改變原式的值。',
        },
        {
          id: 'ch6-5-q5',
          question: '將 [0, E_F] 區間內的四項 E·f − E − E_F·f + E_F 因式分解後，會得到下列哪個結果？',
          options: [
            '(E_F − E)[1 − f(E)]（等價於 (E − E_F)[f(E) − 1]）',
            '(E + E_F)[1 + f(E)]',
            '(E − E_F)[1 − f(E)]',
            '(E_F − E)[f(E) + 1]',
          ],
          answerIndex: 0,
          explanation: '展開驗算：(E_F − E)(1 − f) = E_F − E_F·f − E + E·f，與原式四項完全相同；兩個括號同時反號也等於 (E − E_F)(f − 1)。',
        },
        {
          id: 'ch6-5-q6',
          question: '老師在 Eq. (27) 寫成 f(E) 而沒寫 f(E, T)，下列敘述何者正確？',
          options: [
            '純粹是省寫符號，f(E) 依然是能量 E 與溫度 T 的函數，與 f(E, T) 完全相同',
            '這代表推導到 Eq. (27) 後分布函數已經不再隨溫度改變',
            '這代表這裡的 f(E) 固定代表 T = 0 的階梯函數',
            '這代表 f(E) 只取決於費米能 E_F',
          ],
          answerIndex: 0,
          explanation: '老師在 19:14–19:40 特地口頭補充，他只是「有點懶」沒把 T 再抄一次，兩者意義完全相同，對 T 微分時不可忽略。',
        },
      ],
    },
    {
      id: 'ch6-5-s3',
      title: '對溫度微分求電子熱容量 C_el：Eq. (28)',
      timestampStart: '19:45',
      timestampEnd: '24:20',
      plainExplanation: [
        '整理完總能量增量 $\\Delta U$ 後，我們就可以正式計算自由電子氣體的熱容量 $C_{el}$ 了！老師習慣在 $C$ 的右下角加上下標 `el`（electrons），用來區分之前學過的晶格／聲子熱容量。',
        '定義很直接：$C_{el} = \\dfrac{dU}{dT}$。因為 $U(0)$ 是絕對零度時的常數（與溫度 $T$ 無關），所以 $\\dfrac{dU}{dT} = \\dfrac{d(\\Delta U)}{dT}$。',
        '老師說「這個微分比你想像的還要簡單！」為什麼呢？逐一檢查反號整理後的 Eq. (27) 裡的每一項：能量變數 $E$ 與溫度無關、費米能 $E_F$ 是常數與溫度無關、狀態密度 $D(E)$ 與溫度無關、第二項括號 $[f(E) - 1]$ 裡的 **$-1$ 更是常數**，對 $T$ 微分後直接消失！',
        '整條式子裡**唯一依賴溫度 $T$ 的因子，就是費米–狄拉克分布 $f(E, T)$**。把 $-1$ 消掉後，原本 $[E_F, \\infty)$ 和 $[0, E_F]$ 兩段的被積分函數變成**一模一樣**的 $(E - E_F)\\dfrac{df(E)}{dT} D(E)$，因此兩個積分又能重新合併回 $\\int_0^{\\infty}$，這就是課本的 **Eq. (28)**！',
      ],
      boardContent: [
        {
          type: 'note',
          label: '對 T 微分前逐項檢查溫度相依性',
          text: '- $E$：與 $T$ 無關 → 常數\n- $E_F$：費米能（$T = 0$ 定義）→ 常數\n- $D(E)$：狀態密度 → 與 $T$ 無關\n- $-1$（老師在板書上以紅圈標記）：常數 → 微分後為 $0$\n- **$f(E) = f(E, T)$**：**唯一**與溫度 $T$ 有關的函數！',
        },
        {
          type: 'derivation',
          label: '從反號後的 Eq. (27) 微分合併為 Eq. (28)',
          steps: [
            'C_{el} = \\frac{dU}{dT} = \\int_{E_F}^{\\infty} dE \\, (E - E_F) \\frac{df(E)}{dT} D(E) + \\int_0^{E_F} dE \\, (E - E_F) \\frac{d[f(E) - 1]}{dT} D(E)',
            '= \\int_{E_F}^{\\infty} dE \\, (E - E_F) \\frac{df(E)}{dT} D(E) + \\int_0^{E_F} dE \\, (E - E_F) \\frac{df(E)}{dT} D(E)',
            'C_{el} = \\frac{dU}{dT} = \\int_0^{\\infty} dE \\, (E - E_F) \\, \\frac{df(E)}{dT} \\, D(E) \\qquad (28)',
          ],
          note: '因為兩段的被積分函數完全一致，區間 [0, E_F] 與 [E_F, ∞) 無縫接回 [0, ∞)。',
        },
      ],
      teacherTips: [
        '記住把 `Eq. (27)` 的第二項反號成 $(E - E_F)[f(E) - 1]$ 的用意，就是為了讓微分後 $-1$ 歸零時兩段積分能直接合併成 Eq. (28)。',
      ],
      quiz: [
        {
          id: 'ch6-5-q7',
          question: '對反號後的 Eq. (27) 進行 d/dT 微分時，唯一會產生非零導數的因子是哪一個？',
          options: [
            '費米–狄拉克分布 f(E, T)',
            '狀態密度 D(E)',
            '費米能 E_F',
            '第二項括號內的常數 −1',
          ],
          answerIndex: 0,
          explanation: 'E、E_F、D(E) 和常數 −1 都不隨溫度 T 改變，因此只有 f(E, T) 需要對 T 微分。',
        },
        {
          id: 'ch6-5-q8',
          question: '為什麼 Eq. (28) 的積分區間能夠從兩段重新合併為 ∫₀^∞？',
          options: [
            '因為常數 −1 對 T 微分後消失，使 [0, E_F] 與 [E_F, ∞) 的被積分函數變得完全相同',
            '因為 E_F 在高溫下趨近於 0',
            '因為 D(E) 在 E = E_F 處發生不連續跳躍',
            '因為 f(E, T) 在 [0, E_F] 上恆等於 1',
          ],
          answerIndex: 0,
          explanation: '原本兩項只差在 f(E) 與 f(E) − 1；對 T 微分把 −1 消掉後，兩項被積分函數完全一樣，積分上下限就能合併成 0 到 ∞。',
        },
        {
          id: 'ch6-5-q9',
          question: '老師用 C_el 來表示電子熱容量，這裡下標 el 代表什麼？',
          options: [
            'electrons（電子），用以表示自由電子氣體對熱容量的貢獻',
            'elastic（彈性），代表晶格彈性模數貢獻',
            'electric field（電場），代表外加電場效應',
            'equilibrium（平衡），代表熱平衡常數',
          ],
          answerIndex: 0,
          explanation: '老師明確說明（20:11–20:21），為了標明是自由電子氣體的熱容量，他在 C 右下角加上 el（electrons）。',
        },
      ],
    },
    {
      id: 'ch6-5-s4',
      title: '低溫極限 T ≪ T_F 近似與 Eq. (29)',
      timestampStart: '24:20',
      timestampEnd: '34:51',
      plainExplanation: [
        '我們已經走了「一半的路」（halfway to the end），但 Eq. (28) 裡頭的 $\\dfrac{df}{dT}$ 還是讓人不太舒服，因為裡頭同時有隨 $E$ 變動的 $D(E)$、$(E - E_F)$ 和 $\\dfrac{df}{dT}$。這時候要靠**物理條件**幫我們簡化數學！',
        '先回想費米溫度 $T_F$ 的量級：對大多數金屬材料來說，$T_F$ 高達 $10^5\\text{ K}$ 左右（至少超過 $10{,}000\\text{ K}$）。而我們平時「感興趣的溫度範圍」（temperature of interest），最高也不過室溫 $300\\text{ K}$ 或更低，因此永遠滿足 **$T \\ll T_F$**。',
        '在 $T \\ll T_F$ 下畫出費米–狄拉克分布 $f(E, T)$：它就像一個「邊緣稍微圓滑的階梯」。在遠低於 $E_F$ 的區域幾乎是平的 $1$；在遠高於 $E_F$ 的區域幾乎是平的 $0$。溫度稍微升高一點時，只有 $E_F$ 附近一小段曲線會略微變平緩，其他地方完全不動！',
        '所以 **$\dfrac{df(E)}{dT}$ 在絕大多數能量處都等於 $0$**，只有在 $E_F$ 附近不等於 $0$：',
        '- 在 $E > E_F$ 的一側：升溫使機率從 $0$ 略升 → $\\dfrac{df}{dT} > 0$，乘上 $(E - E_F) > 0$，得到**正值**。',
        '- 在 $E < E_F$ 的一側：升溫使機率從 $1$ 略降 → $\\dfrac{df}{dT} < 0$，乘上 $(E - E_F) < 0$，負負得正，還是**正值**！',
        '這代表被積分函數中的 $(E - E_F)\\dfrac{df(E)}{dT}$ **只在 $E_F$ 附近有很大的正峰（large positive peaks near $E_F$）**，離開 $E_F$ 就迅速歸零。既然只有 $E \\approx E_F$ 有貢獻，我們就可以大膽地把變化緩慢的狀態密度 $D(E)$ 近似成常數 **$D(E_F)$**，提到積分符號外面，得到 **Eq. (29)**！',
      ],
      boardContent: [
        {
          type: 'equation',
          label: '費米–狄拉克分布定義',
          latex: 'f(E, T) = \\frac{1}{\\exp\\left[(E - \\mu)/k_B T\\right] + 1}',
          note: '對於一般金屬材料，T_F ~ 10⁵ K（至少 > 10⁴ K），因此在室溫（~300 K）及以下皆滿足 T ≪ T_F。',
        },
        {
          type: 'diagram',
          label: 'T ≪ T_F 下 f(E, T) 隨升溫的變化與 (E − E_F)(df/dT) 正峰分布',
          svg: `<svg viewBox="0 0 600 265" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:600px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-s4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <!-- Left Panel: f(E, T) -->
  <text x="150" y="24" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">f(E, T) 在 T ≪ T_F 時的分布</text>
  <line x1="40" y1="205" x2="270" y2="205" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-s4)"/>
  <line x1="40" y1="205" x2="40" y2="45" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-s4)"/>
  <text x="274" y="209" font-family="serif" font-size="13" font-style="italic" fill="#0f172a">E</text>
  <text x="24" y="50" font-family="serif" font-size="13" font-style="italic" fill="#0f172a">f</text>
  <text x="24" y="75" font-family="sans-serif" font-size="11" fill="#334155">1</text>
  <text x="24" y="209" font-family="sans-serif" font-size="11" fill="#334155">0</text>
  <!-- E_F dashed -->
  <line x1="150" y1="68" x2="150" y2="205" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>
  <text x="150" y="222" text-anchor="middle" font-family="serif" font-size="13" font-style="italic" font-weight="bold" fill="#0f172a">E_F</text>
  <!-- T = 0 step curve -->
  <path d="M 40 70 L 150 70 L 150 205 L 255 205" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5,3"/>
  <!-- T > 0 smooth curve -->
  <path d="M 40 70 L 112 70 C 135 70, 142 98, 150 137.5 C 158 177, 165 205, 188 205 L 255 205" fill="none" stroke="#16a34a" stroke-width="2.4"/>
  <!-- Sign labels -->
  <text x="115" y="102" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#dc2626">df/dT &lt; 0</text>
  <text x="188" y="182" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#2563eb">df/dT &gt; 0</text>
  <!-- Legend -->
  <line x1="175" y1="54" x2="195" y2="54" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="200" y="58" font-family="sans-serif" font-size="10.5" fill="#475569">T = 0</text>
  <line x1="175" y1="71" x2="195" y2="71" stroke="#16a34a" stroke-width="2.4"/>
  <text x="200" y="75" font-family="sans-serif" font-size="10.5" fill="#15803d">T 略升 (&lt;&lt; T_F)</text>

  <!-- Right Panel: (E - E_F)(df/dT) -->
  <text x="448" y="24" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0f172a">(E − E_F)(df/dT) 僅在 E_F 附近為正峰</text>
  <line x1="325" y1="205" x2="575" y2="205" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-s4)"/>
  <line x1="325" y1="205" x2="325" y2="45" stroke="#1e293b" stroke-width="1.6" marker-end="url(#arr-s4)"/>
  <text x="579" y="209" font-family="serif" font-size="13" font-style="italic" fill="#0f172a">E</text>
  <line x1="448" y1="60" x2="448" y2="205" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>
  <text x="448" y="222" text-anchor="middle" font-family="serif" font-size="13" font-style="italic" font-weight="bold" fill="#0f172a">E_F</text>
  <!-- Double positive peak curve (x^2 * e^x / (e^x+1)^2) -->
  <path d="M 330 205 L 385 205 C 402 204, 412 180, 421 128 C 427 94, 434 86, 440 120 C 444 155, 446 196, 448 205 C 450 196, 452 155, 456 120 C 462 86, 469 94, 475 128 C 484 180, 494 204, 511 205 L 566 205" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="2.4"/>
  <text x="415" y="79" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#b45309">(−)(−) &gt; 0</text>
  <text x="484" y="79" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#b45309">(+)(+) &gt; 0</text>
  <text x="360" y="192" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">≈ 0</text>
  <text x="542" y="192" text-anchor="middle" font-family="sans-serif" font-size="10.5" fill="#64748b">≈ 0</text>
  <!-- Footer note -->
  <text x="300" y="249" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#475569">因被積分函數僅在 E_F 附近有貢獻，故可將 D(E) 近似為常數 D(E_F) 並提出積分外。</text>
</svg>`,
          caption: '重繪並整合老師 26:05–32:34 板書與口述：右圖顯示 (E − E_F)(df/dT) 在 E = E_F 正處為 0，但在兩側各出現明顯正峰（形狀即後續無因次函數 x² eˣ/(eˣ+1)²）。',
        },
        {
          type: 'interactive',
          widget: 'fermi-dirac',
          caption: '互動模擬：拖曳溫度滑桿，觀察當 T ≪ T_F 時 f(E, T) 只在 E_F 附近發生變化。',
        },
        {
          type: 'equation',
          label: '將 D(E_F) 提出積分外 — Eq. (29)',
          latex: 'C_{el} \\cong D(E_F) \\int_0^{\\infty} dE \\, (E - E_F) \\, \\frac{df}{dT} \\qquad (29)',
          note: '板書說明：We only need to evaluate Eq. (28) near E_F。',
        },
      ],
      teacherTips: [
        '為什麼能把 $D(E)$ 提出積分外？不是因為 $D(E)$ 到處都是常數，而是因為 $(E - E_F)\\dfrac{df}{dT}$ 在離開 $E_F$ 後幾乎是 $0$，唯一有貢獻的區域窄到只需代入 $D(E_F)$ 即可！',
      ],
      quiz: [
        {
          id: 'ch6-5-q10',
          question: '對於多數金屬而言，費米溫度 T_F 的量級大約是多少？這使我們在室溫下可以採用哪個條件？',
          options: [
            '約 10⁵ K（至少 > 10⁴ K），因此室溫 300 K 以下皆滿足 T ≪ T_F',
            '約 300 K，因此室溫時正好滿足 T ≈ T_F',
            '約 10 K，因此一般室溫下滿足 T ≫ T_F',
            '約 1000 K，與熔點相同',
          ],
          answerIndex: 0,
          explanation: '老師特別提醒（27:10–28:21），一般材料 T_F ~ 10⁵ K（至少超過 10,000 K），所以室溫與更低溫都遠小於 T_F（T ≪ T_F）。',
        },
        {
          id: 'ch6-5-q11',
          question: '當能量 E 略小於費米能 E_F 且溫度 T 略微升高（T ≪ T_F）時，(E − E_F) 和 df/dT 的正負號分別為何？',
          options: [
            'E − E_F < 0 且 df/dT < 0，兩者相乘為正',
            'E − E_F < 0 且 df/dT > 0，兩者相乘為負',
            'E − E_F > 0 且 df/dT < 0，兩者相乘為負',
            'E − E_F = 0 且 df/dT = 0',
          ],
          answerIndex: 0,
          explanation: 'E < E_F 時 E − E_F 為負；升溫會使原本接近 1 的佔據機率往下掉，因此 df/dT 也為負。負負得正，所以在 E_F 左側同樣出現正峰。',
        },
        {
          id: 'ch6-5-q12',
          question: '從 Eq. (28) 簡化到 Eq. (29) 時，為什麼能把 D(E) 改寫為 D(E_F) 並提出積分號外面？',
          options: [
            '因為 (E − E_F)(df/dT) 只在 E_F 附近有顯著數值，其他地方皆趨近於 0',
            '因為三維自由電子的 D(E) 本身就是與能量無關的常數',
            '因為積分上下限已經被改成從 E_F 到 E_F',
            '因為 D(E) 只有電子在 T = 0 時才存在',
          ],
          answerIndex: 0,
          explanation: '三維 D(E) ∝ √E 並不是常數；之所以能提出 D(E_F)，是因為被積分函數的另一部分 (E − E_F)(df/dT) 在 E_F 之外幾乎為 0，只有 E ≈ E_F 附近貢獻積分值。',
        },
      ],
    },
    {
      id: 'ch6-5-s5',
      title: '化學位勢 μ(T)（Fig. 7）、df/dτ 與無因次積分 Eq. (32)',
      timestampStart: '34:51',
      timestampEnd: '49:07',
      plainExplanation: [
        '在正式計算 $\\dfrac{df}{dT}$ 之前，老師抓出一個前面暫時忽略的細節：費米–狄拉克分布 $f(E, T) = \\dfrac{1}{\\exp[(E - \\mu)/k_B T] + 1}$ 裡面的化學位勢 $\\mu$，其實**也是溫度的函數 $\\mu(T)$**！',
        '照理說對 $T$ 微分時必須連 $\\mu(T)$ 一起處理，這看起來很麻煩；但我們來看看課本的 **Figure 7**（縱軸為 $\\mu$，橫軸為能量單位的溫度尺度 $k_B T$）：在非常高溫時 $\\mu$ 確實會明顯下降；但當 $k_B T$ 遠小於費米能 $E_F$ 時，曲線幾乎是**一條水平的常數**！',
        '這裡老師也順便介紹理論物理學家的常用簡寫：**$\\tau \\equiv k_B T$**（因為論文裡懶得一直敲 $k_B T$ 三個字）。在我們關心的低溫區 $\\tau = k_B T \\ll E_F$（包含室溫 $300\\text{ K}$），**$\\mu$ 可安全視為常數並等於 $E_F$**！',
        '有了 $\\mu = E_F$（常數），我們就可以放心把 $f$ 對 $\\tau$ 微分（老師留作回家練習，完整步驟我們已展開在下方）。接著要注意一個極易漏掉的重點：Eq. (29) 裡面是 $\\dfrac{df}{dT}$，不是 $\\dfrac{df}{d\\tau}$！利用連鎖律 $\\dfrac{df}{dT} = k_B \\dfrac{df}{d\\tau}$，一定要補上一個額外的 **$k_B$** 因子。',
        '最後一步是變數替換：定義無因次變數 **$x \\equiv \\dfrac{E - E_F}{\\tau}$**，於是 $E - E_F = \\tau x$、$dE = \\tau\\,dx$。同時**上下限必須跟著換**：當 $E = 0$ 時，$x = -E_F/\\tau$；當 $E \\to \\infty$ 時，$x \\to \\infty$。把所有因子代回 Eq. (29) 並約分整理，就得到了本集終點 **Eq. (32)**！',
      ],
      boardContent: [
        {
          type: 'diagram',
          label: '課本 Fig. 7：化學位勢 μ 隨溫度尺度 k_B T 之變化示意',
          svg: `<svg viewBox="0 0 540 240" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;width:100%;max-width:540px;display:block;margin:0 auto;">
  <defs>
    <marker id="arr-s5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <text x="270" y="24" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0f172a">Fig. 7：化學位勢 μ(T) 隨 τ = k_B T 的變化</text>
  <!-- Highlight low-T region -->
  <rect x="75" y="48" width="90" height="142" fill="#dbeafe" fill-opacity="0.45"/>
  <text x="120" y="176" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#1d4ed8">低溫區</text>
  <text x="120" y="188" text-anchor="middle" font-family="sans-serif" font-size="10" fill="#1e40af">τ ≪ E_F</text>
  <!-- Axes -->
  <line x1="75" y1="190" x2="465" y2="190" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-s5)"/>
  <line x1="75" y1="190" x2="75" y2="42" stroke="#1e293b" stroke-width="1.8" marker-end="url(#arr-s5)"/>
  <!-- Axis labels -->
  <text x="472" y="194" font-family="serif" font-size="14" font-style="italic" fill="#0f172a">k_B T</text>
  <text x="54" y="48" font-family="serif" font-size="16" font-style="italic" font-weight="bold" fill="#0f172a">μ</text>
  <text x="54" y="69" font-family="serif" font-size="13" font-style="italic" fill="#0f172a">E_F</text>
  <!-- Ticks -->
  <text x="75" y="208" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#334155">0</text>
  <line x1="175" y1="186" x2="175" y2="194" stroke="#1e293b" stroke-width="1.4"/>
  <text x="175" y="208" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#334155">1</text>
  <line x1="275" y1="186" x2="275" y2="194" stroke="#1e293b" stroke-width="1.4"/>
  <text x="275" y="208" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#334155">2</text>
  <line x1="375" y1="186" x2="375" y2="194" stroke="#1e293b" stroke-width="1.4"/>
  <text x="375" y="208" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#334155">3</text>
  <!-- Reference horizontal dashed E_F -->
  <line x1="75" y1="65" x2="260" y2="65" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,4"/>
  <!-- mu(T) curve -->
  <path d="M 75 65 C 125 65, 165 68, 220 88 C 285 112, 355 144, 435 182" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <!-- Callout -->
  <text x="275" y="69" font-family="sans-serif" font-size="12" font-weight="bold" fill="#1e3a8a">τ ≡ k_B T ≪ E_F ⇒ μ ≈ 常數 = E_F</text>
  <text x="360" y="132" font-family="sans-serif" font-size="11" fill="#334155">高溫時 μ 顯著下降</text>
</svg>`,
          caption: '重繪自老師 38:20–41:05 板書 Fig. 7：橫軸為能量單位 k_B T（刻度 0, 1, 2, 3），低溫區 μ 近似平坦等於 E_F。',
        },
        {
          type: 'derivation',
          label: '計算 df/dτ（回家練習完整展開）',
          steps: [
            '\\tau \\equiv k_B T, \\qquad \\mu \\cong E_F \\implies f(E, \\tau) = \\left\\{ \\exp\\!\\left(\\frac{E - E_F}{\\tau}\\right) + 1 \\right\\}^{-1}',
            '\\frac{df}{d\\tau} = -\\left\\{ \\exp\\!\\left(\\frac{E - E_F}{\\tau}\\right) + 1 \\right\\}^{-2} \\cdot \\exp\\!\\left(\\frac{E - E_F}{\\tau}\\right) \\cdot \\left( -\\frac{E - E_F}{\\tau^2} \\right)',
            '\\frac{df}{d\\tau} = \\frac{E - E_F}{\\tau^2} \\, \\frac{\\exp\\!\\left(\\frac{E - E_F}{\\tau}\\right)}{\\left\\{ \\exp\\!\\left[\\frac{E - E_F}{\\tau}\\right] + 1 \\right\\}^2}',
          ],
          note: '最後一行與老師 45:05 板書完全一致。負負得正，分子與指數內部的項次都是 (E − E_F)。',
        },
        {
          type: 'derivation',
          label: '變數替換 x ≡ (E − E_F)/τ 並代入 Eq. (29) 得 Eq. (32)',
          steps: [
            'x \\equiv \\frac{E - E_F}{\\tau} \\implies E - E_F = \\tau x, \\qquad dE = \\tau \\, dx',
            '\\text{上下限轉換：} E = 0 \\Rightarrow x = -\\frac{E_F}{\\tau}, \\qquad E \\to \\infty \\Rightarrow x \\to \\infty',
            '\\text{連鎖律轉換：} \\frac{df}{dT} = \\frac{df}{d\\tau} \\frac{d\\tau}{dT} = k_B \\frac{df}{d\\tau} = k_B \\frac{\\tau x}{\\tau^2} \\frac{e^x}{(e^x + 1)^2} = \\frac{k_B}{\\tau} \\, x \\, \\frac{e^x}{(e^x + 1)^2}',
            'C_{el} = D(E_F) \\int_{-E_F/\\tau}^{\\infty} (\\tau \\, dx) \\, (\\tau x) \\left[ \\frac{k_B}{\\tau} \\, x \\, \\frac{e^x}{(e^x + 1)^2} \\right]',
            '\\text{係數化簡：} \\tau \\cdot \\tau \\cdot \\frac{k_B}{\\tau} = k_B \\tau = k_B (k_B T) = k_B^2 T',
            'C_{el} = k_B^2 T \\, D(E_F) \\int_{-E_F/\\tau}^{\\infty} dx \\, x^2 \\, \\frac{e^x}{(e^x + 1)^2} \\qquad (32)',
          ],
          note: '本集於 48:59 暫停休息 10 分鐘，下一節課將從 Eq. (32) 繼續把這個無因次積分算出來！',
        },
      ],
      teacherTips: [
        '從 Eq. (29) 換到 Eq. (32) 有三個最容易掉分的地方：① 忘記 $df/dT = k_B (df/d\\tau)$ 的 $k_B$；② 忘記把積分下限 $0$ 換成 $-E_F/\\tau$；③ 漏掉 $dE = \\tau\\,dx$ 或 $E - E_F = \\tau x$ 導致 $\\tau$ 次方湊不對。',
        '若自己推導卡住，老師交代可以直接找助教討論（48:43–48:49）。',
      ],
      quiz: [
        {
          id: 'ch6-5-q13',
          question: '根據課本 Fig. 7，當溫度尺度 τ = k_B T 遠小於費米能 E_F 時，化學位勢 μ(T) 有什麼特性？',
          options: [
            'μ(T) 幾乎保持為常數且等於 E_F，直到高溫時才明顯下降',
            'μ(T) 會隨溫度線性急速上升',
            'μ(T) 在低溫時直接降為 0',
            'μ(T) 與 k_B T 成反比',
          ],
          answerIndex: 0,
          explanation: 'Fig. 7 清楚呈現：在低溫區（τ ≪ E_F，含室溫 300 K），μ(T) 幾乎是一條水平線等於 E_F，高溫區才開始顯著往下掉。',
        },
        {
          id: 'ch6-5-q14',
          question: '定義 τ ≡ k_B T 後，將 Eq. (29) 裡的 df/dT 改寫成對 τ 的微分時，必須乘上哪個額外因子？',
          options: [
            'k_B（因為 df/dT = k_B · df/dτ）',
            '1/k_B',
            'E_F',
            'D(E_F)',
          ],
          answerIndex: 0,
          explanation: '由連鎖律：df/dT = (df/dτ)(dτ/dT) = k_B (df/dτ)。老師在 44:35–44:51 特別提醒同學小心這個額外的 k_B。',
        },
        {
          id: 'ch6-5-q15',
          question: '進行變數替換 x ≡ (E − E_F)/τ 時，Eq. (29) 原有的積分區間 [0, ∞) 會變成什麼？',
          options: [
            '[−E_F/τ, ∞)',
            '[0, ∞)',
            '[−∞, ∞)',
            '[E_F/τ, ∞)',
          ],
          answerIndex: 0,
          explanation: '代入下限 E = 0 得 x = (0 − E_F)/τ = −E_F/τ；上限 E → ∞ 時 x 仍趨近 ∞。故積分區間變為 [−E_F/τ, ∞)。',
        },
      ],
    },
  ],
};
