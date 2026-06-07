export const QUESTION_COUNT = 20
export const DAILY_COUNT = 10

export const ui = {
  uz: {
    sub: "O'zbekiston YHQ testlariga tayyorgarlik",
    nav: ['Bosh sahifa', 'Test ishlash', 'Natijalar', 'Xatolar tahlili'],
    tests: 'Ishlangan testlar',
    avg: "O'rtacha ball",
    chooseTopic: 'Mavzu tanlang, test savollari tayyorlanadi',
    topicMeta: '20 savol, tayyorgarlik rejimi',
    loading: 'Savollar tayyorlanmoqda...',
    question: 'Savol',
    questionSuffix: 'savol',
    prev: 'Oldingi',
    next: 'Keyingi',
    finish: 'Testni yakunlash',
    score: 'ball',
    pass: "Tabriklaymiz! Siz o'tdingiz",
    fail: "Bu safar o'tmadingiz",
    noTest: 'Test hali ishlanmadi',
    resultSub: (correct, total) => `${correct}/${total} savol to'g'ri`,
    chooseFirst: 'Bosh sahifadan mavzu tanlang',
    correct: "To'g'ri",
    wrong: "Noto'g'ri",
    time: 'Vaqt',
    newTest: 'Yangi test',
    seeMistakes: "Xatolarni ko'rish",
    mistakesTitle: 'Xatolar tahlili',
    noMistakes: "Hali xato yo'q.",
    yourAnswer: 'Sizning javobingiz',
    correctAnswer: "To'g'ri javob",
  },
  ru: {
    sub: 'Подготовка к тестам ПДД Узбекистана',
    nav: ['Главная', 'Тест', 'Результаты', 'Разбор ошибок'],
    tests: 'Пройдено тестов',
    avg: 'Средний балл',
    chooseTopic: 'Выберите тему, вопросы будут подготовлены',
    topicMeta: '20 вопросов, режим подготовки',
    loading: 'Вопросы готовятся...',
    question: 'Вопрос',
    questionSuffix: 'вопрос',
    prev: 'Назад',
    next: 'Далее',
    finish: 'Завершить тест',
    score: 'баллов',
    pass: 'Поздравляем! Вы сдали',
    fail: 'В этот раз не получилось',
    noTest: 'Тест еще не пройден',
    resultSub: (correct, total) => `${correct}/${total} вопросов правильно`,
    chooseFirst: 'Выберите тему на главной странице',
    correct: 'Правильно',
    wrong: 'Неправильно',
    time: 'Время',
    newTest: 'Новый тест',
    seeMistakes: 'Посмотреть ошибки',
    mistakesTitle: 'Разбор ошибок',
    noMistakes: 'Ошибок пока нет.',
    yourAnswer: 'Ваш ответ',
    correctAnswer: 'Правильный ответ',
  },
}

export const topicData = {
  uz: [
    { id: 'speed', name: 'Tezlik chegaralari', icon: '70', color: '#1d9e75' },
    { id: 'signs', name: "Yo'l belgilari", icon: '!', color: '#185fa5' },
    { id: 'lights', name: 'Svetofor qoidalari', icon: 'O', color: '#e24b4a' },
    { id: 'safety', name: 'Xavfsizlik qoidalari', icon: 'V', color: '#ba7517' },
    { id: 'cross', name: 'Kesishma qoidalari', icon: '+', color: '#7c3aed' },
    { id: 'pedestrians', name: 'Piyodalar', icon: 'P', color: '#0f766e' },
    { id: 'railway', name: "Temir yo'l", icon: 'T', color: '#475569' },
    { id: 'weather', name: "Tuman va yomg'ir", icon: '~', color: '#0e7490' },
  ],
  ru: [
    { id: 'speed', name: 'Скоростной режим', icon: '70', color: '#1d9e75' },
    { id: 'signs', name: 'Дорожные знаки', icon: '!', color: '#185fa5' },
    { id: 'lights', name: 'Сигналы светофора', icon: 'O', color: '#e24b4a' },
    { id: 'safety', name: 'Правила безопасности', icon: 'V', color: '#ba7517' },
    { id: 'cross', name: 'Правила перекрестков', icon: '+', color: '#7c3aed' },
    { id: 'pedestrians', name: 'Пешеходы', icon: 'P', color: '#0f766e' },
    { id: 'railway', name: 'Железнодорожный переезд', icon: 'T', color: '#475569' },
    { id: 'weather', name: 'Туман и дождь', icon: '~', color: '#0e7490' },
  ],
}

