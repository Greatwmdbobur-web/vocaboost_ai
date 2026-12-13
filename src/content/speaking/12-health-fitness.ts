import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "health-fitness";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "keep fit", "/kiːp ˈfɪt/", "B1", "neutral", "sog'lom va baquvvat bo'lmoq", "To stay healthy and strong through exercise.", "I go swimming twice a week to keep fit.", "Sog'lom bo'lish uchun haftada ikki marta suzishga boraman.", ["keep fit", "try to keep fit"], "🏊"),
    s(t, "work out", "/wɜːk ˈaʊt/", "B1", "informal", "mashq qilmoq", "To do physical exercise, especially at a gym.", "I work out at the gym three times a week.", "Haftada uch marta sport zalida mashq qilaman.", ["work out at the gym", "a good workout"], "🏋️"),
    s(t, "get in shape", "/ɡet ɪn ˈʃeɪp/", "B1", "informal", "qaddi-qomatni tiklamoq", "To become fit and healthy.", "I want to get in shape before summer.", "Yozgacha qaddi-qomatimni tiklamoqchiman.", ["get in shape", "out of shape"], "💪"),
    s(t, "out of shape", "/ˌaʊt əv ˈʃeɪp/", "B1", "informal", "jismonan zaif", "Not physically fit.", "I'm so out of shape; I get tired climbing the stairs.", "Jismonan juda zaifman; zinadan chiqsam charchayman.", ["really out of shape"], "😮‍💨"),
    s(t, "healthy lifestyle", "/ˌhelθi ˈlaɪfstaɪl/", "B1", "neutral", "sog'lom turmush tarzi", "A way of living that keeps you well.", "A healthy lifestyle means good food, exercise and enough sleep.", "Sog'lom turmush tarzi yaxshi ovqat, jismoniy mashq va yetarli uyqu demakdir.", ["lead a healthy lifestyle"], "🥑"),
    s(t, "cut down on", "/kʌt ˈdaʊn ɒn/", "B1", "neutral", "kamaytirmoq", "To eat, drink or do less of something.", "I'm trying to cut down on sugar.", "Shakarni kamaytirishga harakat qilyapman.", ["cut down on sugar", "cut down on coffee"], "✂️"),
    s(t, "catch a cold", "/ˌkætʃ ə ˈkəʊld/", "A2", "neutral", "shamollamoq", "To become ill with a cold.", "I always seem to catch a cold in autumn.", "Kuzda doim shamollab qolaman, shekilli.", ["catch a cold"], "🤧"),
    s(t, "feel under the weather", "/fiːl ˌʌndə ðə ˈweðə/", "B2", "informal", "o'zini biroz yomon his qilmoq", "To feel slightly ill.", "I don't feel well today; I feel under the weather.", "Bugun o'zimni yaxshi his qilmayapman; biroz betobman.", ["feel a bit under the weather"], "🌧️"),
    s(t, "get plenty of sleep", "/ɡet ˌplenti əv ˈsliːp/", "B1", "neutral", "yetarlicha uxlamoq", "To sleep enough.", "Before exams I try to get plenty of sleep.", "Imtihonlardan oldin yetarlicha uxlashga harakat qilaman.", ["get plenty of sleep"], "🛌"),
    s(t, "stay hydrated", "/steɪ haɪˈdreɪtɪd/", "B2", "neutral", "yetarli suv ichmoq", "To drink enough water.", "In the Tashkent heat, it's important to stay hydrated.", "Toshkent jaziramasida yetarli suv ichish muhim.", ["stay hydrated"], "💧"),
    s(t, "personal trainer", "/ˌpɜːsənl ˈtreɪnə/", "B1", "neutral", "shaxsiy murabbiy", "Someone paid to help you exercise.", "A personal trainer can be expensive but motivating.", "Shaxsiy murabbiy qimmat, lekin motivatsiya beruvchi bo'lishi mumkin.", ["hire a personal trainer"], "🧑‍🏫"),
    s(t, "go for a jog", "/ɡəʊ fər ə ˈdʒɒɡ/", "B1", "neutral", "yugurishga chiqmoq", "To run slowly for exercise.", "I go for a jog in the park every morning.", "Har kuni ertalab bog'da yugurishga chiqaman.", ["go for a jog", "go jogging"], "🏃"),
    s(t, "burn calories", "/bɜːn ˈkæləriz/", "B2", "neutral", "kaloriya sarflamoq", "To use energy from food through exercise.", "Dancing is a fun way to burn calories.", "Raqs kaloriya sarflashning qiziqarli usuli.", ["burn calories", "burn fat"], "🔥"),
    s(t, "put on weight", "/pʊt ɒn ˈweɪt/", "B1", "neutral", "vazn qo'shmoq", "To become heavier.", "It's easy to put on weight during the holidays.", "Bayramlarda vazn qo'shish oson.", ["put on weight", "put on a few kilos"], "⬆️"),
    s(t, "lose weight", "/luːz ˈweɪt/", "A2", "neutral", "ozmoq", "To become lighter.", "My dad is trying to lose weight by walking more.", "Dadam ko'proq piyoda yurib ozishga harakat qilyapti.", ["lose weight", "try to lose weight"], "⬇️"),
    s(t, "check-up", "/ˈtʃek ʌp/", "B1", "neutral", "tibbiy ko'rik", "A general medical examination.", "I have a check-up with my doctor once a year.", "Yiliga bir marta shifokorda tibbiy ko'rikdan o'taman.", ["a regular check-up", "go for a check-up"], "🩺"),
    s(t, "stressed out", "/ˌstrest ˈaʊt/", "B1", "informal", "asabiylashgan, stressga tushgan", "Very worried and tense.", "I get really stressed out before exams.", "Imtihonlardan oldin juda stressga tushaman.", ["really stressed out"], "😫"),
    s(t, "sore", "/sɔː/", "B1", "neutral", "og'riyotgan, zirqiragan", "Painful, especially after exercise or an infection.", "My legs are sore after yesterday's football match.", "Kechagi futbol o'yinidan keyin oyoqlarim zirqirayapti.", ["sore muscles", "a sore throat"], "🤕"),
    s(t, "home workout", "/ˌhəʊm ˈwɜːkaʊt/", "B1", "neutral", "uyda mashq qilish", "Exercise you do at home without gym equipment.", "A short home workout is better than nothing.", "Qisqa uyda mashq qilish hech narsadan yaxshiroq.", ["do a home workout"], "🧘‍♂️"),
    s(t, "in good shape", "/ɪn ˌɡʊd ˈʃeɪp/", "B1", "neutral", "yaxshi jismoniy holatda", "Physically fit and healthy.", "My grandfather is eighty but still in good shape.", "Bobom sakson yoshda, lekin hali ham yaxshi jismoniy holatda.", ["in good shape", "in great shape"], "👴"),
    s(t, "pull a muscle", "/pʊl ə ˈmʌsl/", "B2", "informal", "mushakni cho'zib olmoq", "To injure a muscle by stretching it too much.", "Warm up first or you might pull a muscle.", "Avval qizdirib oling, aks holda mushakni cho'zib olishingiz mumkin.", ["pull a muscle"], "🦵"),
    s(t, "warm up", "/wɔːm ˈʌp/", "B1", "neutral", "qizdiruvchi mashq qilmoq", "To do gentle exercises before more intense exercise.", "Always warm up before running.", "Yugurishdan oldin doim qizdiruvchi mashq qiling.", ["warm up properly", "a warm-up"], "🔆"),
    s(t, "fitness tracker", "/ˈfɪtnəs ˌtrækə/", "B2", "neutral", "fitnes-treker", "A device worn on the wrist that counts steps and heart rate.", "My fitness tracker reminds me to walk 10,000 steps.", "Fitnes-trekerim 10 000 qadam yurishimni eslatadi.", ["wear a fitness tracker"], "⌚"),
    s(t, "mental well-being", "/ˌmentl ˈwel biːɪŋ/", "B2", "neutral", "ruhiy sog'lomlik", "Feeling calm, positive and able to cope.", "Yoga is great for my mental well-being.", "Yoga ruhiy sog'lomligim uchun ajoyib.", ["improve mental well-being"], "🧠"),
    s(t, "fit as a fiddle", "/ˌfɪt əz ə ˈfɪdl/", "B2", "informal", "sap-sog'lom", "Very healthy and fit.", "After the holiday, I feel fit as a fiddle.", "Ta'tildan keyin o'zimni sap-sog'lom his qilyapman.", ["as fit as a fiddle"], "🎻"),
  ],
  idioms: [
    idiom(t, "an apple a day keeps the doctor away", "kuniga bitta olma shifokordan uzoqlashtiradi", "Eating healthy food keeps you well.", "My grandma always gives me fruit. An apple a day keeps the doctor away!", "Talking about healthy eating.", "informal"),
    idiom(t, "no pain, no gain", "mehnatsiz rohat yo'q", "You have to work hard or suffer to achieve something.", "Training is tough, but no pain, no gain.", "Motivating yourself during hard exercise.", "informal", "Don't use it to encourage training through injury."),
    idiom(t, "on the mend", "tuzalib borayotgan", "Getting better after an illness.", "I had the flu last week, but I'm on the mend now.", "Talking about recovering.", "informal"),
    idiom(t, "a new lease of life", "yangi kuch-quvvat", "New energy and enthusiasm.", "Joining a running club gave my dad a new lease of life.", "Describing a positive change.", "neutral"),
    idiom(t, "a clean bill of health", "sog'lig'i joyida degan xulosa", "An official statement that someone is healthy.", "I had a check-up last month, and the doctor gave me a clean bill of health.", "Reporting good results from a doctor.", "neutral"),
  ],
  dialogue: [
    { speaker: "A", line: "Do you do much exercise?" },
    { speaker: "B", line: "I try to keep fit. I go for a jog in the park most mornings." },
    { speaker: "A", line: "Have you always been active?" },
    { speaker: "B", line: "No, I was really out of shape at school. Now I work out at home too." },
    { speaker: "A", line: "What about your diet?" },
    { speaker: "B", line: "I'm trying to cut down on sugar and stay hydrated, especially in summer." },
    { speaker: "A", line: "Do you ever get stressed?" },
    { speaker: "B", line: "Before exams I get stressed out, so I make sure to get plenty of sleep." },
  ],
};
