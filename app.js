const types = {
  steady: {
    name: "安心を育てるタイプ",
    title: "ゆっくり深まる、安心の恋。",
    icon: "♡",
    summary: "信頼を大切にしながら、ふたりの関係を丁寧に育てていくあなた。",
    tags: ["誠実", "聞き上手", "安定感"],
    traits:
      "相手の気持ちをよく考え、時間をかけて心の距離を縮めるタイプ。派手な駆け引きより、何気ない会話や約束を重ねることで愛情を感じます。",
    charm:
      "一緒にいる人をほっとさせる穏やかさが魅力。あなたの誠実さは、相手に「この人となら大丈夫」という安心感を届けています。",
    advice:
      "相手を大切にするのと同じくらい、自分の希望も言葉にしてみて。小さな「こうしたい」を伝えることが、ふたりの信頼をもっと深めます。",
  },
  passion: {
    name: "ときめき一直線タイプ",
    title: "心が動く方へ、まっすぐに。",
    icon: "✦",
    summary: "好きの気持ちに素直で、恋の瞬間を思いきり楽しめるあなた。",
    tags: ["情熱的", "素直", "行動派"],
    traits:
      "気持ちが動いたら、自分からきっかけをつくれるタイプ。好きな人との新鮮な体験や、心が弾むようなやりとりが恋のエネルギーになります。",
    charm:
      "あなたのまっすぐな言葉と明るさは、相手の日常まで華やかにします。一緒にいると新しい景色が見られそう、と思わせる魅力があります。",
    advice:
      "盛り上がる気持ちに、相手のペースを確かめるひと呼吸を添えてみて。ときめきに安心感が加わると、恋はもっと長く心地よく続きます。",
  },
  independent: {
    name: "自分らしさ尊重タイプ",
    title: "ふたりでも、わたしらしく。",
    icon: "☾",
    summary: "自分の時間も相手の時間も大切にできる、しなやかなあなた。",
    tags: ["自立心", "自然体", "尊重上手"],
    traits:
      "恋愛だけに偏らず、自分の好きなことや生活も大切にするタイプ。お互いを束縛せず、自然体でいられる関係に心地よさを感じます。",
    charm:
      "自分の軸を持つあなたは、相手にも自由でいる安心感を与えます。さっぱりした優しさと自分の世界を楽しむ姿が、とても魅力的です。",
    advice:
      "ひとりで過ごす心地よさも、相手を大切に思う気持ちも、どちらも伝えて大丈夫。短いひと言や小さな共有が、ふたりの距離を自然につないでくれます。",
  },
  devoted: {
    name: "まごころサポータータイプ",
    title: "あなたの優しさが、恋を包む。",
    icon: "❀",
    summary: "相手をよく見て、さりげない気づかいで愛情を伝えるあなた。",
    tags: ["思いやり", "気づかい", "一途"],
    traits:
      "相手の変化に気づき、困っているときは自然に手を差し伸べるタイプ。言葉だけでなく、日々の行動を通して愛情を伝えます。",
    charm:
      "細やかな気づかいとあたたかさが、相手にとってかけがえのない居場所になります。あなたのそばでは、誰もが大切にされていると感じられます。",
    advice:
      "相手を支えるときも、あなた自身が満たされているかを忘れずに。頼ることや「今日は甘えたい」と伝えることも、愛情を分かち合う大切な方法です。",
  },
};

