import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "entertainment";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "go to the cinema", "/ɡəʊ tə ðə ˈsɪnəmə/", "A2", "neutral", "kinoga bormoq", "To watch a film at a cinema.", "We go to the cinema about once a month.", "Oyda bir marta kinoga boramiz.", ["go to the cinema"], "🎬"),
    s(t, "binge-watch", "/ˈbɪndʒ wɒtʃ/", "B2", "informal", "ketma-ket ko'p qism tomosha qilmoq", "To watch many episodes of a series in one go.", "I sometimes binge-watch a whole series at the weekend.", "Ba'zan dam olish kunlari butun serialni ketma-ket tomosha qilaman.", ["binge-watch a series"], "📺"),
    s(t, "streaming service", "/ˈstriːmɪŋ ˌsɜːvɪs/", "B1", "neutral", "striming xizmati", "An app that lets you watch films and shows online.", "Most of my friends use a streaming service instead of TV.", "Do'stlarimning ko'pi televizor o'rniga striming xizmatidan foydalanadi.", ["subscribe to a streaming service"], "▶️"),
    s(t, "blockbuster", "/ˈblɒkbʌstə/", "B2", "neutral", "blokbaster", "A very popular and successful film.", "I'm not a big fan of Hollywood blockbusters.", "Gollivud blokbasterlarining katta muxlisi emasman.", ["a summer blockbuster"], "💥"),
    s(t, "plot", "/plɒt/", "B1", "neutral", "syujet", "The story of a film or book.", "The plot was hard to follow but very clever.", "Syujetni kuzatib borish qiyin, lekin juda aqlli edi.", ["the plot is", "a gripping plot"], "🧩"),
    s(t, "plot twist", "/ˈplɒt twɪst/", "B2", "neutral", "kutilmagan burilish", "An unexpected change in the story.", "The plot twist at the end really surprised me.", "Oxiridagi kutilmagan burilish meni chindan hayratda qoldirdi.", ["an amazing plot twist"], "🌀"),
    s(t, "spoiler", "/ˈspɔɪlə/", "B2", "informal", "spoyler", "Information that tells you what happens before you watch.", "Please don't give me a spoiler; I haven't seen it yet!", "Iltimos, spoyler aytmang; hali ko'rganim yo'q!", ["no spoilers", "a spoiler alert"], "🤫"),
    s(t, "sitcom", "/ˈsɪtkɒm/", "B1", "neutral", "situatsion komediya", "A funny TV series about the same characters in everyday situations.", "I watch an old sitcom to relax before bed.", "Uxlashdan oldin tinchlanish uchun eski sitkom tomosha qilaman.", ["a popular sitcom"], "😆"),
    s(t, "documentary", "/ˌdɒkjuˈmentri/", "B1", "neutral", "hujjatli film", "A film about real events or facts.", "I watched a fascinating documentary about the Aral Sea.", "Orol dengizi haqidagi qiziqarli hujjatli filmni ko'rdim.", ["a nature documentary"], "🎥"),
    s(t, "gripping", "/ˈɡrɪpɪŋ/", "B2", "neutral", "maroqli, o'ziga tortadigan", "So exciting that you cannot stop watching.", "It's a gripping thriller from start to finish.", "Bu boshidan oxirigacha o'ziga tortadigan triller.", ["a gripping story", "absolutely gripping"], "🫨"),
    s(t, "overrated", "/ˌəʊvəˈreɪtɪd/", "B2", "informal", "ortiqcha maqtalgan", "Not as good as people say.", "Honestly, I think that film is overrated.", "Rostini aytsam, o'sha film ortiqcha maqtalgan deb o'ylayman.", ["totally overrated"], "👎"),
    s(t, "underrated", "/ˌʌndəˈreɪtɪd/", "B2", "informal", "qadri yetilmagan", "Better than people think.", "Uzbek cinema is really underrated.", "O'zbek kinosi haqiqatan qadri yetilmagan.", ["really underrated"], "💎"),
    s(t, "special effects", "/ˌspeʃl ɪˈfekts/", "B1", "neutral", "maxsus effektlar", "Images or sounds in a film made by computers or tricks.", "The special effects were amazing, but the story was weak.", "Maxsus effektlar ajoyib edi, lekin hikoya zaif edi.", ["amazing special effects"], "✨"),
    s(t, "soundtrack", "/ˈsaʊndtræk/", "B1", "neutral", "film musiqasi", "The music from a film.", "I still listen to the soundtrack from that film.", "Hali ham o'sha filmning musiqasini tinglayman.", ["a great soundtrack"], "🎼"),
    s(t, "box office", "/ˈbɒks ˌɒfɪs/", "B2", "neutral", "kassa (film daromadi)", "Money earned by a film in cinemas.", "The film was a huge success at the box office.", "Film kassada katta muvaffaqiyat qozondi.", ["a box office hit", "box office success"], "🎟️"),
    s(t, "starring", "/ˈstɑːrɪŋ/", "B1", "neutral", "bosh rolda", "Having a particular actor in the main role.", "It's a comedy starring my favourite actor.", "Bu sevimli aktyorim bosh roldagi komediya.", ["a film starring"], "⭐"),
    s(t, "subtitles", "/ˈsʌbtaɪtlz/", "B1", "neutral", "subtitrlar", "Words on the screen that translate what is said.", "I watch English films with subtitles to improve my listening.", "Tinglashimni yaxshilash uchun ingliz filmlarini subtitrlar bilan ko'raman.", ["with subtitles", "English subtitles"], "💬"),
    s(t, "a must-see", "/ə ˌmʌst ˈsiː/", "B2", "informal", "albatta ko'rish kerak bo'lgan narsa", "Something so good that everyone should watch it.", "That new animated film is a must-see.", "O'sha yangi multfilmni albatta ko'rish kerak.", ["a must-see film"], "❗"),
    s(t, "tearjerker", "/ˈtɪədʒɜːkə/", "C1", "informal", "yig'latadigan film", "A film or story that makes people cry.", "Be careful: the film is a tearjerker, so bring tissues.", "Ehtiyot bo'ling: film yig'latadigan, ro'mol olib keling.", ["a real tearjerker"], "😭"),
    s(t, "live concert", "/ˌlaɪv ˈkɒnsət/", "B1", "neutral", "jonli konsert", "A music performance you watch in person.", "Nothing beats the atmosphere of a live concert.", "Jonli konsert muhitiga hech narsa yetmaydi.", ["go to a live concert"], "🎤"),
    s(t, "theatre", "/ˈθɪətə/", "B1", "neutral", "teatr", "A building where plays are performed, or plays in general.", "I went to the theatre for the first time last year.", "O'tgan yili birinchi marta teatrga bordim.", ["go to the theatre"], "🎭"),
    s(t, "stand-up comedy", "/ˌstænd ʌp ˈkɒmədi/", "B2", "neutral", "stend-ap komediya", "A performance where a comedian tells jokes to an audience.", "Stand-up comedy is becoming popular in Tashkent.", "Toshkentda stend-ap komediya ommalashmoqda.", ["watch stand-up comedy"], "🎙️"),
    s(t, "video games", "/ˈvɪdiəʊ ɡeɪmz/", "A2", "neutral", "video o'yinlar", "Electronic games played on a computer, console or phone.", "My brother plays video games for hours.", "Akam soatlab video o'yinlar o'ynaydi.", ["play video games"], "🕹️"),
    s(t, "can't stand", "/kɑːnt ˈstænd/", "B1", "informal", "toqat qilolmaslik", "To dislike something very much.", "I can't stand horror films; they give me nightmares.", "Qo'rqinchli filmlarga toqat qilolmayman; ular menga dahshatli tushlar ko'rsatadi.", ["can't stand"], "🙅‍♂️"),
    s(t, "keep me on the edge of my seat", "/kiːp miː ɒn ði ˌedʒ əv maɪ ˈsiːt/", "B2", "informal", "nafasimni ichimga yutib o'tiraman", "To make you very excited and unable to relax while watching.", "Good thrillers keep me on the edge of my seat.", "Yaxshi trillerlar meni nafasimni ichimga yutib o'tirishga majbur qiladi.", ["keep you on the edge of your seat"], "🪑"),
  ],
  idioms: [
    idiom(t, "steal the show", "barchaning diqqatini o'ziga tortmoq", "To be the best or most noticed part of a performance.", "The young actor stole the show.", "Praising a performer.", "neutral"),
    idiom(t, "a household name", "hammaga tanish ism", "A person or thing that everyone knows.", "After the film, she became a household name.", "Talking about fame.", "neutral"),
    idiom(t, "get the show on the road", "ishni boshlamoq", "To start an activity or event.", "Everyone's here, so let's get the show on the road.", "Starting something.", "informal"),
    idiom(t, "a hard act to follow", "uni ortda qoldirish qiyin", "Someone or something so good that it's hard to do better.", "The first film was a hard act to follow, so the sequel disappointed.", "Comparing performances.", "neutral"),
    idiom(t, "break a leg", "omad! (sahna oldidan)", "Good luck, said to performers.", "Your play starts in ten minutes. Break a leg!", "Wishing a performer luck.", "informal", "Only for performances; don't use it literally!"),
  ],
  dialogue: [
    { speaker: "A", line: "What do you do for entertainment?" },
    { speaker: "B", line: "Mostly films. I binge-watch series on a streaming service at weekends." },
    { speaker: "A", line: "What kind of films do you like?" },
    { speaker: "B", line: "Thrillers. A gripping plot really keeps me on the edge of my seat." },
    { speaker: "A", line: "Any you didn't like?" },
    { speaker: "B", line: "I can't stand horror films. And some blockbusters are overrated." },
    { speaker: "A", line: "Do you go to the cinema?" },
    { speaker: "B", line: "About once a month. Last time the young actor really stole the show." },
  ],
};
