import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "money";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "save up", "/seɪv ˈʌp/", "B1", "neutral", "pul yig'moq", "To keep money over time for something special.", "I'm trying to save up for a new laptop.", "Yangi noutbuk uchun pul yig'ishga harakat qilyapman.", ["save up for", "save up money"], "🐷"),
    s(t, "pocket money", "/ˈpɒkɪt ˌmʌni/", "B1", "neutral", "cho'ntak puli", "Money parents give children regularly.", "When I was a kid, I spent all my pocket money on sweets.", "Bolaligimda barcha cho'ntak pulimni shirinliklarga sarflardim.", ["get pocket money", "weekly pocket money"], "🍬"),
    s(t, "splurge", "/splɜːdʒ/", "B2", "informal", "pulni ayamasdan sarflamoq", "To spend a lot of money on something you enjoy, often without planning.", "I sometimes splurge on books when there's a sale.", "Chegirma bo'lganda ba'zan kitoblarga pulni ayamasdan sarflayman.", ["splurge on", "go on a splurge"], "🎉"),
    s(t, "make ends meet", "/meɪk ˌendz ˈmiːt/", "B2", "informal", "kun ko'rmoq, kunini o'tkazmoq", "To have just enough money to pay for what you need.", "When I was a student, it was hard to make ends meet.", "Talabaligimda kun ko'rish qiyin edi.", ["struggle to make ends meet"], "🪙"),
    s(t, "broke", "/brəʊk/", "B1", "informal", "pulsiz qolgan", "Having no money.", "I can't come out tonight; I'm broke until payday.", "Bugun chiqa olmayman; maosh kunigacha pulsizman.", ["completely broke", "flat broke"], "🕳️"),
    s(t, "well-off", "/ˌwel ˈɒf/", "B2", "neutral", "badavlat", "Having plenty of money.", "My uncle is quite well-off; he owns three shops.", "Amakim ancha badavlat; uchta do'koni bor.", ["quite well-off", "well-off families"], "🏡"),
    s(t, "spend money on", "/spend ˈmʌni ɒn/", "A2", "neutral", "...ga pul sarflamoq", "To use money to buy something.", "I don't like to spend money on things I don't need.", "Kerak bo'lmagan narsalarga pul sarflashni yoqtirmayman.", ["spend money on clothes"], "💳"),
    s(t, "waste money", "/weɪst ˈmʌni/", "B1", "neutral", "pulni isrof qilmoq", "To spend money on something useless.", "Don't waste money on expensive water.", "Qimmat suvga pulni isrof qilmang.", ["waste money on"], "🗑️"),
    s(t, "lend", "/lend/", "A2", "neutral", "qarz bermoq", "To give something to someone for a time.", "Could you lend me some money until Friday?", "Jumagacha biroz pul qarz berib turolmaysizmi?", ["lend somebody money"], "🤲"),
    s(t, "borrow", "/ˈbɒrəʊ/", "A2", "neutral", "qarz olmoq", "To take something from someone for a time.", "I never borrow money from friends.", "Do'stlardan hech qachon qarz olmayman.", ["borrow money from"], "🫴"),
    s(t, "in debt", "/ɪn ˈdet/", "B1", "neutral", "qarzdor", "Owing money.", "Many students are in debt after university.", "Ko'p talabalar universitetdan keyin qarzdor bo'ladi.", ["in debt", "get into debt"], "📉"),
    s(t, "pay back", "/peɪ ˈbæk/", "B1", "neutral", "qarzni qaytarmoq", "To return money you borrowed.", "I'll pay back the money next week.", "Pulni kelasi hafta qaytaraman.", ["pay somebody back", "pay back a loan"], "🔁"),
    s(t, "cash", "/kæʃ/", "A2", "neutral", "naqd pul", "Money in coins and notes.", "Most people in Tashkent now pay by card, not cash.", "Toshkentda hozir ko'pchilik naqd emas, karta bilan to'laydi.", ["pay in cash", "carry cash"], "💵"),
    s(t, "pay by card", "/peɪ baɪ ˈkɑːd/", "A2", "neutral", "karta bilan to'lamoq", "To pay with a bank card.", "Can I pay by card here?", "Bu yerda karta bilan to'lasam bo'ladimi?", ["pay by card", "contactless payment"], "💳"),
    s(t, "salary", "/ˈsæləri/", "B1", "neutral", "maosh", "The money you receive for your job, usually every month.", "My first salary was quite small.", "Birinchi maoshim ancha kichik edi.", ["a good salary", "a monthly salary"], "💼"),
    s(t, "payday", "/ˈpeɪdeɪ/", "B1", "informal", "maosh kuni", "The day you receive your pay.", "Everyone is happy on payday.", "Maosh kunida hamma xursand.", ["until payday"], "📅"),
    s(t, "tight on money", "/ˌtaɪt ɒn ˈmʌni/", "B2", "informal", "pulga qiynalgan", "Not having much money at the moment.", "We're a bit tight on money this month.", "Bu oy biroz pulga qiynalib turibmiz.", ["a bit tight on money"], "🤏"),
    s(t, "treat myself", "/ˈtriːt maɪˌself/", "B1", "informal", "o'zimni siylamoq", "To buy something nice for yourself.", "When I pass an exam, I treat myself to a nice dinner.", "Imtihondan o'tsam, o'zimni mazali kechki ovqat bilan siylayman.", ["treat myself to"], "🎂"),
    s(t, "piggy bank", "/ˈpɪɡi bæŋk/", "A2", "informal", "cho'chqa shaklidagi pul qutisi", "A container for children to save coins.", "I kept my coins in a piggy bank as a child.", "Bolaligimda tangalarimni pul qutisida saqlardim.", ["a piggy bank"], "🐖"),
    s(t, "financially independent", "/faɪˌnænʃəli ˌɪndɪˈpendənt/", "B2", "neutral", "moliyaviy mustaqil", "Able to support yourself without help.", "I want to be financially independent by twenty-five.", "Yigirma besh yoshgacha moliyaviy mustaqil bo'lishni xohlayman.", ["become financially independent"], "🦅"),
    s(t, "cost a fortune", "/kɒst ə ˈfɔːtʃuːn/", "B2", "informal", "juda qimmat turmoq", "To be very expensive.", "Weddings in Uzbekistan can cost a fortune.", "O'zbekistonda to'ylar juda qimmatga tushishi mumkin.", ["cost a fortune"], "💎"),
    s(t, "on a tight budget", "/ɒn ə ˌtaɪt ˈbʌdʒɪt/", "B2", "neutral", "cheklangan mablag' bilan", "Having very little money to spend.", "Students often live on a tight budget.", "Talabalar ko'pincha cheklangan mablag' bilan yashaydi.", ["on a tight budget"], "🧮"),
    s(t, "spendthrift", "/ˈspendθrɪft/", "C1", "informal", "isrofgar", "Someone who spends money too freely.", "My brother is a spendthrift; his money disappears in days.", "Akam isrofgar; puli bir necha kunda tugaydi.", ["a real spendthrift"], "🎰"),
    s(t, "thrifty", "/ˈθrɪfti/", "C1", "neutral", "tejamkor", "Careful with money and avoiding waste.", "My grandmother is very thrifty; she never wastes anything.", "Buvim juda tejamkor; hech narsani isrof qilmaydi.", ["very thrifty"], "🧦"),
    s(t, "exchange rate", "/ɪksˈtʃeɪndʒ reɪt/", "B2", "neutral", "valyuta kursi", "How much one currency is worth in another.", "The exchange rate affects how much my trip will cost.", "Valyuta kursi safarim qanchaga tushishiga ta'sir qiladi.", ["the exchange rate", "a good exchange rate"], "💱"),
  ],
  idioms: [
    idiom(t, "save for a rainy day", "qora kun uchun pul yig'moq", "To keep money for a future time when you might need it.", "I put a little money aside every month to save for a rainy day.", "Talking about saving.", "neutral"),
    idiom(t, "tighten your belt", "kamarni mahkam bog'lamoq (tejamoq)", "To spend less money than before.", "Prices are going up, so we have to tighten our belts.", "Talking about cutting spending.", "informal"),
    idiom(t, "break the bank", "juda qimmatga tushmoq", "To cost too much.", "A weekend in Samarkand won't break the bank.", "Usually negative: 'won't break the bank'.", "informal"),
    idiom(t, "money talks", "pul hamma narsani hal qiladi", "Rich people have power and influence.", "He got the best table at once. Money talks!", "Commenting on the power of money.", "informal", "Can sound cynical."),
    idiom(t, "live from hand to mouth", "kunini zo'rg'a o'tkazmoq", "To have only just enough money to survive.", "After losing his job, he lived from hand to mouth for months.", "Describing financial difficulty.", "neutral"),
  ],
  dialogue: [
    { speaker: "A", line: "Are you good with money?" },
    { speaker: "B", line: "I try to be. I save up for big things and rarely splurge." },
    { speaker: "A", line: "What are you saving for now?" },
    { speaker: "B", line: "A new laptop. Good ones cost a fortune!" },
    { speaker: "A", line: "Do you ever borrow money?" },
    { speaker: "B", line: "Rarely. I don't like to be in debt. I'd rather tighten my belt." },
    { speaker: "A", line: "Do you prefer cash or cards?" },
    { speaker: "B", line: "I pay by card almost everywhere now, but I keep a little cash for the bazaar." },
  ],
};
