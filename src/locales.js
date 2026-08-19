// Every user-facing string, per locale. The build picks one via VITE_LOCALE.
export const locales = {
  ko: {
    lang: "ko",
    dateLocale: "ko-KR",
    title: "나랑 데이트할래?",
    description: "픽셀 아트로 만든 데이트 신청 페이지. 싫어 버튼은 눌러봤자 소용없어요.",
    // Fonts: Galmuri is a Korean pixel typeface (SIL OFL).
    fontUI: "Galmuri11",
    fontNote: "Galmuri14",
    // 2x the font's 14px design grid keeps the letter crisp.
    noteSize: "28px",
    fontHref: "https://cdn.jsdelivr.net/npm/galmuri/dist/galmuri.css",

    question: "나랑 데이트할래?",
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

    pickADate: "언제가 좋아?",
    pickADateSub: "편한 날로 골라줘!",
    continue: "계속하기 ➔",

    whatWouldYouLikeToDo: "뭐 하고 싶어?",
    activities: [
      "저녁 데이트",
      "심야 영화",
      "커피 & 산책",
      "소풍",
      "미니 골프",
      "방탈출",
    ],
    lockItIn: "확정! 🔒",

    itsADate: "데이트 확정!",
    dateLabel: "날짜:",
    activityLabel: "할 일:",

    newMessage: "새 메시지 1통",
    reply: "답장",
    noteFileName: "love_note.txt",
    note: [
      "너는 너가 귀여운거 알아?",
      "귀여운 너랑 함께라면 평범한 하루도 특별해져",
      "데이트 재밌게 하자!",
    ],
    signoff: "고마워 ㅎ",
  },

  ja: {
    lang: "ja",
    dateLocale: "ja-JP",
    title: "デートしてくれる？",
    description: "ドット絵のデート申し込みページ。「いや」を押しても無駄ですよ。",
    // DotGothic16 is a Japanese pixel typeface on Google Fonts.
    fontUI: "DotGothic16",
    fontNote: "DotGothic16",
    // 2x the font's 16px design grid keeps the letter crisp.
    noteSize: "32px",
    fontHref:
      "https://fonts.googleapis.com/css2?family=DotGothic16&display=swap",

    question: "デートしてくれる？",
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

    pickADate: "いつがいい？",
    pickADateSub: "都合のいい日を選んでね！",
    continue: "次へ ➔",

    whatWouldYouLikeToDo: "なにがしたい？",
    activities: [
      "ディナーデート",
      "レイトショー",
      "コーヒー & さんぽ",
      "ピクニック",
      "ミニゴルフ",
      "脱出ゲーム",
    ],
    lockItIn: "けってい！🔒",

    itsADate: "デート決定！",
    dateLabel: "日にち:",
    activityLabel: "プラン:",

    newMessage: "新着メッセージ 1件",
    reply: "へんしん",
    noteFileName: "love_note.txt",
    note: [
      "自分がかわいいって知ってる？",
      "かわいい君と一緒なら なんでもない一日も特別になる",
      "デート 楽しもうね！",
    ],
    signoff: "好きです",
  },
};
