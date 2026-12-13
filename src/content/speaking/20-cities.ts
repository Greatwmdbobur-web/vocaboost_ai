import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "cities";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "bustling", "/ˈbʌslɪŋ/", "B2", "neutral", "gavjum va jonli", "Full of busy activity.", "Tashkent is a bustling city with lots to do.", "Toshkent ko'p narsa qilish mumkin bo'lgan gavjum shahar.", ["a bustling city", "bustling streets"], "🏙️"),
    s(t, "lively", "/ˈlaɪvli/", "B1", "neutral", "jonli", "Full of energy and activity.", "The old town is really lively in the evenings.", "Eski shahar kechqurunlari juda jonli.", ["a lively atmosphere"], "🎊"),
    s(t, "quiet neighbourhood", "/ˌkwaɪət ˈneɪbəhʊd/", "B1", "neutral", "sokin mahalla", "A calm residential area.", "I live in a quiet neighbourhood near a park.", "Bog' yaqinidagi sokin mahallada yashayman.", ["a quiet neighbourhood"], "🏘️"),
    s(t, "city centre", "/ˌsɪti ˈsentə/", "A2", "neutral", "shahar markazi", "The main area of a city with shops and offices.", "The city centre is full of cafés and shops.", "Shahar markazi kafe va do'konlarga to'la.", ["in the city centre"], "📍"),
    s(t, "the outskirts", "/ði ˈaʊtskɜːts/", "B2", "neutral", "shahar chekkasi", "The outer parts of a town.", "We live on the outskirts, so it takes ages to get downtown.", "Shahar chekkasida yashaymiz, shuning uchun markazga borish uzoq vaqt oladi.", ["on the outskirts of"], "🛤️"),
    s(t, "landmark", "/ˈlændmɑːk/", "B2", "neutral", "diqqatga sazovor joy, ramziy bino", "A famous building or place that is easy to recognise.", "The TV tower is a famous landmark in Tashkent.", "Teleminora Toshkentdagi mashhur ramziy bino.", ["a famous landmark"], "🗼"),
    s(t, "pedestrian street", "/pəˌdestriən ˈstriːt/", "B2", "neutral", "piyodalar ko'chasi", "A street where cars are not allowed.", "Sayilgoh is a popular pedestrian street.", "Sayilgoh mashhur piyodalar ko'chasi.", ["a pedestrian street"], "🚶"),
    s(t, "skyline", "/ˈskaɪlaɪn/", "B2", "neutral", "shahar silueti", "The outline of buildings against the sky.", "The city skyline has changed a lot in ten years.", "O'n yil ichida shahar silueti ancha o'zgardi.", ["the city skyline"], "🌆"),
    s(t, "nightlife", "/ˈnaɪtlaɪf/", "B1", "neutral", "tungi hayot", "Entertainment available at night.", "The nightlife here isn't very exciting.", "Bu yerdagi tungi hayot unchalik qiziqarli emas.", ["lively nightlife"], "🌃"),
    s(t, "get around", "/ɡet əˈraʊnd/", "B1", "neutral", "aylanib yurmoq, qatnamoq", "To travel from place to place.", "It's easy to get around by metro.", "Metroda qatnash oson.", ["get around by bus", "easy to get around"], "🗺️"),
    s(t, "traffic", "/ˈtræfɪk/", "A2", "neutral", "transport harakati, tirbandlik", "The cars and other vehicles on the roads.", "The traffic is terrible during rush hour.", "Tig'iz soatlarda tirbandlik dahshatli.", ["heavy traffic", "stuck in traffic"], "🚗"),
    s(t, "run-down", "/ˌrʌn ˈdaʊn/", "B2", "informal", "qarovsiz qolgan, eskirgan", "In bad condition because nobody has looked after it.", "Some parts of the old district are a bit run-down.", "Eski tumanning ba'zi qismlari biroz qarovsiz qolgan.", ["a run-down area"], "🏚️"),
    s(t, "modern architecture", "/ˌmɒdn ˈɑːkɪtektʃə/", "B2", "neutral", "zamonaviy arxitektura", "New styles of building design.", "I'm not a fan of modern architecture; I prefer old buildings.", "Zamonaviy arxitekturaning muxlisi emasman; eski binolarni afzal ko'raman.", ["a mix of old and modern architecture"], "🏢"),
    s(t, "historic", "/hɪˈstɒrɪk/", "B1", "neutral", "tarixiy", "Important in history.", "Bukhara has a beautiful historic centre.", "Buxoro chiroyli tarixiy markazga ega.", ["a historic city", "historic buildings"], "🕌"),
    s(t, "cosmopolitan", "/ˌkɒzməˈpɒlɪtən/", "C1", "neutral", "kosmopolit, turli millatlar yashaydigan", "Including people from many countries.", "Tashkent feels quite cosmopolitan these days.", "Toshkent hozir ancha kosmopolit shahar bo'lib tuyuladi.", ["a cosmopolitan city"], "🌐"),
    s(t, "tourist attraction", "/ˈtʊərɪst əˌtrækʃn/", "B1", "neutral", "turistik joy", "A place tourists like to visit.", "Registan Square is the main tourist attraction in Samarkand.", "Registon maydoni Samarqanddagi asosiy turistik joy.", ["a popular tourist attraction"], "📸"),
    s(t, "overcrowded", "/ˌəʊvəˈkraʊdɪd/", "B2", "neutral", "haddan tashqari gavjum", "With too many people.", "The buses are overcrowded in the morning.", "Ertalab avtobuslar haddan tashqari gavjum.", ["overcrowded buses"], "😣"),
    s(t, "convenient", "/kənˈviːniənt/", "B1", "neutral", "qulay", "Easy to use or reach.", "Living near the metro is really convenient.", "Metro yaqinida yashash juda qulay.", ["really convenient", "convenient for"], "👌"),
    s(t, "a great place to live", "/ə ˌɡreɪt ˌpleɪs tə ˈlɪv/", "B1", "neutral", "yashash uchun ajoyib joy", "A place with a good quality of life.", "Overall, my city is a great place to live.", "Umuman olganda, shahrim yashash uchun ajoyib joy.", ["a great place to live"], "⭐"),
    s(t, "there's a lot going on", "/ðeəz ə ˌlɒt ˈɡəʊɪŋ ɒn/", "B1", "informal", "ko'p tadbirlar bo'lib turadi", "Many events and activities happen.", "In the capital, there's a lot going on at weekends.", "Poytaxtda dam olish kunlari ko'p tadbirlar bo'lib turadi.", ["there's always a lot going on"], "🎪"),
    s(t, "move to the city", "/ˌmuːv tə ðə ˈsɪti/", "B1", "neutral", "shaharga ko'chib o'tmoq", "To start living in a city.", "Many young people move to the city for work.", "Ko'plab yoshlar ish uchun shaharga ko'chib o'tadi.", ["move to the city"], "📦"),
    s(t, "small-town", "/ˌsmɔːl ˈtaʊn/", "B2", "informal", "kichik shaharcha (oid)", "Typical of a small town, often friendly but limited.", "I miss the small-town feeling where everyone knows you.", "Hamma seni taniydigan kichik shaharcha hissini sog'inaman.", ["small-town life"], "🏡"),
    s(t, "parking space", "/ˈpɑːkɪŋ speɪs/", "B1", "neutral", "avtoturargoh joyi", "A place to leave a car.", "It's almost impossible to find a parking space downtown.", "Markazda avtoturargoh joyi topish deyarli imkonsiz.", ["find a parking space"], "🅿️"),
    s(t, "the pace of life", "/ðə ˌpeɪs əv ˈlaɪf/", "B2", "neutral", "hayot sur'ati", "How fast or slowly people live.", "The pace of life in the capital is much faster.", "Poytaxtdagi hayot sur'ati ancha tez.", ["a fast pace of life", "a slow pace of life"], "🏃"),
    s(t, "well-connected", "/ˌwel kəˈnektɪd/", "B2", "neutral", "transport bilan yaxshi bog'langan", "Having good transport links.", "My area is well-connected to the city centre.", "Mening hududim shahar markazi bilan yaxshi bog'langan.", ["well-connected by public transport"], "🔗"),
  ],
  idioms: [
    idiom(t, "a concrete jungle", "beton o'rmon", "A city with too many buildings and not enough nature.", "Some parts of the city are a concrete jungle.", "Criticising over-built areas.", "informal"),
    idiom(t, "paint the town red", "shaharni boshiga ko'tarib bayram qilmoq", "To go out and celebrate in a lively way.", "After the exams, we painted the town red.", "Talking about celebrating.", "informal"),
    idiom(t, "a stone's throw away", "juda yaqinda", "Very close.", "My flat is a stone's throw away from the metro.", "Describing short distances.", "informal"),
    idiom(t, "the hustle and bustle", "shahar g'ala-g'ovuri", "Noisy, busy activity.", "I love the hustle and bustle of the bazaar.", "Describing busy places.", "neutral"),
    idiom(t, "off the map", "unutilgan, chekka", "Far away or forgotten.", "Our village used to be off the map, but now there's a new road.", "Describing remote places.", "informal"),
  ],
  dialogue: [
    { speaker: "A", line: "Tell me about the city you live in." },
    { speaker: "B", line: "I live in Tashkent. It's a bustling, quite cosmopolitan city." },
    { speaker: "A", line: "Where exactly do you live?" },
    { speaker: "B", line: "In a quiet neighbourhood on the outskirts, but it's well-connected by metro." },
    { speaker: "A", line: "What do you like about it?" },
    { speaker: "B", line: "There's a lot going on, and I love the hustle and bustle of the bazaar." },
    { speaker: "A", line: "Anything you don't like?" },
    { speaker: "B", line: "The buses are overcrowded, and it's impossible to find a parking space downtown." },
  ],
};
