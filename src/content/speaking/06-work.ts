import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "work";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "I work as", "/aɪ ˈwɜːk æz/", "A2", "neutral", "...bo'lib ishlayman", "A simple, natural way to say what your job is.", "I work as a receptionist at a hotel in Samarkand.", "Samarqanddagi mehmonxonada qabulxona xodimi bo'lib ishlayman.", ["I work as a teacher", "I currently work as"], "🪪"),
    s(t, "part-time job", "/ˌpɑːt taɪm ˈdʒɒb/", "B1", "neutral", "yarim stavkali ish", "A job where you work fewer hours than a full working week.", "I have a part-time job in a café at weekends.", "Dam olish kunlari kafeda yarim stavkali ishim bor.", ["have a part-time job", "a part-time job in"], "☕"),
    s(t, "full-time", "/ˌfʊl ˈtaɪm/", "B1", "neutral", "to'liq stavkada", "Working for the whole of a normal working week.", "After graduation, I want to work full-time.", "Bitirgandan keyin to'liq stavkada ishlashni xohlayman.", ["work full-time", "a full-time position"], "🕘"),
    s(t, "dream job", "/ˈdriːm dʒɒb/", "B1", "informal", "orzuimdagi ish", "The job you would most like to have.", "My dream job would be working for an international airline.", "Orzuimdagi ish xalqaro aviakompaniyada ishlash bo'lardi.", ["my dream job", "land your dream job"], "🌠"),
    s(t, "colleague", "/ˈkɒliːɡ/", "B1", "neutral", "hamkasb", "A person you work with.", "My colleagues are really friendly and helpful.", "Hamkasblarim juda samimiy va yordamga tayyor.", ["a colleague of mine", "my colleagues"], "🧑‍🤝‍🧑"),
    s(t, "boss", "/bɒs/", "A2", "informal", "boshliq", "The person in charge of you at work.", "My boss lets me work from home on Fridays.", "Boshlig'im jumada uydan ishlashimga ruxsat beradi.", ["my boss", "a good boss"], "👔"),
    s(t, "work long hours", "/wɜːk ˌlɒŋ ˈaʊəz/", "B1", "neutral", "uzoq soatlab ishlamoq", "To work much more than eight hours a day.", "Doctors often work long hours, especially at night.", "Shifokorlar, ayniqsa tunda, ko'pincha uzoq soatlab ishlaydi.", ["work long hours", "long working hours"], "⌛"),
    s(t, "nine-to-five", "/ˌnaɪn tə ˈfaɪv/", "B2", "informal", "odatiy ish kuni (9 dan 5 gacha)", "A regular office job with normal working hours.", "I don't want a nine-to-five; I'd rather be my own boss.", "Odatiy ish kunini xohlamayman; o'zimga o'zim boshliq bo'lishni afzal ko'raman.", ["a nine-to-five job", "the nine-to-five routine"], "🏢"),
    s(t, "be my own boss", "/bi maɪ ˌəʊn ˈbɒs/", "B1", "informal", "o'zimga o'zim xo'jayin bo'lmoq", "To run your own business and not work for someone else.", "One day I'd love to be my own boss and open a bakery.", "Bir kun o'zimga o'zim xo'jayin bo'lib, novvoyxona ochishni xohlardim.", ["be your own boss"], "🧁"),
    s(t, "job interview", "/ˈdʒɒb ˌɪntəvjuː/", "B1", "neutral", "ishga suhbat", "A formal meeting where an employer asks you questions to decide whether to give you a job.", "I was so nervous before my first job interview.", "Birinchi ishga suhbatimdan oldin juda hayajonlangandim.", ["have a job interview", "prepare for a job interview"], "🎤"),
    s(t, "apply for", "/əˈplaɪ fə/", "B1", "neutral", "...ga ariza topshirmoq", "To formally ask for a job, usually by sending a CV.", "I'm going to apply for a job at a bank.", "Bankdagi ishga ariza topshirmoqchiman.", ["apply for a job", "apply for a position"], "📨"),
    s(t, "get hired", "/ɡet ˈhaɪəd/", "B2", "informal", "ishga qabul qilinmoq", "To be given a job.", "Good English can help you get hired faster.", "Yaxshi ingliz tili ishga tezroq qabul qilinishingizga yordam beradi.", ["get hired by", "get hired as"], "✅"),
    s(t, "quit my job", "/kwɪt maɪ ˈdʒɒb/", "B1", "informal", "ishdan bo'shamoq", "To leave your job because you decide to.", "I quit my job last year to go back to university.", "O'tgan yili universitetga qaytish uchun ishdan bo'shadim.", ["quit your job", "thinking of quitting"], "🚪"),
    s(t, "well-paid", "/ˌwel ˈpeɪd/", "B1", "neutral", "yaxshi maoshli", "Giving a good salary.", "Programming is a well-paid job in Uzbekistan now.", "Dasturlash hozir O'zbekistonda yaxshi maoshli ish.", ["a well-paid job", "badly paid"], "💵"),
    s(t, "stressful", "/ˈstresfl/", "B1", "neutral", "asabiy, stressli", "Making you feel worried and under pressure.", "Working in a hospital can be very stressful.", "Shifoxonada ishlash juda stressli bo'lishi mumkin.", ["really stressful", "a stressful job"], "😰"),
    s(t, "fulfilling", "/fʊlˈfɪlɪŋ/", "B2", "neutral", "qoniqish beradigan, mazmunli", "Making you feel happy because you are doing something useful.", "Teaching children is hard, but it's really fulfilling.", "Bolalarni o'qitish qiyin, lekin juda mazmunli.", ["a fulfilling career", "really fulfilling"], "🌻"),
    s(t, "climb the career ladder", "/ˌklaɪm ðə kəˈrɪə ˌlædə/", "B2", "neutral", "martaba pog'onalaridan ko'tarilmoq", "To move up to higher positions in your job over time.", "He wants to climb the career ladder quickly.", "U martaba pog'onalaridan tez ko'tarilishni xohlaydi.", ["climb the career ladder"], "🪜"),
    s(t, "work from home", "/wɜːk frəm ˈhəʊm/", "B1", "neutral", "uydan ishlamoq", "To do your job at home instead of in an office.", "I work from home twice a week, which saves a lot of time.", "Haftada ikki marta uydan ishlayman, bu ko'p vaqtni tejaydi.", ["work from home", "working from home"], "🏡"),
    s(t, "commute", "/kəˈmjuːt/", "B2", "neutral", "ishga qatnov", "The journey you make to work and back every day.", "My commute is only fifteen minutes by metro.", "Ishga qatnovim metroda atigi o'n besh daqiqa.", ["a long commute", "my daily commute"], "🚇"),
    s(t, "day off", "/ˌdeɪ ˈɒf/", "B1", "neutral", "dam olish kuni", "A day when you do not have to go to work.", "On my day off, I usually visit my parents.", "Dam olish kunimda odatda ota-onamni ko'rgani boraman.", ["take a day off", "on my day off"], "🛌"),
    s(t, "deal with customers", "/ˈdiːl wɪð ˈkʌstəməz/", "B1", "neutral", "mijozlar bilan ishlamoq", "To talk to and help people who buy from a business.", "I enjoy jobs where I deal with customers every day.", "Har kuni mijozlar bilan ishlaydigan ishlar menga yoqadi.", ["deal with customers", "deal with complaints"], "🛎️"),
    s(t, "team player", "/ˈtiːm ˌpleɪə/", "B2", "neutral", "jamoada yaxshi ishlaydigan odam", "Someone who works well with other people.", "I'm a team player, so I prefer working in groups.", "Men jamoada yaxshi ishlayman, shuning uchun guruhda ishlashni afzal ko'raman.", ["a good team player"], "🏉"),
    s(t, "on the job", "/ˌɒn ðə ˈdʒɒb/", "B2", "neutral", "ish jarayonida", "While working, rather than in a classroom.", "I learned most of my skills on the job.", "Ko'nikmalarimning ko'pini ish jarayonida o'rgandim.", ["learn on the job", "on-the-job training"], "🧰"),
    s(t, "run a business", "/rʌn ə ˈbɪznəs/", "B1", "neutral", "biznes yuritmoq", "To manage and control a company.", "It's hard to run a business and study at the same time.", "Bir vaqtning o'zida biznes yuritish va o'qish qiyin.", ["run a small business", "run a family business"], "🔧"),
    s(t, "job hunting", "/ˈdʒɒb ˌhʌntɪŋ/", "B2", "informal", "ish qidirish", "The activity of looking for a job.", "Job hunting can be really tiring after university.", "Universitetdan keyin ish qidirish juda charchatishi mumkin.", ["go job hunting", "job hunting online"], "🔎"),
  ],
  idioms: [
    idiom(t, "snowed under", "ishga ko'milib qolgan", "Having too much work to deal with.", "Sorry I didn't call; I've been snowed under at work this week.", "Explaining that you are very busy.", "informal"),
    idiom(t, "call it a day", "ishni tugatmoq (bugunga yetarli)", "To stop working for the day.", "It's eight o'clock. Let's call it a day.", "Ending work or a task.", "informal"),
    idiom(t, "get the sack", "ishdan haydalmoq", "To lose your job because your employer decides to end it.", "He got the sack for arriving late every day.", "Talking about being dismissed.", "informal", "Informal; in formal situations say 'be dismissed'."),
    idiom(t, "a foot in the door", "kirish imkoniyati, birinchi qadam", "A first opportunity in a company or industry that may lead to more.", "The internship gave me a foot in the door at a big company.", "Talking about starting a career.", "informal"),
    idiom(t, "work your fingers to the bone", "tinmay mehnat qilmoq", "To work extremely hard for a long time.", "My parents worked their fingers to the bone to pay for my education.", "Describing very hard work, often by family members.", "neutral"),
  ],
  dialogue: [
    { speaker: "A", line: "Do you work or are you a student?" },
    { speaker: "B", line: "Both, actually. I have a part-time job in a café at weekends." },
    { speaker: "A", line: "Do you enjoy it?" },
    { speaker: "B", line: "Yes. I deal with customers all day, and my colleagues are lovely. But sometimes I'm snowed under." },
    { speaker: "A", line: "What's your dream job?" },
    { speaker: "B", line: "I'd love to be my own boss and run a business, maybe a small bakery." },
    { speaker: "A", line: "Not a nine-to-five, then?" },
    { speaker: "B", line: "Not really. I'd rather do something fulfilling, even if it's stressful at first." },
  ],
};