export const letters = ['A', 'B', 'C', 'D']

export const signCatalog = [
  { type: 'Ogohlantiruvchi', icon: '!', color: '#ba7517', text: "Oldinda xavf, burilish, chorraha yoki yo'l sharoiti o'zgarishi haqida ogohlantiradi." },
  { type: 'Imtiyoz', icon: '◇', color: '#185fa5', text: "Chorrahadan o'tish navbati va asosiy/ikkinchi darajali yo'lni bildiradi." },
  { type: 'Taqiqlovchi', icon: '⊘', color: '#e24b4a', text: "Kirish, quvib o'tish, tezlik, to'xtash kabi harakatlarni cheklaydi yoki taqiqlaydi." },
  { type: 'Buyuruvchi', icon: '→', color: '#1d9e75', text: "Majburiy yo'nalish, piyoda/velosiped yo'lagi kabi bajarilishi shart bo'lgan tartibni ko'rsatadi." },
  { type: "Axborot-ko'rsatkich", icon: 'i', color: '#0e7490', text: "Yo'nalish, manzil, qatnov tartibi va yo'l obyekti haqida ma'lumot beradi." },
  { type: 'Servis', icon: 'S', color: '#7c3aed', text: "Shifoxona, YPX, yoqilg'i, dam olish joyi kabi xizmat obyektlarini ko'rsatadi." },
]

export const explanations = {
  uz: {
    speed: "Tezlik yo'l sharoiti, ko'rinish va xavfsiz masofaga qarab tanlanadi.",
    signs: "Belgilar haydovchiga yo'l tartibi, xavf va cheklovlarni oldindan bildiradi.",
    lights: "Svetofor signali chorrahadagi harakatni tartibga soladi va ustuvorlikni belgilaydi.",
    safety: "Xavfsiz masofa, kamar va hushyorlik avariya xavfini kamaytiradi.",
    cross: "Chorrahada ustuvorlik va yo'l berish qoidalariga qat'iy amal qilinadi.",
    pedestrians: "Piyoda o‘tish joyida piyoda xavfsizligi birinchi o‘rinda turadi.",
    railway: "Temiryo'l kesishmasiga faqat xavfsizligiga ishonch hosil qilinganda kiriladi.",
    weather: "Yomon ob-havoda tezlik pasaytiriladi va masofa oshiriladi.",
  },
  ru: {
    speed: 'Choose speed according to road conditions, visibility, and safe distance.',
    signs: 'Road signs warn about rules, hazards, and restrictions ahead.',
    lights: 'Traffic lights regulate movement and priority at intersections.',
    safety: 'Seat belts, safe distance, and alert driving reduce crash risk.',
    cross: 'At intersections, priority and yielding rules must be followed carefully.',
    pedestrians: 'Pedestrian safety has priority at marked crossings.',
    railway: 'Enter a railway crossing only when it is clearly safe.',
    weather: 'In bad weather, reduce speed and increase following distance.',
  },
}

