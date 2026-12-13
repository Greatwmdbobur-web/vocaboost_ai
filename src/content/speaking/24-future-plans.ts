import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "future-plans";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "I'm planning to", "/aɪm ˈplænɪŋ tə/", "B1", "neutral", "...ni rejalashtiryapman", "A natural way to talk about intentions.", "I'm planning to study abroad next year.", "Kelasi yili chet elda o'qishni rejalashtiryapman.", ["I'm planning to"], "🗓️"),
    s(t, "I'm hoping to", "/aɪm ˈhəʊpɪŋ tə/", "B1", "neutral", "...ni umid qilyapman", "Saying what you want to happen, less certain than a plan.", "I'm hoping to get a scholarship.", "Stipendiya olishni umid qilyapman.", ["I'm hoping to"], "🤞"),
    s(t, "in the long run", "/ɪn ðə ˈlɒŋ rʌn/", "B2", "neutral", "uzoq muddatda", "Over a long period of time.", "In the long run, I'd like to start my own company.", "Uzoq muddatda o'z kompaniyamni ochishni xohlardim.", ["in the long run"], "🛣️"),
    s(t, "in the near future", "/ɪn ðə ˌnɪə ˈfjuːtʃə/", "B1", "neutral", "yaqin kelajakda", "Soon.", "I don't plan to move in the near future.", "Yaqin kelajakda ko'chishni rejalashtirmayman.", ["in the near future"], "🔜"),
    s(t, "set a goal", "/ˌset ə ˈɡəʊl/", "B1", "neutral", "maqsad qo'ymoq", "To decide what you want to achieve.", "Every January I set a goal for the year.", "Har yanvarda yil uchun maqsad qo'yaman.", ["set a goal", "achieve a goal"], "🎯"),
    s(t, "achieve my dream", "/əˌtʃiːv maɪ ˈdriːm/", "B1", "neutral", "orzuimga erishmoq", "To succeed in getting what you hoped for.", "I'll work hard to achieve my dream.", "Orzuimga erishish uchun qattiq mehnat qilaman.", ["achieve your dreams"], "🌠"),
    s(t, "get a degree", "/ɡet ə dɪˈɡriː/", "B1", "neutral", "diplom olmoq", "To finish a university course successfully.", "First I want to get a degree, then find a job.", "Avval diplom olib, keyin ish topmoqchiman.", ["get a degree in"], "📜"),
    s(t, "career path", "/kəˈrɪə pɑːθ/", "B2", "neutral", "kasbiy yo'l", "The series of jobs you plan to have.", "I haven't decided on a career path yet.", "Hali kasbiy yo'limni tanlaganim yo'q.", ["choose a career path"], "🛤️"),
    s(t, "study abroad", "/ˌstʌdi əˈbrɔːd/", "B1", "neutral", "chet elda o'qimoq", "To go to another country to study.", "Many of my classmates want to study abroad.", "Sinfdoshlarimning ko'pi chet elda o'qishni xohlaydi.", ["study abroad"], "🎓"),
    s(t, "gap year", "/ˈɡæp jɪə/", "B2", "neutral", "tanaffus yili", "A year off between school and university, often to travel or work.", "I'd like to take a gap year to travel.", "Sayohat qilish uchun bir yil tanaffus olishni xohlardim.", ["take a gap year"], "🌍"),
    s(t, "who knows", "/huː ˈnəʊz/", "B1", "informal", "kim biladi", "Used to say the future is uncertain.", "Maybe I'll live in Canada one day; who knows?", "Balki bir kun Kanadada yasharman, kim biladi?", ["who knows?"], "🤷"),
    s(t, "it depends on", "/ɪt dɪˈpendz ɒn/", "B1", "neutral", "...ga bog'liq", "Saying that something will be decided by another thing.", "It depends on my exam results.", "Bu imtihon natijalarimga bog'liq.", ["it depends on"], "🔀"),
    s(t, "my ultimate goal", "/maɪ ˌʌltɪmət ˈɡəʊl/", "B2", "neutral", "asosiy maqsadim", "Your most important, final aim.", "My ultimate goal is to become a surgeon.", "Asosiy maqsadim jarroh bo'lish.", ["my ultimate goal is"], "🏔️"),
    s(t, "short-term", "/ˌʃɔːt ˈtɜːm/", "B2", "neutral", "qisqa muddatli", "For a short period of time.", "My short-term plan is to pass IELTS.", "Qisqa muddatli rejam IELTSdan o'tish.", ["short-term goals"], "📌"),
    s(t, "long-term", "/ˌlɒŋ ˈtɜːm/", "B2", "neutral", "uzoq muddatli", "For a long period of time.", "My long-term goal is to work for an international organisation.", "Uzoq muddatli maqsadim xalqaro tashkilotda ishlash.", ["long-term plans"], "🔭"),
    s(t, "make a living", "/meɪk ə ˈlɪvɪŋ/", "B2", "neutral", "pul topib yashamoq", "To earn enough money to live.", "It's hard to make a living as an artist.", "Rassom sifatida pul topib yashash qiyin.", ["make a living as"], "💵"),
    s(t, "a fresh start", "/ə ˌfreʃ ˈstɑːt/", "B2", "informal", "yangi boshlanish", "A chance to begin again.", "Moving to a new city would be a fresh start.", "Yangi shaharga ko'chish yangi boshlanish bo'lardi.", ["make a fresh start"], "🌅"),
    s(t, "bucket list", "/ˈbʌkɪt lɪst/", "B2", "informal", "hayotdagi orzular ro'yxati", "Things you want to do before you die.", "Seeing the Northern Lights is on my bucket list.", "Shimoliy yog'dularni ko'rish orzular ro'yxatimda bor.", ["on my bucket list"], "📝"),
    s(t, "realistic", "/ˌriːəˈlɪstɪk/", "B1", "neutral", "real, amalga oshadigan", "Sensible and possible.", "I try to set realistic goals.", "Real maqsadlar qo'yishga harakat qilaman.", ["realistic goals", "be realistic"], "✔️"),
    s(t, "ambitious plans", "/æmˌbɪʃəs ˈplænz/", "B2", "neutral", "katta rejalar", "Plans that need a lot of effort to achieve.", "She has ambitious plans to open three cafés.", "Uning uchta kafe ochish bo'yicha katta rejalari bor.", ["ambitious plans for"], "🚀"),
    s(t, "on track", "/ɒn ˈtræk/", "B2", "informal", "to'g'ri yo'lda", "Making the expected progress.", "I'm on track to finish my degree next year.", "Kelasi yili o'qishimni tugatish uchun to'g'ri yo'ldaman.", ["on track to", "stay on track"], "🛤️"),
    s(t, "fingers crossed", "/ˌfɪŋɡəz ˈkrɒst/", "B1", "informal", "omad tilayman", "Hoping for good luck.", "The results come out tomorrow; fingers crossed!", "Natijalar ertaga chiqadi; omad tilayman!", ["fingers crossed"], "🤞"),
    s(t, "see where life takes me", "/siː weə ˈlaɪf teɪks mi/", "B2", "informal", "hayot qayerga olib borishini ko'rmoq", "To not make firm plans and wait to see what happens.", "I don't have fixed plans; I'll see where life takes me.", "Aniq rejalarim yo'q; hayot qayerga olib borishini ko'raman.", ["see where life takes me"], "🧭"),
    s(t, "start a family", "/ˌstɑːt ə ˈfæməli/", "B1", "neutral", "oila qurmoq, farzand ko'rmoq", "To have your first child.", "I'd like to start a family in my thirties.", "O'ttiz yoshlarimda oila qurishni xohlardim.", ["start a family"], "👪"),
    s(t, "build a career", "/ˌbɪld ə kəˈrɪə/", "B2", "neutral", "martaba qurmoq", "To develop your job over many years.", "I want to build a career in finance.", "Moliya sohasida martaba qurmoqchiman.", ["build a career in"], "🧱"),
  ],
  idioms: [
    idiom(t, "the sky's the limit", "imkoniyatlar cheksiz", "There is no limit to what you can achieve.", "With hard work, the sky's the limit.", "Encouraging ambition.", "informal"),
    idiom(t, "cross that bridge when I come to it", "vaqti kelganda hal qilaman", "To deal with a problem only when it happens.", "I don't know where I'll work yet. I'll cross that bridge when I come to it.", "Avoiding worrying too early.", "informal"),
    idiom(t, "have a lot on my plate", "ishim boshimdan oshib yotibdi", "To have a lot of work or problems to deal with.", "I've got a lot on my plate with exams and my part-time job.", "Saying you're busy.", "informal"),
    idiom(t, "take the plunge", "jur'at qilib qadam tashlamoq", "To decide to do something risky or important.", "I finally took the plunge and applied to a university in Korea.", "Talking about big decisions.", "informal"),
    idiom(t, "a long shot", "ehtimoli kam urinish", "Something unlikely to succeed but worth trying.", "Getting a full scholarship is a long shot, but I'll try.", "Talking about unlikely goals.", "informal"),
  ],
  dialogue: [
    { speaker: "A", line: "What are your plans for the future?" },
    { speaker: "B", line: "My short-term plan is to pass IELTS. Then I'm planning to study abroad." },
    { speaker: "A", line: "Where would you like to go?" },
    { speaker: "B", line: "It depends on my results. I'm hoping to get a scholarship, though it's a long shot." },
    { speaker: "A", line: "And in the long run?" },
    { speaker: "B", line: "My ultimate goal is to build a career in finance and maybe start a family." },
    { speaker: "A", line: "Do you have fixed plans?" },
    { speaker: "B", line: "Not really. I'll cross that bridge when I come to it. Who knows?" },
  ],
};
