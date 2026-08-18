// Every user-facing string, per locale. The build picks one via VITE_LOCALE.
export const locales = {
  ko: {
    lang: "ko",
    dateLocale: "ko-KR",
    title: "나랑 사귈래?",
    description: "픽셀 아트로 만든 고백 페이지. 싫어 버튼은 눌러봤자 소용없어요.",
    // Fonts: Galmuri is a Korean pixel typeface (SIL OFL).
    fontUI: "Galmuri11",
    fontNote: "Galmuri14",
    // 2x the font's 14px design grid keeps the letter crisp.
    noteSize: "28px",
    fontHref: "https://cdn.jsdelivr.net/npm/galmuri/dist/galmuri.css",

    question: "나랑 사귈래?",
    yes: "좋아!",
    no: "싫어",
    // Shown under the NO button, escalating with each press. Index 0 never shows.
    taunts: [
      "싫어",
      "정말이야?",
      "좋다고 해줘!",
      "자기야 제발 :(",
      "이러지 마",
      "나 울 것 같아..",
      "심장 부서짐 </3",
    ],

    yay: "야호!",
    yaySub: "좋다고 해줘서 정말 기뻐.",
    pressToContinue: "눌러서 계속하기 ➔",

    pickADate: "날짜를 골라줘",
    pickADateSub: "우리 귀여운 계획을 실행할 날.",
    continue: "계속하기 ➔",

    whatWouldYouLikeToDo: "뭐 하고 싶어?",
    activities: [
      "저녁 데이트",
      "영화의 밤",
      "커피 & 산책",
      "소풍",
      "미니 골프",
      "깜짝 선물",
    ],
    lockItIn: "확정! 🔒",

    itsADate: "데이트 확정!",
    dateLabel: "날짜:",
    activityLabel: "할 일:",

    newMessage: "새 메시지 1통",
    reply: "답장",
    noteFileName: "love_note.txt",
    note: [
      "너는 어떤 모습이어도 정말 귀여워. 누가 뭐래도 신경 쓰지 마, 알겠지?",
      "너는 평범한 하루도 특별하게 만들어.",
      "오늘도, 매일도, 나는 너와 우리를 축하해.",
    ],
    xoxo: "사랑을 담아,",
    signature: "inaki",
  },

  ja: {
    lang: "ja",
    dateLocale: "ja-JP",
    title: "付き合ってくれる？",
    description: "ドット絵の告白ページ。「いや」を押しても無駄ですよ。",
    // DotGothic16 is a Japanese pixel typeface on Google Fonts.
    fontUI: "DotGothic16",
    fontNote: "DotGothic16",
    // 2x the font's 16px design grid keeps the letter crisp.
    noteSize: "32px",
    fontHref:
      "https://fonts.googleapis.com/css2?family=DotGothic16&display=swap",

    question: "付き合ってくれる？",
    yes: "はい!",
    no: "いや",
    taunts: [
      "いや",
      "本当に？",
      "はいって言ってよ！",
      "ねぇ お願い :(",
      "ひどいよ",
      "泣いちゃう..",
      "心が折れた </3",
    ],

    yay: "やった！",
    yaySub: "はいって言ってくれて 本当に嬉しい。",
    pressToContinue: "押して次へ ➔",

    pickADate: "日にちを選んで",
    pickADateSub: "ふたりの小さな計画の日を選んでね。",
    continue: "次へ ➔",

    whatWouldYouLikeToDo: "なにがしたい？",
    activities: [
      "ディナーデート",
      "映画の夜",
      "コーヒー & さんぽ",
      "ピクニック",
      "ミニゴルフ",
      "おまかせ",
    ],
    lockItIn: "けってい！🔒",

    itsADate: "デート決定！",
    dateLabel: "日にち:",
    activityLabel: "プラン:",

    newMessage: "新着メッセージ 1件",
    reply: "へんしん",
    noteFileName: "love_note.txt",
    note: [
      "どんなときでも 君は本当にかわいいよ。だれに何を言われても気にしないで、ね？",
      "君がいると、なんでもない一日が 特別になる。",
      "今日も、これからも、君と ふたりのことを お祝いするよ。",
    ],
    xoxo: "愛をこめて、",
    signature: "inaki",
  },
};