export const studySections = [
  {
    id: 'speed',
    icon: '70',
    title: 'Harakatlanish tezligi',
    source: 'YHQ 11-bob, 77-79-bandlar',
    summary: 'Tezlik faqat raqam emas: yo‘l, ob-havo, yuk va ko‘rinish holatiga qarab xavfsiz boshqarish talab qilinadi.',
    details: [
      'Haydovchi transport oqimi, avtomobil va yuk holati, yo‘l-ob-havo sharoiti hamda ko‘rinishni hisobga olib yurishi kerak.',
      'Xavf paydo bo‘lsa tezlik to‘liq to‘xtash mumkin bo‘lgan darajagacha kamaytiriladi yoki xavfsiz aylanib o‘tish chorasi ko‘riladi.',
      'Aholi punktlarida odatiy yuqori chegara 70 km/soat, Toshkent, Nukus va ayrim markaziy hududlarda 60 km/soat bo‘lishi mumkin.',
      'Maktab va maktabgacha ta’lim tashkilotlari atrofida tegishli belgi bo‘lsa 300 metr oralig‘ida 30 km/soat, turar joy dahalarida 20 km/soat.',
    ],
  },
  {
    id: 'lights',
    icon: '●',
    title: 'Svetofor va tartibga soluvchi',
    source: 'YHQ 7-bob, 33-38-bandlar',
    summary: 'Svetofor, reversiv svetofor va tartibga soluvchining ishoralari harakat navbatini belgilaydi.',
    details: [
      'Qizil ishora harakatni taqiqlaydi, yashil ishora ruxsat beradi, sariq ishora esa signal almashishini bildiradi.',
      'Temiryo‘l kesishmasidagi oq miltillovchi ishora harakatga ruxsat berishi mumkin, qizil miltillovchi ishora esa taqiqdir.',
      'Tartibga soluvchining oldi yoki orqa tomonidan harakat ko‘pincha taqiqlanadi; yon tomondan berilgan ishoralar bo‘yicha harakatlaniladi.',
      "Imtihonda svetofor bilan tartibga soluvchi ishorasi birga kelsa, tartibga soluvchi ko‘rsatmasi ustuvor deb qaraladi.",
    ],
  },
  {
    id: 'cross',
    icon: '+',
    title: 'Chorrahalarda harakatlanish',
    source: 'YHQ 14-16-boblar, 96-108-bandlar',
    summary: 'Chorrahalarda asosiy savol: kimga yo‘l beriladi va qaysi ishora ustuvor?',
    details: [
      'Burilayotgan haydovchi kesishayotgan yo‘lni kesib o‘tayotgan piyoda va velosipedchilarga yo‘l berishi kerak.',
      'Tirbandlik sabab ko‘ndalang yo‘nalishdagi transportga to‘sqinlik tug‘ilsa, chorrahaga kirish taqiqlanadi.',
      'Aylanma chorrahada aylanada harakatlanayotgan transport kirib kelayotgan transportga nisbatan ustunlikka ega.',
      'Teng ahamiyatli chorrahada relssiz transport haydovchisi o‘ngdan kelayotgan transportga yo‘l beradi.',
      "Chapga burilish yoki qayrilishda qarama-qarshi tomondan to‘g‘ri yoki o‘ngga ketayotgan transportga yo‘l beriladi.",
    ],
  },
]

export const templates = {
  uz: {
    speed: [
      { q: 'Aholi punktida yengil avtomobil uchun odatiy maksimal tezlik qancha?', opts: ['70 km/soat', '90 km/soat', '110 km/soat', '50 km/soat'], ans: 0 },
      { q: "Yo'l nam bo'lsa haydovchi tezlikni qanday tanlashi kerak?", opts: ["Yo'l sharoitiga mos kamaytiradi", 'Har doim oshiradi', 'Faqat signal beradi', "Tezlik o'zgarmaydi"], ans: 0 },
      { q: 'Tezlikni oshirish nimaga olib kelishi mumkin?', opts: ["Tormoz yo'li uzayishiga", "Ko'rish yaxshilanishiga", 'Masofa qisqarishiga', "Jarima bo'lmasligiga"], ans: 0 },
    ],
    signs: [
      { q: "Taqiqlovchi belgi odatda qanday shakl va rangda bo'ladi?", opts: ['Oq fonli, qizil hoshiyali doira', "Ko'k uchburchak", 'Yashil kvadrat', 'Sariq romb'], ans: 0 },
      { q: 'Ogohlantiruvchi belgilar haydovchiga nimani bildiradi?', opts: ["Oldinda xavf yoki o'zgarish borligini", "To'xtash majburiyligini", "Faqat pullik yo'lni", 'Avtomobil turi rangini'], ans: 0 },
      { q: '"Kirish taqiqlanadi" belgisi nimani anglatadi?', opts: ['Transport vositalariga kirish mumkin emas', 'Faqat piyoda yuradi', 'Tezlik oshiriladi', "To'xtash mumkin"], ans: 0 },
    ],
  },
  ru: {
    speed: [
      { q: 'Какая обычная максимальная скорость для легкового автомобиля в населенном пункте?', opts: ['70 км/ч', '90 км/ч', '110 км/ч', '50 км/ч'], ans: 0 },
      { q: 'Как водитель должен выбирать скорость на мокрой дороге?', opts: ['Снизить с учетом дорожных условий', 'Всегда увеличивать', 'Только подать сигнал', 'Скорость не меняется'], ans: 0 },
      { q: 'К чему может привести превышение скорости?', opts: ['К увеличению тормозного пути', 'К улучшению обзора', 'К сокращению дистанции', 'К отсутствию штрафа'], ans: 0 },
    ],
  },
}

export default {
  QUESTION_COUNT,
  DAILY_COUNT,
  ui,
  topicData,
  letters,
  signCatalog,
  explanations,
  studySections,
  templates,
}