const questions = [
  {
    text: "気になる人ができたとき、まずどうする？",
    answers: [
      ["まずは相手をよく知って、少しずつ距離を縮める", "steady"],
      ["気持ちに素直に、自分から話しかけてみる", "passion"],
      ["自分の時間も楽しみながら自然に関わる", "independent"],
      ["相手が喜びそうなことを考えて行動する", "devoted"],
    ],
  },
  {
    text: "理想のデートに近いのはどれ？",
    answers: [
      ["落ち着いたカフェでゆっくり話す", "steady"],
      ["行ったことのない場所へ出かける", "passion"],
      ["それぞれの希望を出し合って決める", "independent"],
      ["相手の好きな場所を一緒に楽しむ", "devoted"],
    ],
  },
  {
    text: "連絡のペースで心地よいのは？",
    answers: [
      ["毎日少しずつ、落ち着いてやりとりする", "steady"],
      ["話したいときにテンポよく盛り上がる", "passion"],
      ["お互いの予定を尊重し、無理なく連絡する", "independent"],
      ["相手の様子を気にかけてこまめに連絡する", "devoted"],
    ],
  },
  {
    text: "相手と意見が違ったら、どうしたい？",
    answers: [
      ["お互いが納得するまで穏やかに話し合う", "steady"],
      ["思ったことを率直に伝えて向き合う", "passion"],
      ["違いも個性として尊重し合う", "independent"],
      ["相手の気持ちを聞いて、歩み寄る方法を探す", "devoted"],
    ],
  },
  {
    text: "恋人にいちばん求めるものは？",
    answers: [
      ["信頼できて、安心して過ごせること", "steady"],
      ["一緒にいて心が弾むこと", "passion"],
      ["自分らしくいられること", "independent"],
      ["お互いに支え合えること", "devoted"],
    ],
  },
  {
    text: "相手が忙しそうなときは？",
    answers: [
      ["落ち着くまで待って、話せる時間をつくる", "steady"],
      ["応援のメッセージを送って元気づける", "passion"],
      ["自分の予定を楽しみながら連絡を待つ", "independent"],
      ["必要なことがないか聞いて、できることを手伝う", "devoted"],
    ],
  },
  {
    text: "うれしい愛情表現はどれ？",
    answers: [
      ["言葉と行動で、変わらず大切にしてくれる", "steady"],
      ["好きな気持ちをストレートに伝えてくれる", "passion"],
      ["ひとりの時間や考え方を尊重してくれる", "independent"],
      ["小さな変化に気づいて気づかってくれる", "devoted"],
    ],
  },
  {
    text: "ふたりの記念日はどう過ごしたい？",
    answers: [
      ["思い出の場所で、これまでを振り返る", "steady"],
      ["少し特別なお出かけで思いきり楽しむ", "passion"],
      ["決まりにこだわらず、その日の気分で過ごす", "independent"],
      ["相手が喜ぶサプライズを用意する", "devoted"],
    ],
  },
  {
    text: "恋人との理想の距離感は？",
    answers: [
      ["一緒に過ごす時間を少しずつ増やしていく", "steady"],
      ["会いたいときに会って気持ちを確かめ合う", "passion"],
      ["一緒の時間もひとりの時間も大切にする", "independent"],
      ["困ったときにすぐ支え合える距離でいる", "devoted"],
    ],
  },
  {
    text: "相手に不安な気持ちを感じたら？",
    answers: [
      ["気持ちを整理してから、落ち着いて伝える", "steady"],
      ["素直に「ちょっと寂しい」と伝えてみる", "passion"],
      ["まず自分の気持ちと向き合う時間をつくる", "independent"],
      ["相手の状況も聞きながら、ふたりで考える", "devoted"],
    ],
  },
  {
    text: "好きな人のどんな一面に惹かれやすい？",
    answers: [
      ["言葉と行動に一貫性があるところ", "steady"],
      ["夢中になれるものがあって輝いているところ", "passion"],
      ["自分の考えや世界を持っているところ", "independent"],
      ["周りの人に優しく接しているところ", "devoted"],
    ],
  },
  {
    text: "恋人にしてあげたいことは？",
    answers: [
      ["小さな約束を守って信頼を積み重ねる", "steady"],
      ["一緒に新しい体験や思い出をつくる", "passion"],
      ["相手の挑戦や好きなことを応援する", "independent"],
      ["疲れているときにそっと力になる", "devoted"],
    ],
  },
  {
    text: "恋愛で大切にしたいコミュニケーションは？",
    answers: [
      ["時間をかけて、お互いの本音を知ること", "steady"],
      ["好きやうれしいをその場で伝えること", "passion"],
      ["言わなくても分かると思わず、自由に話すこと", "independent"],
      ["相手の話をよく聞き、気持ちに寄り添うこと", "devoted"],
    ],
  },
  {
    text: "恋愛でちょっと頑張りすぎてしまうのは？",
    answers: [
      ["関係を壊さないように、我慢してしまう", "steady"],
      ["気持ちが先走って、頑張りすぎてしまう", "passion"],
      ["平気なふりをして、頼るのを後回しにする", "independent"],
      ["相手を優先して、自分を後回しにする", "devoted"],
    ],
  },
  {
    text: "これからの恋で、いちばん叶えたいことは？",
    answers: [
      ["信頼し合える関係をじっくり育てる", "steady"],
      ["お互いの「好き」を大切に楽しむ", "passion"],
      ["自然体のままで一緒にいられる", "independent"],
      ["気持ちを伝え合い、支え合っていく", "devoted"],
    ],
  },
];

