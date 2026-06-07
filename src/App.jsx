import { useCallback, useEffect, useMemo, useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'
import TestView from './components/TestView.jsx'
import ResultsView from './components/ResultsView.jsx'
import AnalysisView from './components/AnalysisView.jsx'
import { saveStateDebounced, loadState } from './utils/storage'

const QUESTION_COUNT = 20
const DAILY_COUNT = 10
const STORAGE_KEY = 'prava-test-state'

const ui = {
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

const topicData = {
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

const templates = {
  uz: {
    speed: [
      { q: 'Aholi punktida yengil avtomobil uchun odatiy maksimal tezlik qancha?', opts: ['70 km/soat', '90 km/soat', '110 km/soat', '50 km/soat'], ans: 0 },
      { q: "Yo'l nam bo'lsa haydovchi tezlikni qanday tanlashi kerak?", opts: ["Yo'l sharoitiga mos kamaytiradi", 'Har doim oshiradi', 'Faqat signal beradi', "Tezlik o'zgarmaydi"], ans: 0 },
      { q: 'Tezlikni oshirish nimaga olib kelishi mumkin?', opts: ["Tormoz yo'li uzayishiga", "Ko'rish yaxshilanishiga", 'Masofa qisqarishiga', "Jarima bo'lmasligiga"], ans: 0 },
      { q: "Qachon tezlikni pasaytirish zarur?", opts: ["Ko'rish yomon bo'lsa", "Hech qachon", "Faqat to'xtashda", "Faqat tun"], ans: 0 },
      { q: 'Tezlikni oshirish xavfini kamaytirish uchun nima qilish kerak?', opts: ['Xavfsiz masofani saqlash', 'Radio ovozini oshirish', 'Farani o‘chirish', 'Orqaga qarash'], ans: 0 },
      { q: 'Qaysi vaziyatda tezlikni kamaytirish eng muhim?', opts: ['Yomg‘ir yoki tun sharoitida', 'Yo‘l keng bo‘lsa', 'Yo‘l toza bo‘lsa', 'Yengil avtomobil bo‘lsa'], ans: 0 },
    ],
    signs: [
      { q: "Taqiqlovchi belgi odatda qanday shakl va rangda bo'ladi?", opts: ['Oq fonli, qizil hoshiyali doira', "Ko'k uchburchak", 'Yashil kvadrat', 'Sariq romb'], ans: 0 },
      { q: 'Ogohlantiruvchi belgilar haydovchiga nimani bildiradi?', opts: ["Oldinda xavf yoki o'zgarish borligini", "To'xtash majburiyligini", "Faqat pullik yo'lni", 'Avtomobil turi rangini'], ans: 0 },
      { q: '"Kirish taqiqlanadi" belgisi nimani anglatadi?', opts: ['Transport vositalariga kirish mumkin emas', 'Faqat piyoda yuradi', 'Tezlik oshiriladi', "To'xtash mumkin"], ans: 0 },
      { q: 'Imtiyoz belgisi nima bildiradi?', opts: ['Yo‘l berish tartibini aniqlaydi', 'Tezlikni oshiradi', 'To‘xtashni taqiqlaydi', 'Faqat piyodalar uchun'], ans: 0 },
      { q: 'Axborot belgisi asosan qaysi maqsadda ishlatiladi?', opts: ['Yo‘l va manzil haqida ma’lumot berish', 'To‘xtashni talab qilish', 'Signal berish', 'Yoqilg‘i sotish'], ans: 0 },
      { q: 'Taqiqlovchi belgi ko‘rsatilganda nima qilish kerak?', opts: ['Belgida ko‘rsatilgan harakatni bajarish yoki to‘xtash', 'E’tiborsiz qoldirish', 'Orqaga qaytish', 'Farani o‘chirish'], ans: 0 },
    ],
    lights: [
      { q: 'Qizil chiroq yonib turganda haydovchi nima qiladi?', opts: ["To'xtaydi", "Sekinlab o'tadi", 'Chapga buriladi', "Signal berib o'tadi"], ans: 0 },
      { q: 'Sariq chiroq nimani bildiradi?', opts: ["Signal almashishini va ehtiyot bo'lishni", 'Har doim yurishni', 'Tezlik oshirishni', 'Faqat orqaga yurishni'], ans: 0 },
      { q: 'Yashil chiroqda harakatlanishdan oldin nima tekshiriladi?', opts: ['Chorraha xavfsizligi', 'Radio ovozi', 'Telefon quvvati', "Yonilg'i rangi"], ans: 0 },
      { q: 'Svetoforning samarali ishlashi nimani anglatadi?', opts: ['Harakat tartibi aniq', 'Hammasi ruxsat', 'Faqat piyodalar qatnovi', 'Yo‘l yopilgan'], ans: 0 },
      { q: 'Agar svetofor ishi bilan tartibga soluvchi bir xil paytda ko‘rsatma bersa, kimga ergashasiz?', opts: ['Tartibga soluvchiga', 'Svetoforga', 'Yo‘l belgisiga', 'Hech kimga'], ans: 0 },
      { q: 'Svetoforda oq miltillovchi chiroq nimani bildiradi?', opts: ['Maxsus holatlarda ruxsat', 'Doimiy to‘xtash', 'Tezlik oshirish', 'Signal berish'], ans: 0 },
    ],
    safety: [
      { q: 'Xavfsizlik kamari kimlar uchun muhim?', opts: ["Haydovchi va yo'lovchilar uchun", 'Faqat haydovchi uchun', "Faqat orqa o'rindiq uchun", 'Faqat shahar tashqarisida'], ans: 0 },
      { q: 'Masofa qanday tanlanadi?', opts: ["To'xtashga yetadigan xavfsiz masofa", 'Har doim 1 metr', 'Faqat 10 metr', 'Mashina rangiga qarab'], ans: 0 },
      { q: 'Charchagan haydovchi nima qilishi kerak?', opts: ['Dam olishi kerak', 'Tezroq haydashi kerak', 'Musiqa balandlatadi', "Farani o'chiradi"], ans: 0 },
      { q: 'YEngil avtomobilda xavfsizlikni oshirish uchun nima qilish kerak?', opts: ['Kamarni taqish', 'Telefonni qo‘lga olish', 'Tezlikni oshirish', 'To‘xtab turing'], ans: 0 },
      { q: 'Bolalarni avtomobilga qanday joylashtirish kerak?', opts: ['Maxsus bolalar o‘rindig‘ida', 'Orqa oynada', 'Mashinada o‘tirgan holda', 'Polga qo‘yish'], ans: 0 },
      { q: 'Aksil holatda nima qilish kerak — faralar ishdan chiqqanda?', opts: ['Tezlikni kamaytirish va to‘xtashga tayyor bo‘lish', 'Tezlikni oshirish', 'Aloqa uzish', 'Telefonni o‘chirish'], ans: 0 },
    ],
    cross: [
      { q: "Teng ahamiyatli chorrahada o'ng tomondan kelayotgan transportga nima qilinadi?", opts: ["Yo'l beriladi", 'Signal beriladi', 'Tezlik oshiriladi', "E'tibor qilinmaydi"], ans: 0 },
      { q: 'Chorrahaga kirishdan oldin haydovchi nimani baholaydi?', opts: ["Yo'l holati va ustuvorlikni", 'Faqat avtomobil rangini', 'Faqat ob-havoni', 'Faqat oynani'], ans: 0 },
      { q: "Chapga burilishda qarama-qarshi yo'nalishdagi transport bo'lsa nima qilinadi?", opts: ["Yo'l beriladi", "Majburiy o'tiladi", 'Signal bosiladi', 'Orqaga yuriladi'], ans: 0 },
      { q: 'Aylanma chorrahada kimga yo‘l beriladi?', opts: ['Aylanada harakatlanayotgan transportga', 'Yangi kirayotgan transportga', 'Piyodaga', 'Velosipedchiga'], ans: 0 },
      { q: 'Chorrahada tirbandlik bo‘lsa nima qilish kerak?', opts: ['Chorrahaga kirmaslik', 'Siz kirishingiz kerak', 'Signal berish', 'Orqaga qaytish'], ans: 0 },
      { q: 'Chap burilishda ustuvorlikni kim belgilaydi?', opts: ['Qoidalar va uchrashuv sharoiti', 'Faqat faralar', 'Faqat belgi', 'Faqat haydovchi istagi'], ans: 0 },
    ],
    pedestrians: [
      { q: "Piyodalar o'tish joyiga kirgan piyodaga haydovchi nima qiladi?", opts: ["Yo'l beradi", 'Signal beradi', "Tez o'tadi", "To'xtamaydi"], ans: 0 },
      { q: 'Maktab yaqinida haydovchi qanday harakat qiladi?', opts: ["Tezlikni pasaytirib, ehtiyotkor bo'ladi", 'Tezlikni oshiradi', 'Signalni uzmaydi', "Chiroqni o'chiradi"], ans: 0 },
      { q: "Piyodalar o'tish joyida to'xtab turish mumkinmi?", opts: ['Mumkin emas', '5 daqiqa mumkin', 'Faqat tunda mumkin', "Avariya chirog'i bilan mumkin"], ans: 0 },
      { q: 'Agar piyoda zebra ustida bo‘lsa, haydovchi nima qilishi kerak?', opts: ['To‘xtash va o‘tkazish', 'Orqaga qaytish', 'Tezlikni oshirish', 'Signal berish'], ans: 0 },
      { q: 'Ko‘zi ojiz piyodani qanday aniqlash mumkin?', opts: ['Oq tayoq yoki xassa ishora', 'Faqat kiyimi bilan', 'Faqat kechasi', 'Faqat mashinada'], ans: 0 },
      { q: 'Piyodaning yo‘lga chiqishi oldidan nima qilish kerak?', opts: ['Tezlikni kamaytirish yoki to‘xtash', 'Farani o‘chirish', 'Orqaga qarash', 'Tezlikni oshirish'], ans: 0 },
    ],
    railway: [
      { q: "Shlagbaum tushayotgan bo'lsa haydovchi nima qiladi?", opts: ["To'xtaydi", "Aylanib o'tadi", 'Tezlik oshiradi', "Signal berib o'tadi"], ans: 0 },
      { q: "Temiryo'l kesishmasiga kirishdan oldin nima tekshiriladi?", opts: ['Poyezd yaqinlashmayotgani', 'Radio ishlashi', "Yo'lovchi soni", "G'ildirak rangi"], ans: 0 },
      { q: "Kesishmada to'xtab qolish xavfi bo'lsa nima qilish kerak?", opts: ['Kesishmaga kirmaslik kerak', 'Baribir kirish kerak', 'Signalni bosish kerak', "Farani o'chirish kerak"], ans: 0 },
      { q: 'Agar shlagbaum ishlamasa, nima qilish kerak?', opts: ['To‘xtab tekshirish va tartibga soluvchiga rioya qilish', 'O‘tib ketish', 'Yorug‘likni yoqish', 'Tezlikni oshirish'], ans: 0 },
      { q: 'Temiryo‘l kesishmasida turib qolish xavfi bo‘lsa, haydovchi nima qilishi kerak?', opts: ['Kesishmaga kirmaslik', 'Turar joyga kirmaslik', 'Signal berish', 'Dumaloq yurish'], ans: 0 },
      { q: 'Shlagbaum yopilganida svetofordan qat’i nazar nima qilish kerak?', opts: ['Kesishmaga kirilmaydi', 'O‘tib ketish mumkin', 'Orqaga qaytish', 'Signal berish'], ans: 0 },
    ],
    weather: [
      { q: 'Tumanli havoda haydovchi nima qiladi?', opts: ["Tezlikni kamaytiradi va chiroqlarni to'g'ri ishlatadi", 'Tezlikni oshiradi', 'Masofani qisqartiradi', 'Oynani yopadi'], ans: 0 },
      { q: "Yomg'irda tormoz yo'li qanday o'zgaradi?", opts: ['Uzayadi', 'Qisqaradi', "O'zgarmaydi", 'Faqat yozda uzayadi'], ans: 0 },
      { q: "Sirpanchiq yo'lda keskin tormoz berish nimaga olib keladi?", opts: ["Boshqaruv yo'qolishiga", "Tezroq to'xtashga har doim", "Yo'l kengayishiga", "Yonilg'i ko'payishiga"], ans: 0 },
      { q: 'Yomg‘irda qanday yoritishdan foydalanish kerak?', opts: ['Yaqqol ko‘rinish uchun yaqinni hamda to‘g‘ri chiroqni', 'Faqat uzoqni', 'Hech qaysi birini', 'Faqat avariyani'], ans: 0 },
      { q: 'Agar yo‘l muz bo‘lsa, qanday harakat qilish kerak?', opts: ['Tezlikni kamaytirish va boshqaruvni egallab turish', 'Tezlikni oshirish', 'Orqaga ketish', 'O‘tkazib yuborish'], ans: 0 },
      { q: 'Kuchsiz ko‘rinish sharoitida nima qilish kerak?', opts: ['Yorug‘likni oshirish va masofani oshirish', 'Hech narsa', 'Tezlikni oshirish', 'Orqaga qaytish'], ans: 0 },
    ],
  },
  ru: {
    speed: [
      { q: 'Какая обычная максимальная скорость для легкового автомобиля в населенном пункте?', opts: ['70 км/ч', '90 км/ч', '110 км/ч', '50 км/ч'], ans: 0 },
      { q: 'Как водитель должен выбирать скорость на мокрой дороге?', opts: ['Снизить с учетом дорожных условий', 'Всегда увеличивать', 'Только подать сигнал', 'Скорость не меняется'], ans: 0 },
      { q: 'К чему может привести превышение скорости?', opts: ['К увеличению тормозного пути', 'К улучшению обзора', 'К сокращению дистанции', 'К отсутствию штрафа'], ans: 0 },
      { q: 'Когда следует снизить скорость при движении?', opts: ['При плохой видимости', 'Когда дорога прямая', 'Только на шоссе', 'Никогда'], ans: 0 },
      { q: 'Какая мера уменьшает риск при высокой скорости?', opts: ['Увеличить дистанцию', 'Включить дальний свет', 'Остановиться посреди дороги', 'Отключить ремень'], ans: 0 },
      { q: 'Что увеличивается при повышении скорости?', opts: ['Тормозной путь', 'Комфорт пассажиров', 'Экономия топлива', 'Видимость'], ans: 0 },
    ],
    signs: [
      { q: 'Как обычно выглядит запрещающий знак?', opts: ['Белый круг с красной каймой', 'Синий треугольник', 'Зеленый квадрат', 'Желтый ромб'], ans: 0 },
      { q: 'О чем предупреждающие знаки сообщают водителю?', opts: ['О возможной опасности или изменении впереди', 'О полной остановке всегда', 'Только о платной дороге', 'О цвете автомобиля'], ans: 0 },
      { q: 'Что означает знак "Въезд запрещен"?', opts: ['Въезд транспортных средств запрещен', 'Только движение пешеходов', 'Нужно увеличить скорость', 'Остановка разрешена'], ans: 0 },
      { q: 'Запрещающий знак обычно означает:', opts: ['Запрет на определенное действие', 'Информацию о маршруте', 'Место стоянки', 'Сервис'], ans: 0 },
      { q: 'Знак приоритетности указывает на:', opts: ['Право проезда', 'Запрет поворота', 'Место для пешеходов', 'Ограничение скорости'], ans: 0 },
      { q: 'Информационный знак обычно имеет какой цвет?', opts: ['Синий/зеленый', 'Красный', 'Черный', 'Оранжевый'], ans: 0 },
    ],
    lights: [
      { q: 'Что делает водитель при красном сигнале светофора?', opts: ['Останавливается', 'Медленно проезжает', 'Поворачивает налево', 'Проезжает с сигналом'], ans: 0 },
      { q: 'Что означает желтый сигнал светофора?', opts: ['Смена сигнала и необходимость быть внимательным', 'Всегда можно ехать', 'Нужно увеличить скорость', 'Можно ехать только назад'], ans: 0 },
      { q: 'Что нужно проверить перед движением на зеленый сигнал?', opts: ['Безопасность перекрестка', 'Громкость радио', 'Заряд телефона', 'Цвет топлива'], ans: 0 },
      { q: 'Если светофор мигает желтым, это значит:', opts: ['Двигаться с осторожностью', 'Можно ехать быстрее', 'Остановиться обязательно', 'Поворачивать запрещено'], ans: 0 },
      { q: 'Приоритет отдаётся кому, если регулировщик показывает жест?', opts: ['Регулировщику', 'Светофору', 'Пешеходам', 'Знакам'], ans: 0 },
      { q: 'Зелёный мигающий сигнал означает:', opts: ['Завершение фазы и запрет ускоряться', 'Разрешение проехать без проверки', 'Ускорить движение', 'Остановиться'], ans: 0 },
    ],
    safety: [
      { q: 'Для кого важен ремень безопасности?', opts: ['Для водителя и пассажиров', 'Только для водителя', 'Только на заднем сиденье', 'Только за городом'], ans: 0 },
      { q: 'Как выбирается безопасная дистанция?', opts: ['Так, чтобы хватило места для остановки', 'Всегда 1 метр', 'Только 10 метров', 'По цвету машины'], ans: 0 },
      { q: 'Что должен сделать уставший водитель?', opts: ['Отдохнуть', 'Ехать быстрее', 'Включить музыку громче', 'Выключить фары'], ans: 0 },
      { q: 'Что снижает риск аварии ночью?', opts: ['Использование фар по назначению', 'Езда с выключенными фарами', 'Открытые окна', 'Громкая музыка'], ans: 0 },
      { q: 'Как правильно перевозить детей?', opts: ['В детских креслах', 'На коленях', 'Стоя в салоне', 'Без ремней'], ans: 0 },
      { q: 'Что важно перед дальним путешествием?', opts: ['Проверить техсостояние машины', 'Оставить багаж не закреплённым', 'Ехать без отдыха', 'Отключить ремни'], ans: 0 },
    ],
    cross: [
      { q: 'Что делать на равнозначном перекрестке с транспортом справа?', opts: ['Уступить дорогу', 'Подать сигнал', 'Увеличить скорость', 'Не обращать внимания'], ans: 0 },
      { q: 'Что водитель оценивает перед въездом на перекресток?', opts: ['Обстановку и приоритет', 'Только цвет автомобиля', 'Только погоду', 'Только зеркало'], ans: 0 },
      { q: 'Что делать при повороте налево, если есть встречный транспорт?', opts: ['Уступить дорогу', 'Обязательно проехать', 'Нажать сигнал', 'Двигаться назад'], ans: 0 },
      { q: 'На круговом движении преимущество имеет:', opts: ['Транспорт в круге', 'Тот, кто въезжает', 'Пешеходы', 'Велосипедисты'], ans: 0 },
      { q: 'Перед поворотом необходимо:', opts: ['Подать сигнал и оценить обстановку', 'Ни чего не делать', 'Включить аварийку', 'Мигать фарами'], ans: 0 },
      { q: 'Если знак приоритета отсутствует, кто имеет преимущество?', opts: ['Правила общего движения', 'Тот, кто быстрее', 'Тот, кто громче сигналит', 'Тот, кто сзади'], ans: 0 },
    ],
    pedestrians: [
      { q: 'Что делает водитель, если пешеход вышел на переход?', opts: ['Уступает дорогу', 'Подает сигнал', 'Быстро проезжает', 'Не останавливается'], ans: 0 },
      { q: 'Как нужно ехать рядом со школой?', opts: ['Снизить скорость и быть внимательным', 'Увеличить скорость', 'Постоянно сигналить', 'Выключить свет'], ans: 0 },
      { q: 'Можно ли стоять на пешеходном переходе?', opts: ['Нельзя', 'Можно 5 минут', 'Можно только ночью', 'Можно с аварийкой'], ans: 0 },
      { q: 'Пешеход с белой тростью означает:', opts: ['Нужен приоритет и помощь', 'Он опасен', 'Он должен уходить', 'Игнорировать его'], ans: 0 },
      { q: 'Переход на зелёный для пешеходов означает:', opts: ['Можно переходить если безопасно', 'Всегда можно бежать', 'Нельзя переходить', 'Только в темноте'], ans: 0 },
      { q: 'Если пешеход уже в переходе, водитель должен:', opts: ['Уступить дорогу', 'Подать сигнал и проехать', 'Ускориться', 'Остановиться только ночью'], ans: 0 },
    ],
    railway: [
      { q: 'Что делать, если шлагбаум опускается?', opts: ['Остановиться', 'Объехать', 'Увеличить скорость', 'Проехать с сигналом'], ans: 0 },
      { q: 'Что нужно проверить перед железнодорожным переездом?', opts: ['Не приближается ли поезд', 'Работает ли радио', 'Количество пассажиров', 'Цвет колес'], ans: 0 },
      { q: 'Что делать, если есть риск остановиться на переезде?', opts: ['Не въезжать на переезд', 'Все равно въехать', 'Нажать сигнал', 'Выключить фары'], ans: 0 },
      { q: 'Нельзя въезжать на переезд если:', opts: ['Может возникнуть пробка', 'Чистая погода', 'Нет поездов', 'Светофор работает'], ans: 0 },
      { q: 'Если шлагбаум не работает, но есть регулировщик, кому следовать?', opts: ['Регулировщику', 'Шлагбауму', 'Светофору', 'Знакам'], ans: 0 },
      { q: 'Перед переездом водитель должен:', opts: ['Убедиться в безопасности и при необходимости остановиться', 'Подать сигнал и ехать', 'Остановиться всегда', 'Проверить радио'], ans: 0 },
    ],
    weather: [
      { q: 'Что делает водитель в тумане?', opts: ['Снижает скорость и правильно использует свет', 'Увеличивает скорость', 'Сокращает дистанцию', 'Закрывает окно'], ans: 0 },
      { q: 'Как меняется тормозной путь во время дождя?', opts: ['Увеличивается', 'Сокращается', 'Не меняется', 'Увеличивается только летом'], ans: 0 },
      { q: 'К чему может привести резкое торможение на скользкой дороге?', opts: ['К потере управления', 'Всегда к быстрой остановке', 'К расширению дороги', 'К увеличению топлива'], ans: 0 },
      { q: 'Во время сильного дождя следует:', opts: ['Уменьшить скорость и увеличить дистанцию', 'Ехать быстрее', 'Ближний свет отключить', 'Держаться слева всегда'], ans: 0 },
      { q: 'На льду тормозной путь:', opts: ['Значительно увеличен', 'Меньше обычного', 'Не изменяется', 'Всегда равен нулю'], ans: 0 },
      { q: 'При видимости меньше 50 м водитель должен:', opts: ['Ехать очень медленно и при необходимости остановиться', 'Не менять скорость', 'Ехать с дальним светом', 'Игнорировать обстановку'], ans: 0 },
    ],
  },
}

const letters = ['A', 'B', 'C', 'D']

const signCatalog = [
  { type: 'Ogohlantiruvchi', icon: '!', color: '#ba7517', text: "Oldinda xavf, burilish, chorraha yoki yo'l sharoiti o'zgarishi haqida ogohlantiradi." },
  { type: 'Imtiyoz', icon: '◇', color: '#185fa5', text: "Chorrahadan o'tish navbati va asosiy/ikkinchi darajali yo'lni bildiradi." },
  { type: 'Taqiqlovchi', icon: '⊘', color: '#e24b4a', text: "Kirish, quvib o'tish, tezlik, to'xtash kabi harakatlarni cheklaydi yoki taqiqlaydi." },
  { type: 'Buyuruvchi', icon: '→', color: '#1d9e75', text: "Majburiy yo'nalish, piyoda/velosiped yo'lagi kabi bajarilishi shart bo'lgan tartibni ko'rsatadi." },
  { type: "Axborot-ko'rsatkich", icon: 'i', color: '#0e7490', text: "Yo'nalish, manzil, qatnov tartibi va yo'l obyekti haqida ma'lumot beradi." },
  { type: 'Servis', icon: 'S', color: '#7c3aed', text: "Shifoxona, YPX, yoqilg'i, dam olish joyi kabi xizmat obyektlarini ko'rsatadi." },
]

const explanations = {
  uz: {
    speed: "Tezlik yo'l sharoiti, ko'rinish va xavfsiz masofaga qarab tanlanadi.",
    signs: "Belgilar haydovchiga yo'l tartibi, xavf va cheklovlarni oldindan bildiradi.",
    lights: "Svetofor signali chorrahadagi harakatni tartibga soladi va ustuvorlikni belgilaydi.",
    safety: "Xavfsiz masofa, kamar va hushyorlik avariya xavfini kamaytiradi.",
    cross: "Chorrahada ustuvorlik va yo'l berish qoidalariga qat'iy amal qilinadi.",
    pedestrians: "Piyodalar o'tish joyida piyoda xavfsizligi birinchi o'rinda turadi.",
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

const studySections = [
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
      'Imtihonda svetofor bilan tartibga soluvchi ishorasi birga kelsa, tartibga soluvchi ko‘rsatmasi ustuvor deb qaraladi.',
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
      'Chapga burilish yoki qayrilishda qarama-qarshi tomondan to‘g‘ri yoki o‘ngga ketayotgan transportga yo‘l beriladi.',
    ],
  },
  {
    id: 'pedestrians',
    icon: 'P',
    title: 'Piyodalar va bekatlar',
    source: 'YHQ 17-bob, 109-115-bandlar',
    summary: 'Piyoda o‘tish joylarida haydovchi tezlikni kamaytirish yoki to‘xtashga tayyor bo‘lishi shart.',
    details: [
      'Tartibga solinmagan piyodalar o‘tish joyiga yaqinlashganda piyodani o‘tkazish uchun tezlik kamaytiriladi yoki to‘xtaladi.',
      'Qo‘shni tasmadagi mashina piyoda o‘tish joyi oldida sekinlasa yoki to‘xtasa, oldida piyoda yo‘qligiga ishonmasdan o‘tish mumkin emas.',
      'Yashil signal yonsa ham piyoda qatnov qismini tugallab o‘tishi uchun imkon beriladi.',
      'Piyodalar o‘tish joyidan keyin tirbandlik bo‘lsa va zebra ustida to‘xtab qolish xavfi bo‘lsa, o‘tish joyiga kirilmaydi.',
      'Oq hassa bilan ishora qilayotgan ko‘zi ojiz piyoda har qanday holatda o‘tkazib yuboriladi.',
    ],
  },
  {
    id: 'safety',
    icon: 'V',
    title: 'Xavfsizlik qoidalari',
    source: 'YHQ 8-bob, 39-45-bandlar',
    summary: 'Xavfsizlik kamari, atrofni nazorat qilish va xavfsiz masofa harakat xavfsizligini ta’minlaydi.',
    details: [
      'Xavfsizlik kamarini har bir yo‘lovchi va haydovchi yo‘lga chiqishdan oldin taqishi kerak.',
      'Xavfsiz masofa har ikki tomonning reaksiyasi va yo‘l sharoitini hisobga olib saqlanadi.',
      'Kuzatuv, yo‘l belgilarini kuzatish va harakat tezligini moslash xavfli vaziyatlarni kamaytiradi.',
      'Bolalarni maxsus bolalar o‘rindig‘iga joylashtirish va ularni to‘g‘ri bog‘lash majburiy hisoblanadi.',
    ],
  },
  {
    id: 'weather',
    icon: '~',
    title: 'Tuman va yomg‘ir',
    source: 'YHQ 9-bob, 46-52-bandlar',
    summary: 'Yomon ob-havoda tezlikni kamaytirish, masofani oshirish va yorug‘likni to‘g‘ri ishlatish muhim.',
    details: [
      'Tuman yoki yomg‘ir paytida yaqinlikni va to‘xtash masofasini oshirish kerak.',
      'Faralarni to‘g‘ri yo‘naltirish va kerakli yoritishni tanlash ko‘rinishga yordam beradi.',
      'Suyultirilgan yoki sirpanchiq yo‘llarda keskin tormozlashdan qochish va sekinlashib o‘tish zarur.',
      'Masofani saqlash va old tomondagi harakatni e’tibordan chetda qoldirmaslik xatarni kamaytiradi.',
    ],
  },
  {
    id: 'railway',
    icon: 'T',
    title: 'Temiryo‘l kesishmalari',
    source: 'YHQ 18-bob, 116-120-bandlar',
    summary: 'Temiryo‘l kesishmasida asosiy qoida: poyezd xavfi bo‘lsa, kesishmaga kirilmaydi.',
    details: [
      'Shlagbaum yopiq yoki yopila boshlagan bo‘lsa, svetofordan qat’i nazar kesishmaga kirish taqiqlanadi.',
      'Svetoforning taqiqlovchi ishorasida yoki navbatchining taqiqlovchi ishorasida harakatlanish mumkin emas.',
      'Kesishmadan keyin tirbandlik bo‘lsa yoki ko‘rinish masofasida poyezd yaqinlashsa, kesishmaga kirilmaydi.',
      'Taqiqlangan holatda to‘xtash chizig‘i yoki belgi oldida, ular bo‘lmasa shlagbaumdan kamida 5 metr, shlagbaum bo‘lmasa birinchi izdan kamida 10 metr oldin to‘xtaladi.',
      'Kesishmada majburan to‘xtab qolinsa, odamlar tushiriladi, kesishma bo‘shatiladi va poyezdga xavf ishorasi beriladi.',
    ],
  },
  {
    id: 'signs',
    icon: '!',
    title: 'Yo‘l belgilari va chiziqlar',
    source: 'YHQ 1-2-ilovalar',
    summary: 'Belgilar ogohlantirish, imtiyoz, taqiq, buyruq, axborot va servis ma’nolarini beradi.',
    details: [
      'Ogohlantiruvchi belgilar haydovchini oldindagi xavf yoki sharoit o‘zgarishi haqida oldindan xabardor qiladi.',
      'Imtiyoz belgilari chorrahadan o‘tish navbatini aniqlashda eng muhim belgilar hisoblanadi.',
      'Taqiqlovchi belgilar ma’lum harakatni, tezlikni, kirishni yoki to‘xtashni cheklaydi.',
      'Yotiq chiziqlar qatnov qismidagi yo‘nalish, to‘xtash joyi, piyoda o‘tish joyi va tasmalar tartibini bildiradi.',
      'Maktab oldidagi oq-qizil yo‘l chizig‘i bolalar qatnovi bilan bog‘liq piyoda o‘tish joyini eslatadi.',
    ],
  },
]

function shuffleItems(items) {
  const next = [...items]
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[next[index], next[swapIndex]] = [next[swapIndex], next[index]]
  }
  return next
}

function buildQuestions(lang, topic) {
  const source = templates[lang][topic.id]
  return Array.from({ length: QUESTION_COUNT }, (_, index) => {
    const base = source[index % source.length]
    const mixedOptions = shuffleItems(base.opts.map((option, optionIndex) => ({ option, optionIndex })))
    return {
      ...base,
      id: `${lang}-${topic.id}-${index}`,
      topic: topic.name,
      q: index < source.length ? base.q : `${topic.name}: ${base.q}`,
      opts: mixedOptions.map((item) => item.option),
      ans: mixedOptions.findIndex((item) => item.optionIndex === base.ans),
      explanation: explanations[lang][topic.id],
    }
  }).sort(() => Math.random() - 0.5)
}

function buildMixedQuestions(lang, topics, count) {
  return shuffleItems(topics.flatMap((topic) => buildQuestions(lang, topic))).slice(0, count)
}

function App() {
  const savedState = useMemo(() => loadState(STORAGE_KEY), [])
  const [lang, setLang] = useState('uz')
  const [page, setPage] = useState('home')
  const [theme, setTheme] = useState(savedState.theme || 'light')
  const [activeStudy, setActiveStudy] = useState(studySections[0].id)
  const [loading, setLoading] = useState(false)
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [current, setCurrent] = useState(0)
  const [done, setDone] = useState(false)
  const [testMode, setTestMode] = useState('practice')
  const [searchTerm, setSearchTerm] = useState('')
  const [timeLeft, setTimeLeft] = useState(QUESTION_COUNT * 60)
  const [testsCount, setTestsCount] = useState(savedState.testsCount || 0)
  const [scores, setScores] = useState(savedState.scores || [])
  const [topicProgress, setTopicProgress] = useState(savedState.topicProgress || {})
  const [attempts, setAttempts] = useState(savedState.attempts || {})
  const [mistakeLog, setMistakeLog] = useState(savedState.mistakeLog || [])
  const [bookmarks, setBookmarks] = useState(savedState.bookmarks || [])
  const [resultHistory, setResultHistory] = useState(savedState.resultHistory || [])

  const t = ui[lang]
  const topics = topicData[lang]

  const correctCount = useMemo(
    () => questions.filter((question, index) => answers[index] === question.ans).length,
    [answers, questions],
  )
  const wrongCount = done ? questions.length - correctCount : 0
  const percent = questions.length ? Math.round((correctCount / questions.length) * 100) : 0
  const average = scores.length ? Math.round(scores.reduce((sum, item) => sum + item, 0) / scores.length) : null
  const passPercent = testMode === 'exam' ? 90 : 70
  const weakTopics = useMemo(() => {
    const counts = mistakeLog.reduce((acc, item) => ({ ...acc, [item.topic]: (acc[item.topic] || 0) + 1 }), {})
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3)
  }, [mistakeLog])
  const searchResults = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return []
    return [
      ...studySections.map((item) => ({ kind: 'Qoida', title: item.title, text: item.summary, id: item.id })),
      ...signCatalog.map((item) => ({ kind: 'Belgi', title: item.type, text: item.text, id: item.type })),
    ].filter((item) => `${item.title} ${item.text}`.toLowerCase().includes(term))
  }, [searchTerm])
  const mistakes = questions
    .map((question, index) => ({ question, index, answer: answers[index] }))
    .filter((item) => item.answer !== null && item.answer !== item.question.ans)

  const finishTest = useCallback(() => {
    if (!questions.length || done) return
    setDone(true)
    setPage('results')
    setTestsCount((value) => value + 1)
    setScores((prev) => [...prev, percent])
    setTopicProgress((prev) => ({
      ...prev,
      [selectedTopic.id]: Math.max(prev[selectedTopic.id] || 0, percent),
    }))
    setAttempts((prev) => ({
      ...prev,
      [selectedTopic.id]: (prev[selectedTopic.id] || 0) + 1,
    }))
    setMistakeLog((prev) => [
      ...questions
        .map((question, index) => ({ question, answer: answers[index] }))
        .filter((item) => item.answer !== item.question.ans)
        .map(({ question, answer }) => ({
          id: `${question.id}-${Date.now()}`,
          topic: question.topic,
          question: question.q,
          yourAnswer: answer === null ? null : question.opts[answer],
          correctAnswer: question.opts[question.ans],
          explanation: question.explanation,
        })),
      ...prev,
    ].slice(0, 30))
    setResultHistory((prev) => [
      {
        id: `${Date.now()}`,
        topic: selectedTopic.name,
        mode: testMode,
        percent,
        correct: correctCount,
        total: questions.length,
        date: new Date().toLocaleDateString('uz-UZ'),
      },
      ...prev,
    ].slice(0, 10))
  }, [answers, correctCount, done, percent, questions, selectedTopic, testMode])

  function changeLang(nextLang) {
    setLang(nextLang)
    if (!selectedTopic || !questions.length) return

    const translatedTopic = topicData[nextLang].find((topic) => topic.id === selectedTopic.id)
    setSelectedTopic(translatedTopic)
    setQuestions(buildQuestions(nextLang, translatedTopic))
    setCurrent(0)
    setAnswers(new Array(QUESTION_COUNT).fill(null))
    setDone(false)
    setTimeLeft(QUESTION_COUNT * 60)
  }

  function startTest(topic) {
    setSelectedTopic(topic)
    setTestMode('practice')
    setPage('test')
    setLoading(true)
    setDone(false)
    setCurrent(0)
    setTimeLeft(QUESTION_COUNT * 60)

    window.setTimeout(() => {
      const nextQuestions = buildQuestions(lang, topic)
      setQuestions(nextQuestions)
      setAnswers(new Array(nextQuestions.length).fill(null))
      setLoading(false)
    }, 650)
  }

  function startMixedTest(mode) {
    const count = mode === 'daily' ? DAILY_COUNT : QUESTION_COUNT
    setSelectedTopic({
      id: mode,
      name: mode === 'daily' ? 'Kunlik mashq' : 'Imtihon rejimi',
    })
    setTestMode(mode === 'daily' ? 'practice' : 'exam')
    setPage('test')
    setLoading(true)
    setDone(false)
    setCurrent(0)
    setTimeLeft(count * 60)

    window.setTimeout(() => {
      const nextQuestions = buildMixedQuestions(lang, topics, count)
      setQuestions(nextQuestions)
      setAnswers(new Array(nextQuestions.length).fill(null))
      setLoading(false)
    }, 650)
  }

  function toggleBookmark(question) {
    setBookmarks((prev) => {
      const exists = prev.some((item) => item.id === question.id)
      if (exists) return prev.filter((item) => item.id !== question.id)
      return [
        {
          id: question.id,
          topic: question.topic,
          question: question.q,
          answer: question.opts[question.ans],
          explanation: question.explanation,
        },
        ...prev,
      ].slice(0, 20)
    })
  }

  function chooseAnswer(index) {
    if (done) return
    setAnswers((prev) => prev.map((item, itemIndex) => (itemIndex === current ? index : item)))
  }

  function nextQuestion() {
    if (current < questions.length - 1) {
      setCurrent((value) => value + 1)
      return
    }
    finishTest()
  }

  function formatTime(seconds) {
    const min = Math.floor(seconds / 60)
    const sec = seconds % 60
    return `${min}:${sec < 10 ? '0' : ''}${sec}`
  }

  const currentQuestion = questions[current]

  useEffect(() => {
    if (!questions.length || done || page !== 'test') return undefined

    const timer = setInterval(() => {
      setTimeLeft((value) => {
        if (value <= 1) {
          clearInterval(timer)
          finishTest()
          return 0
        }
        return value - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [done, finishTest, page, questions.length])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    // persist state with debounce
    try {
      saveStateDebounced(
        STORAGE_KEY,
        JSON.stringify({ theme, testsCount, scores, topicProgress, attempts, mistakeLog, bookmarks, resultHistory }),
      )
    } catch (e) {
      // ignore
    }
  }, [attempts, bookmarks, mistakeLog, resultHistory, scores, testsCount, theme, topicProgress])

  return (
    <>
      <Header t={t} lang={lang} changeLang={changeLang} theme={theme} setTheme={setTheme} page={page} setPage={setPage} />

      {page === 'home' && (
        <section className="top-search" aria-label="Qidiruv">
          <div className="top-search-inner">
            <input
              aria-label="Qidiruv"
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Qoidalar va belgilar ichidan qidirish..."
              type="search"
              value={searchTerm}
            />
            {searchResults.length > 0 && (
              <div className="search-results">
                {searchResults.map((item) => (
                  <button
                    className="search-item"
                    key={`${item.kind}-${item.id}`}
                    onClick={() => {
                      if (item.kind === 'Qoida') {
                        setActiveStudy(item.id)
                        setPage('study')
                        return
                      }
                      setPage('signs')
                    }}
                    type="button"
                  >
                    <span>{item.kind}</span>
                    <b>{item.title}</b>
                    <small>{item.text}</small>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {page === 'study' && (
        <section className="study-page">
          <div className="study-page-inner">
            <button className="back-btn" onClick={() => setPage('home')} type="button">
              <svg viewBox="0 0 24 24">
                <path d="m15 18-6-6 6-6" />
              </svg>
              Orqaga
            </button>

            {studySections
              .filter((section) => section.id === activeStudy)
              .map((section) => (
                <article className="study-detail single" key={section.id}>
                  <div className="study-detail-top">
                    <div>
                      <h2>{section.title}</h2>
                      <p>{section.summary}</p>
                    </div>
                    <span>{section.source}</span>
                  </div>
                  <ul>
                    {section.details.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a href="https://lex.uz/docs/-5953883" rel="noreferrer" target="_blank">
                    Rasmiy manba: lex.uz
                  </a>
                </article>
              ))}
          </div>
        </section>
      )}

      {page === 'home' && (
        <section className="learn-section" aria-label="Testlarga tayyorgarlik ma'lumotlari">
          <div className="learn-inner">
            <div className="learn-head">
              <span>{lang === 'uz' ? 'YHQ 2026 konspekt' : 'YHQ 2026 notes'}</span>
              <h1>{lang === 'uz' ? 'Testdan oldin mavzuni tanlab, qoidani o‘rganing' : 'Choose a topic and review the rules before testing'}</h1>
            </div>

            <div className="learn-grid">
              {studySections.map((section) => (
                <button
                  className={`learn-card ${activeStudy === section.id ? 'on' : ''}`}
                  key={section.id}
                  onClick={() => {
                    setActiveStudy(section.id)
                    setPage('study')
                  }}
                  type="button"
                >
                  <span className="learn-icon">{section.icon}</span>
                  <span>
                    <span className="learn-title">{section.title}</span>
                    <span className="learn-copy">{section.summary}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {page !== 'study' && (
      <main id="main-content" tabIndex="-1" className="wrap">
        {page === 'home' && (
          <Home
            t={t}
            lang={lang}
            testsCount={testsCount}
            average={average}
            startMixedTest={startMixedTest}
            topics={topics}
            topicProgress={topicProgress}
            attempts={attempts}
            bookmarks={bookmarks}
            weakTopics={weakTopics}
            startTest={startTest}
            setActiveStudy={setActiveStudy}
            setPage={setPage}
          />
        )}

        {page === 'signs' && (
          <section className="page on">
            <button className="back-btn" onClick={() => setPage('home')} type="button">
              <svg viewBox="0 0 24 24">
                <path d="m15 18-6-6 6-6" />
              </svg>
              Orqaga
            </button>
            <h1 className="topics-hd">Belgilar katalogi</h1>
            <div className="sign-grid">
              {signCatalog.map((sign) => (
                <article className="sign-card" key={sign.type}>
                  <span className="sign-icon" style={{ backgroundColor: `${sign.color}18`, color: sign.color }}>
                    {sign.icon}
                  </span>
                  <div>
                    <h2>{sign.type}</h2>
                    <p>{sign.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === 'search' && (
          <section className="page on">
            <button className="back-btn" onClick={() => setPage('home')} type="button">
              <svg viewBox="0 0 24 24">
                <path d="m15 18-6-6 6-6" />
              </svg>
              Orqaga
            </button>

            <div className="search-page-panel">
              <div className="panel-head">
                <h2>Qidiruv</h2>
                <span>Qoidalar va belgilar bo'yicha</span>
              </div>
              <input
                aria-label="Qidiruv"
                autoFocus
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Masalan: tezlik, piyoda, svetofor..."
                type="search"
                value={searchTerm}
              />
              {searchTerm.trim() && searchResults.length === 0 && (
                <div className="empty">Hech narsa topilmadi.</div>
              )}
              {searchResults.length > 0 && (
                <div className="search-results">
                  {searchResults.map((item) => (
                    <button
                      className="search-item"
                      key={`${item.kind}-${item.id}`}
                      onClick={() => {
                        if (item.kind === 'Qoida') {
                          setActiveStudy(item.id)
                          setPage('study')
                          return
                        }
                        setPage('signs')
                      }}
                      type="button"
                    >
                      <span>{item.kind}</span>
                      <b>{item.title}</b>
                      <small>{item.text}</small>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {page === 'test' && (
          <TestView
            loading={loading}
            currentQuestion={currentQuestion}
            t={t}
            questions={questions}
            current={current}
            timeLeft={timeLeft}
            formatTime={formatTime}
            letters={letters}
            answers={answers}
            chooseAnswer={chooseAnswer}
            nextQuestion={nextQuestion}
            toggleBookmark={toggleBookmark}
            bookmarks={bookmarks}
            done={done}
            onGoto={(i) => setCurrent(i)}
            onPrev={() => setCurrent((v) => Math.max(0, v - 1))}
          />
        )}

        {page === 'results' && (
          <ResultsView
            questions={questions}
            percent={percent}
            passPercent={passPercent}
            t={t}
            correctCount={correctCount}
            resultHistory={resultHistory}
            setPage={setPage}
            startMixedTest={startMixedTest}
          />
        )}

        {page === 'analysis' && (
          <AnalysisView mistakes={mistakes} mistakeLog={mistakeLog} t={t} />
        )}
      </main>
      )}

      {page === 'home' && <Footer t={t} lang={lang} startMixedTest={startMixedTest} />}
    </>
  )
}

export default App
