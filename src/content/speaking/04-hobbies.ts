import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "hobbies";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "take up", "/teɪk ˈʌp/", "B1", "neutral", "(yangi mashg'ulotni) boshlamoq", "To start doing a new activity or hobby.", "I'd love to take up chess; my grandfather plays every evening.", "Shaxmatni boshlashni juda xohlayman; bobom har kuni kechqurun o'ynaydi.", ["take up a hobby", "take up painting"], "♟️"),
    s(t, "give up", "/ɡɪv ˈʌp/", "B1", "neutral", "tashlamoq, voz kechmoq", "To stop doing an activity.", "I had to give up the guitar when I started university.", "Universitetga kirganimda gitarani tashlashga majbur bo'ldim.", ["give up a hobby", "give something up"], "🛑"),
    s(t, "keen on", "/ˈkiːn ɒn/", "B1", "neutral", "...ga qiziqmoq, yaxshi ko'rmoq", "Very interested in or enthusiastic about something.", "I'm really keen on photography, especially street photos.", "Men fotografiyaga, ayniqsa ko'cha suratlariga juda qiziqaman.", ["really keen on", "not very keen on"], "📷"),
    s(t, "passionate about", "/ˈpæʃənət əˌbaʊt/", "B2", "neutral", "...ga ishtiyoqli", "Having very strong feelings of enthusiasm for something.", "My brother is passionate about cooking; he makes plov every Sunday.", "Akam pazandalikka ishtiyoqli; har yakshanba palov pishiradi.", ["passionate about music", "truly passionate about"], "❤️‍🔥"),
    s(t, "pastime", "/ˈpɑːstaɪm/", "B2", "neutral", "bo'sh vaqtdagi mashg'ulot", "An activity you do regularly for enjoyment.", "Reading has always been my favourite pastime.", "Kitob o'qish har doim sevimli mashg'ulotim bo'lgan.", ["a popular pastime", "a favourite pastime"], "📚"),
    s(t, "unwind", "/ʌnˈwaɪnd/", "B2", "neutral", "dam olmoq, bo'shashmoq", "To relax after work or stress.", "Gardening helps me unwind after a long day.", "Bog'dorchilik uzoq kundan keyin dam olishimga yordam beradi.", ["unwind after work", "a way to unwind"], "🧘"),
    s(t, "get into", "/ɡet ˈɪntə/", "B1", "informal", "...ga qiziqib qolmoq", "To become interested in an activity.", "I started to get into running during lockdown.", "Karantin paytida yugurishga qiziqa boshladim.", ["get into something", "how did you get into"], "🏃"),
    s(t, "do it for fun", "/duː ɪt fə ˈfʌn/", "B1", "informal", "shunchaki zavq uchun qilmoq", "To do something for pleasure, not for money or competition.", "I'm not a professional artist; I just do it for fun.", "Men professional rassom emasman; shunchaki zavq uchun chizaman.", ["just for fun", "purely for fun"], "🎈"),
    s(t, "time-consuming", "/ˈtaɪm kənˌsjuːmɪŋ/", "B2", "neutral", "ko'p vaqt oladigan", "Taking a lot of time.", "Embroidery is beautiful but very time-consuming.", "Kashtachilik chiroyli, lekin juda ko'p vaqt oladi.", ["quite time-consuming", "a time-consuming hobby"], "⏳"),
    s(t, "relaxing", "/rɪˈlæksɪŋ/", "B1", "neutral", "tinchlantiruvchi", "Making you feel calm and comfortable.", "I find fishing really relaxing.", "Baliq ovini juda tinchlantiruvchi deb bilaman.", ["really relaxing", "find something relaxing"], "🎣"),
    s(t, "challenging", "/ˈtʃælɪndʒɪŋ/", "B2", "neutral", "qiyin, sinovli", "Difficult in an interesting way that tests your ability.", "Learning to play the dutar was challenging but rewarding.", "Dutor chalishni o'rganish qiyin, lekin samarali bo'ldi.", ["challenging but rewarding", "physically challenging"], "🧗"),
    s(t, "rewarding", "/rɪˈwɔːdɪŋ/", "B2", "neutral", "qoniqish beradigan", "Giving you satisfaction and a feeling of achievement.", "Volunteering at the animal shelter is really rewarding.", "Hayvonlar boshpanasida ko'ngilli bo'lish juda qoniqish beradi.", ["really rewarding", "a rewarding experience"], "🏆"),
    s(t, "creative outlet", "/kriˌeɪtɪv ˈaʊtlet/", "C1", "neutral", "ijodiy ifoda vositasi", "An activity that lets you express your ideas or feelings.", "Writing poems is a creative outlet for me.", "She'r yozish men uchun ijodiy ifoda vositasidir.", ["a creative outlet for", "need a creative outlet"], "🎨"),
    s(t, "I've been doing it for", "/aɪv bɪn ˈduːɪŋ ɪt fə/", "B1", "neutral", "...dan beri shug'ullanaman", "A useful frame to say how long you have had a hobby.", "I've been doing it for about five years now.", "Taxminan besh yildan beri shug'ullanaman.", ["I've been doing it for years", "I've been doing it since"], "📅"),
    s(t, "a big fan of", "/ə bɪɡ ˈfæn əv/", "B1", "informal", "...ning katta muxlisi", "Someone who likes something very much.", "I'm a big fan of board games; we play them every weekend.", "Men stol o'yinlarining katta muxlisiman; har dam olish kuni o'ynaymiz.", ["a big fan of", "not a big fan of"], "🎲"),
    s(t, "collect", "/kəˈlekt/", "B1", "neutral", "yig'moq, kolleksiya qilmoq", "To bring together things of one type as a hobby.", "When I was a kid, I used to collect stamps.", "Bolaligimda marka yig'ardim.", ["collect stamps", "collect coins"], "🪙"),
    s(t, "outdoor activities", "/ˌaʊtdɔːr ækˈtɪvətiz/", "B1", "neutral", "ochiq havodagi mashg'ulotlar", "Hobbies you do outside, such as hiking or camping.", "In summer, I prefer outdoor activities like hiking in the Chimgan mountains.", "Yozda Chimyon tog'larida sayr qilish kabi ochiq havodagi mashg'ulotlarni afzal ko'raman.", ["enjoy outdoor activities", "outdoor activities like"], "🏕️"),
    s(t, "indoor person", "/ˈɪndɔː ˌpɜːsn/", "B1", "informal", "uyda o'tirishni yoqtiradigan odam", "Someone who prefers to stay inside rather than go outside.", "I'm more of an indoor person; I love reading and video games.", "Men ko'proq uyda o'tirishni yoqtiradigan odamman; kitob va video o'yinlarni yaxshi ko'raman.", ["more of an indoor person"], "🛋️"),
    s(t, "learn the ropes", "/lɜːn ðə ˈrəʊps/", "B2", "informal", "ishning ko'zini o'rganmoq", "To learn the basic skills of a new activity.", "It took me a few months to learn the ropes in rock climbing.", "Qoyaga chiqishda ishning ko'zini o'rganishim uchun bir necha oy kerak bo'ldi.", ["learn the ropes", "show somebody the ropes"], "🪢"),
    s(t, "self-taught", "/ˌself ˈtɔːt/", "B2", "neutral", "o'zi o'rgangan", "Having learned a skill without a teacher.", "I'm self-taught; I learned guitar from online videos.", "Men o'zim o'rganganman; gitarani onlayn videolardan o'rgandim.", ["completely self-taught", "a self-taught musician"], "📺"),
    s(t, "join a club", "/ˌdʒɔɪn ə ˈklʌb/", "B1", "neutral", "to'garakka qo'shilmoq", "To become a member of a group that meets to do an activity.", "I decided to join a club for amateur photographers at my university.", "Universitetimdagi havaskor fotograflar to'garagiga qo'shilishga qaror qildim.", ["join a book club", "join a sports club"], "🏷️"),
    s(t, "kill time", "/kɪl ˈtaɪm/", "B1", "informal", "vaqt o'tkazmoq (zerikmaslik uchun)", "To do something while you are waiting so time passes faster.", "I play puzzle games on my phone to kill time on the metro.", "Metroda vaqt o'tkazish uchun telefonimda boshqotirma o'ynayman.", ["kill time by", "just to kill time"], "📱"),
    s(t, "addictive", "/əˈdɪktɪv/", "B2", "neutral", "o'ziga qaram qiladigan", "So enjoyable that it is hard to stop doing.", "Video games can be quite addictive, so I limit my time.", "Video o'yinlar ancha o'ziga qaram qilishi mumkin, shuning uchun vaqtimni cheklayman.", ["quite addictive", "highly addictive"], "🎮"),
    s(t, "on a budget", "/ɒn ə ˈbʌdʒɪt/", "B2", "neutral", "kam xarajat bilan", "Using only a small amount of money.", "Hiking is a great hobby if you're on a budget.", "Agar kam pulingiz bo'lsa, piyoda sayr ajoyib mashg'ulot.", ["on a tight budget", "a hobby on a budget"], "💰"),
    s(t, "broaden my horizons", "/ˌbrɔːdn maɪ həˈraɪznz/", "B2", "neutral", "dunyoqarashimni kengaytirmoq", "To learn about new things and experiences.", "Learning languages has helped me broaden my horizons.", "Tillarni o'rganish dunyoqarashimni kengaytirishga yordam berdi.", ["broaden your horizons"], "🌅"),
  ],
  idioms: [
    idiom(t, "a labour of love", "jon dildan qilingan ish", "Hard work done for pleasure, not for money.", "Restoring my grandfather's old car was a labour of love.", "Describing a hobby that takes a lot of effort.", "neutral"),
    idiom(t, "practice makes perfect", "mashq mahoratga olib keladi", "If you do something regularly, you will become very good at it.", "I play the piano every day. Practice makes perfect!", "Encouraging yourself or others to keep practising.", "neutral", "Very common; use it once, naturally, rather than as a memorised line."),
    idiom(t, "get the hang of", "...ning ko'zini topmoq", "To learn how to do something, especially after some practice.", "Knitting was hard at first, but I soon got the hang of it.", "Talking about learning a new skill.", "informal"),
    idiom(t, "my cup of tea", "didimga mos, yoqadigan narsa", "Something you like or are interested in.", "Horror films aren't really my cup of tea.", "Saying politely what you don't enjoy.", "informal", "Mostly used in the negative: 'not my cup of tea'."),
    idiom(t, "lose track of time", "vaqtni unutib qo'ymoq", "To become so involved in something that you forget about time.", "When I'm painting, I completely lose track of time.", "Showing how much you enjoy a hobby.", "neutral"),
  ],
  dialogue: [
    { speaker: "A", line: "What do you like doing in your free time?" },
    { speaker: "B", line: "I'm really keen on photography. It's my favourite pastime." },
    { speaker: "A", line: "How did you get into it?" },
    { speaker: "B", line: "I took up photography three years ago. I'm self-taught, mostly from online videos." },
    { speaker: "A", line: "Is it difficult?" },
    { speaker: "B", line: "It was challenging at first, but I soon got the hang of it. Now it's really rewarding." },
    { speaker: "A", line: "Is there any hobby you don't enjoy?" },
    { speaker: "B", line: "Video games aren't my cup of tea. I'd rather do outdoor activities." },
  ],
};
