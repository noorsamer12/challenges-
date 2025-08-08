const translations = {
  en: {
    title: "🔥 Your Daily Challenge",
    button: "🎯 Show Challenge",
    toggle: "🌓 Toggle Dark Mode",
    placeholder: "Click the button to get today's challenge!",
    streak: (n) => `🔥 Streak: ${n} day(s)`,
    challenges: [
      "😊 Compliment someone today.",
      "💧 Drink 2L of water.",
      "📝 Write down 3 things you're grateful for.",
      "🚶 Walk at least 5000 steps.",
      "📵 Stay off social media for 1 hour.",
      "📖 Read 10 pages of a book.",
      "🧘 Try 5 minutes of meditation.",
      "📩 Send a positive message to a friend.",
      "💤 Sleep 8 hours tonight.",
      "🍎 Eat a healthy snack.",
      "🧹 Tidy up your workspace.",
      "🎧 Listen to your favorite music.",
      "🌳 Spend 10 minutes outside.",
      "💰 Save a small amount of money.",
      "🪞Say something nice to yourself in the mirror.",
      "🧠 Learn one new word today.",
      "🙅 Say 'no' to one unnecessary thing.",
      "🔕 Mute notifications for 30 mins.",
      "🖼 Look at old photos and smile.",
      "🤝 Help someone with something small."
    ]
  },
  ar: {
    title: "🔥 تحديك اليومي",
    button: "🎯 عرض التحدي",
    toggle: "🌓 الوضع الداكن",
    placeholder: "اضغط على الزر للحصول على تحدي اليوم!",
    streak: (n) => `🔥 سلسلة الإنجاز: ${n} يوم`,
    challenges: [
      "😊 امدح شخصًا اليوم.",
      "💧 اشرب 2 لتر من الماء.",
      "📝 اكتب 3 أشياء أنت ممتن لها.",
      "🚶 امشِ 5000 خطوة على الأقل.",
      "📵 لا تستخدم وسائل التواصل الاجتماعي لمدة ساعة.",
      "📖 اقرأ 10 صفحات من كتاب.",
      "🧘 مارس التأمل لمدة 5 دقائق.",
      "📩 أرسل رسالة إيجابية لصديق.",
      "💤 نم 8 ساعات الليلة.",
      "🍎 تناول وجبة خفيفة صحية.",
      "🧹 نظّف مكتبك.",
      "🎧 استمع لموسيقاك المفضلة.",
      "🌳 اقضِ 10 دقائق في الخارج.",
      "💰 ادخر مبلغًا صغيرًا من المال.",
      "🪞قل شيئًا جميلًا لنفسك في المرآة.",
      "🧠 تعلم كلمة جديدة اليوم.",
      "🙅 قل 'لا' لشيء غير ضروري.",
      "🔕 كتم الإشعارات لمدة 30 دقيقة.",
      "🖼 انظر إلى صور قديمة وابتسم.",
      "🤝 ساعد شخصًا في شيء بسيط."
    ]
  },
  ru: {
    title: "🔥 Твоя ежедневная задача",
    button: "🎯 Показать задачу",
    toggle: "🌓 Тёмная тема",
    placeholder: "Нажми кнопку, чтобы получить задачу дня!",
    streak: (n) => `🔥 Серия: ${n} дней`,
    challenges: [
      "😊 Сделай комплимент кому-то.",
      "💧 Выпей 2 литра воды.",
      "📝 Напиши 3 вещи, за которые ты благодарен.",
      "🚶 Пройди не менее 5000 шагов.",
      "📵 Не используй соцсети 1 час.",
      "📖 Прочти 10 страниц книги.",
      "🧘 Помедитируй 5 минут.",
      "📩 Отправь другу позитивное сообщение.",
      "💤 Спи 8 часов этой ночью.",
      "🍎 Съешь полезный перекус.",
      "🧹 Убери своё рабочее место.",
      "🎧 Послушай любимую музыку.",
      "🌳 Проведи 10 минут на улице.",
      "💰 Отложи немного денег.",
      "🪞Скажи себе что-то хорошее перед зеркалом.",
      "🧠 Выучи новое слово.",
      "🙅 Скажи 'нет' чему-то ненужному.",
      "🔕 Отключи уведомления на 30 минут.",
      "🖼 Посмотри старые фотографии и улыбнись.",
      "🤝 Помоги кому-то с мелочью."
    ]
  }
};

let currentLanguage = "en";
let currentStreak = 0;

function updateLanguage() {
  const lang = currentLanguage;
  document.getElementById("title").innerText = translations[lang].title;
  document.getElementById("show-challenge").innerText = translations[lang].button;
  document.getElementById("toggle-dark").innerText = translations[lang].toggle;
  document.getElementById("challenge-text").innerText = translations[lang].placeholder;
  document.body.dir = lang === "ar" ? "rtl" : "ltr";
}

function getRandomChallenge() {
  const list = translations[currentLanguage].challenges;
  return list[Math.floor(Math.random() * list.length)];
}

function showChallenge() {
  const challengeText = getRandomChallenge();
  document.getElementById("challenge-text").innerText = challengeText;
  currentStreak++;
  document.getElementById("streak").innerText = translations[currentLanguage].streak(currentStreak);
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

document.getElementById("show-challenge").addEventListener("click", showChallenge);
document.getElementById("toggle-dark").addEventListener("click", toggleDarkMode);
document.getElementById("language-selector").addEventListener("change", (e) => {
  currentLanguage = e.target.value;
  updateLanguage();
  currentStreak = 0;
  document.getElementById("streak").innerText = "";
});

updateLanguage();