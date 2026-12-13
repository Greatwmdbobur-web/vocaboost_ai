import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "education";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "my favourite subject", "/maɪ ˈfeɪvərɪt ˌsʌbdʒɪkt/", "A2", "neutral", "sevimli fanim", "A natural way to start talking about school subjects.", "My favourite subject at school was history.", "Maktabda sevimli fanim tarix edi.", ["my favourite subject was", "my least favourite subject"], "📘"),
    s(t, "major in", "/ˈmeɪdʒər ɪn/", "B2", "neutral", "...yo'nalishida o'qimoq", "To study a subject as your main subject at university.", "I'm planning to major in economics.", "Iqtisodiyot yo'nalishida o'qishni rejalashtiryapman.", ["major in economics", "what did you major in"], "🎓"),
    s(t, "revise for an exam", "/rɪˌvaɪz fər ən ɪɡˈzæm/", "B1", "neutral", "imtihonga tayyorlanmoq", "To study again what you have learned before a test (British English).", "I usually revise for an exam in the library.", "Odatda imtihonga kutubxonada tayyorlanaman.", ["revise for my exams", "start revising early"], "📖"),
    s(t, "pass with flying colours", "/pɑːs wɪð ˌflaɪɪŋ ˈkʌləz/", "B2", "informal", "a'lo baho bilan topshirmoq", "To pass a test very easily and with a high mark.", "I was nervous, but I managed to pass with flying colours.", "Hayajonlangan edim, lekin a'lo baho bilan topshirishga muvaffaq bo'ldim.", ["pass the test with flying colours"], "🎉"),
    s(t, "fail an exam", "/ˌfeɪl ən ɪɡˈzæm/", "B1", "neutral", "imtihondan yiqilmoq", "To not pass a test.", "It's not the end of the world if you fail an exam.", "Imtihondan yiqilsangiz, bu dunyoning oxiri emas.", ["fail an exam", "retake an exam"], "❌"),
    s(t, "cram", "/kræm/", "B2", "informal", "bir kechada yod olmoq", "To study a lot in a very short time before an exam.", "I used to cram the night before, but now I plan ahead.", "Oldin imtihon arafasida bir kechada yod olardim, endi oldindan rejalashtiraman.", ["cram for an exam", "last-minute cramming"], "🌙"),
    s(t, "learn by heart", "/lɜːn baɪ ˈhɑːt/", "B1", "neutral", "yod olmoq", "To memorise something so you can say it without reading.", "I think it's better to understand a rule than to learn by heart a list of examples.", "Menimcha, misollar ro'yxatini yod olgandan ko'ra qoidani tushungan yaxshiroq.", ["learn something by heart"], "💭"),
    s(t, "fall behind", "/fɔːl bɪˈhaɪnd/", "B1", "neutral", "ortda qolmoq", "To make less progress than other people in your class.", "I was ill for two weeks and started to fall behind in maths.", "Ikki hafta kasal bo'ldim va matematikada ortda qola boshladim.", ["fall behind with", "fall behind in class"], "🐢"),
    s(t, "keep up with", "/kiːp ˈʌp wɪð/", "B1", "neutral", "...dan ortda qolmaslik", "To make progress at the same speed as others.", "It was hard to keep up with the rest of the class.", "Sinfning qolgan qismidan ortda qolmaslik qiyin edi.", ["keep up with the class", "keep up with the work"], "🏃‍♂️"),
    s(t, "hands-on", "/ˌhændz ˈɒn/", "B2", "neutral", "amaliy", "Learning by doing things yourself, not just reading.", "I prefer hands-on learning, like science experiments.", "Ilmiy tajribalar kabi amaliy o'qishni afzal ko'raman.", ["hands-on experience", "hands-on learning"], "🔬"),
    s(t, "strict teacher", "/ˌstrɪkt ˈtiːtʃə/", "B1", "neutral", "talabchan o'qituvchi", "A teacher who insists that students follow rules.", "Our maths teacher was a strict teacher, but she was fair.", "Matematika o'qituvchimiz talabchan edi, lekin adolatli edi.", ["a strict but fair teacher"], "👩‍🏫"),
    s(t, "skip class", "/skɪp ˈklɑːs/", "B1", "informal", "darsdan qochmoq", "To not go to a lesson when you should.", "I never skip class because the lectures are really useful.", "Hech qachon darsdan qochmayman, chunki ma'ruzalar juda foydali.", ["skip class", "skip a lecture"], "🚶"),
    s(t, "homework load", "/ˈhəʊmwɜːk ləʊd/", "B2", "neutral", "uy vazifasi hajmi", "The amount of homework a student has to do.", "In my last year, the homework load was really heavy.", "Oxirgi yilimda uy vazifasi hajmi juda katta edi.", ["a heavy homework load"], "🎒"),
    s(t, "deadline", "/ˈdedlaɪn/", "B1", "neutral", "topshirish muddati", "The time or date by which work must be finished.", "I have three essay deadlines next week.", "Keyingi hafta uchta insho topshirish muddatim bor.", ["meet a deadline", "miss a deadline", "a tight deadline"], "⏰"),
    s(t, "self-study", "/ˌself ˈstʌdi/", "B2", "neutral", "mustaqil o'qish", "Learning on your own, without a teacher.", "Most of my English comes from self-study with podcasts.", "Ingliz tilimning ko'p qismi podkastlar bilan mustaqil o'qishdan kelgan.", ["hours of self-study", "self-study materials"], "🎧"),
    s(t, "tutor", "/ˈtjuːtə/", "B1", "neutral", "repetitor", "A private teacher who teaches one student or a small group.", "Lots of students in Uzbekistan have a tutor before university entrance exams.", "O'zbekistonda ko'plab o'quvchilar universitetga kirish imtihonlaridan oldin repetitorga qatnaydi.", ["a private tutor", "have a tutor"], "🧑‍🏫"),
    s(t, "entrance exam", "/ˈentrəns ɪɡˌzæm/", "B1", "neutral", "kirish imtihoni", "A test you must pass to get into a school or university.", "The university entrance exam was the most stressful day of my life.", "Universitetga kirish imtihoni hayotimdagi eng stressli kun bo'ldi.", ["pass the entrance exam", "university entrance exam"], "🚪"),
    s(t, "group project", "/ˌɡruːp ˈprɒdʒekt/", "B1", "neutral", "guruh loyihasi", "A piece of work done by several students together.", "I enjoy a group project if everyone does their share.", "Har kim o'z ulushini bajarsa, guruh loyihasi menga yoqadi.", ["work on a group project"], "🧩"),
    s(t, "boarding school", "/ˈbɔːdɪŋ ˌskuːl/", "B2", "neutral", "maktab-internat", "A school where students live during term time.", "I don't think I'd like boarding school; I'd miss my family.", "Maktab-internat menga yoqmasa kerak; oilamni sog'inardim.", ["go to boarding school"], "🏫"),
    s(t, "graduate", "/ˈɡrædʒueɪt/", "B1", "neutral", "bitirmoq", "To complete a degree or school course.", "I'm going to graduate next June.", "Kelasi iyunda bitiraman.", ["graduate from university", "graduate in law"], "🎓"),
    s(t, "pick up", "/pɪk ˈʌp/", "B1", "informal", "o'zlashtirib olmoq", "To learn something easily, without formal study.", "Children pick up languages much faster than adults.", "Bolalar tillarni kattalarga qaraganda ancha tez o'zlashtirib oladi.", ["pick up a language", "pick up a few words"], "🧲"),
    s(t, "brush up on", "/brʌʃ ˈʌp ɒn/", "B2", "informal", "(bilimni) yangilamoq", "To improve a skill you have not used for a while.", "I need to brush up on my grammar before the test.", "Testdan oldin grammatikamni yangilab olishim kerak.", ["brush up on my English", "brush up on the basics"], "🪥"),
    s(t, "mock test", "/ˈmɒk ˌtest/", "B2", "neutral", "sinov imtihoni", "A practice exam that copies the real one.", "I took a mock test every Saturday before my IELTS.", "IELTSdan oldin har shanba sinov imtihoni topshirardim.", ["take a mock test", "mock exams"], "📝"),
    s(t, "a steep learning curve", "/ə ˌstiːp ˈlɜːnɪŋ kɜːv/", "C1", "neutral", "tez va qiyin o'rganish jarayoni", "A situation where you must learn a lot quickly.", "My first year at university was a steep learning curve.", "Universitetdagi birinchi yilim tez va qiyin o'rganish jarayoni bo'ldi.", ["a steep learning curve"], "📈"),
    s(t, "teacher's pet", "/ˌtiːtʃəz ˈpet/", "B2", "informal", "o'qituvchining erka o'quvchisi", "A student the teacher seems to like more than others.", "Everyone called him the teacher's pet because he always sat at the front.", "Hamma uni o'qituvchining erkasi derdi, chunki u doim oldinda o'tirardi.", ["the teacher's pet"], "🍎"),
  ],
  idioms: [
    idiom(t, "hit the books", "jiddiy o'qishga kirishmoq", "To start studying hard.", "Exams start next week, so I really need to hit the books.", "Talking about exam preparation.", "informal"),
    idiom(t, "burn the midnight oil", "tun bo'yi ishlamoq", "To work or study late into the night.", "I burned the midnight oil to finish my dissertation.", "Describing hard study before a deadline.", "neutral"),
    idiom(t, "a piece of cake", "juda oson ish", "Something very easy.", "The listening section was a piece of cake for me.", "Saying a test or task was easy.", "informal", "Very common; don't overuse it in one answer."),
    idiom(t, "learn the hard way", "achchiq tajribadan o'rganmoq", "To learn something through a bad experience.", "I learned the hard way that cramming doesn't work.", "Talking about mistakes you learned from.", "neutral"),
    idiom(t, "put your thinking cap on", "yaxshilab o'ylab ko'rmoq", "To think seriously about a problem.", "This question is tricky, so put your thinking cap on.", "Encouraging someone to think carefully.", "informal", "Sounds a little childish; best used playfully."),
  ],
  dialogue: [
    { speaker: "A", line: "Are you a student or do you work?" },
    { speaker: "B", line: "I'm a student. I'm planning to major in economics next year." },
    { speaker: "A", line: "What was your favourite subject at school?" },
    { speaker: "B", line: "History. My teacher was strict, but she made lessons really hands-on." },
    { speaker: "A", line: "How do you prepare for exams?" },
    { speaker: "B", line: "I used to cram, but I learned the hard way. Now I take a mock test every week." },
    { speaker: "A", line: "Is studying hard for you?" },
    { speaker: "B", line: "Sometimes I fall behind, so I hit the books at weekends to keep up with the class." },
  ],
};