const screens = {
  intro: document.querySelector("#intro-screen"),
  quiz: document.querySelector("#quiz-screen"),
  result: document.querySelector("#result-screen"),
};
const answerList = document.querySelector("#answer-list");
const questionTitle = document.querySelector("#question-title");
const questionCount = document.querySelector("#question-count");
const questionKicker = document.querySelector("#question-kicker");
const progressFill = document.querySelector("#progress-fill");
const progressPercent = document.querySelector("#progress-percent");
const progressTrack = document.querySelector("#progress-track");
const shareStatus = document.querySelector("#share-status");

let currentQuestion = 0;
let answers = [];

function showScreen(screenName) {
  Object.entries(screens).forEach(([name, screen]) => {
    screen.hidden = name !== screenName;
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const questionNumber = currentQuestion + 1;
  const percent = Math.round((questionNumber / questions.length) * 100);

  questionCount.innerHTML = `QUESTION ${String(questionNumber).padStart(2, "0")} <span>/ ${questions.length}</span>`;
  questionKicker.textContent = currentQuestion === 0 ? "まずは直感で選んでみて。" : "あなたに近いものを選んでね。";
  questionTitle.textContent = question.text;
  progressFill.style.width = `${percent}%`;
  progressPercent.textContent = `${percent}%`;
  progressTrack.setAttribute("aria-valuenow", String(questionNumber));
  answerList.replaceChildren();

  question.answers.forEach(([label, type], index) => {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "answer-option";
    option.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span></span>`;
    option.querySelector("span:last-child").textContent = label;
    option.addEventListener("click", () => selectAnswer(type));
    answerList.append(option);
  });
}

function selectAnswer(type) {
  answers[currentQuestion] = type;
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
    return;
  }
  showResult();
}

function showResult() {
  const scores = Object.fromEntries(Object.keys(types).map((type) => [type, 0]));
  answers.forEach((type) => {
    scores[type] += 1;
  });

  const resultType = Object.keys(types).reduce((winner, type) =>
    scores[type] > scores[winner] ? type : winner,
  );
  const result = types[resultType];

  document.querySelector("#result-icon").textContent = result.icon;
  document.querySelector("#result-type-name").textContent = result.name;
  document.querySelector("#result-type-number").textContent = `TYPE 0${Object.keys(types).indexOf(resultType) + 1}`;
  document.querySelector("#result-title").textContent = result.title;
  document.querySelector("#result-summary").textContent = result.summary;
  document.querySelector("#result-traits").textContent = result.traits;
  document.querySelector("#result-charm").textContent = result.charm;
  document.querySelector("#result-advice").textContent = result.advice;

  const tags = document.querySelector("#result-tags");
  tags.replaceChildren(...result.tags.map((tag) => {
    const element = document.createElement("span");
    element.className = "result-tag";
    element.textContent = tag;
    return element;
  }));
  shareStatus.textContent = "";
  showScreen("result");
}

function startDiagnosis() {
  currentQuestion = 0;
  answers = [];
  renderQuestion();
  showScreen("quiz");
}

function getShareText() {
  const typeName = document.querySelector("#result-type-name").textContent;
  const title = document.querySelector("#result-title").textContent;
  return `恋のスタイル診断の結果は「${typeName}」でした♡\n${title}\nあなたも15問で診断してみてね！`;
}

async function shareResult() {
  const shareData = { title: "恋のスタイル診断", text: getShareText(), url: window.location.href };
  if (navigator.share) {
    try {
      await navigator.share(shareData);
    } catch (error) {
      if (error.name !== "AbortError") {
        shareStatus.textContent = "シェアを開けませんでした。もう一度お試しください。";
      }
    }
    return;
  }

  try {
    await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
    shareStatus.textContent = "診断結果をコピーしました。SNSに貼り付けてシェアしてね！";
  } catch {
    const shareUrl = new URL("https://twitter.com/intent/tweet");
    shareUrl.searchParams.set("text", shareData.text);
    shareUrl.searchParams.set("url", shareData.url);
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  }
}

document.querySelector("#start-button").addEventListener("click", startDiagnosis);
document.querySelector("#back-button").addEventListener("click", () => showScreen("intro"));
document.querySelector("#retry-button").addEventListener("click", startDiagnosis);
document.querySelector("#share-button").addEventListener("click", shareResult);
