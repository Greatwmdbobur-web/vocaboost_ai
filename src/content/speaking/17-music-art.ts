import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "music-art";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "taste in music", "/ˌteɪst ɪn ˈmjuːzɪk/", "B1", "neutral", "musiqiy did", "The kind of music you like.", "My taste in music is quite varied.", "Mening musiqiy didim ancha xilma-xil.", ["have good taste in music", "taste in music"], "🎧"),
    s(t, "catchy", "/ˈkætʃi/", "B1", "informal", "yodda qoladigan, ilashadigan", "Easy to remember and fun to sing.", "The chorus is so catchy; I can't stop singing it.", "Naqarot shunchalik ilashadiki, kuylashni to'xtatolmayman.", ["a catchy tune", "really catchy"], "🎵"),
    s(t, "play an instrument", "/pleɪ ən ˈɪnstrəmənt/", "B1", "neutral", "cholg'u chalmoq", "To make music with a guitar, piano and so on.", "I'd love to play an instrument like the piano.", "Pianino kabi cholg'u chalishni xohlardim.", ["play an instrument"], "🎹"),
    s(t, "sing along", "/sɪŋ əˈlɒŋ/", "B1", "informal", "jo'r bo'lib kuylamoq", "To sing with music you are listening to.", "I always sing along in the car.", "Mashinada doim jo'r bo'lib kuylayman.", ["sing along to"], "🎤"),
    s(t, "tone-deaf", "/ˌtəʊn ˈdef/", "B2", "informal", "musiqiy eshitish qobiliyati yo'q", "Unable to sing in tune or hear differences in notes.", "I love singing, but I'm completely tone-deaf.", "Kuylashni yaxshi ko'raman, lekin butunlay musiqiy eshitishim yo'q.", ["completely tone-deaf"], "🙉"),
    s(t, "traditional music", "/trəˌdɪʃənl ˈmjuːzɪk/", "B1", "neutral", "an'anaviy musiqa", "Old music typical of a country or region.", "I've grown to love traditional music like shashmaqom.", "Shashmaqom kabi an'anaviy musiqani sevib qoldim.", ["Uzbek traditional music"], "🪕"),
    s(t, "live music", "/ˌlaɪv ˈmjuːzɪk/", "B1", "neutral", "jonli musiqa", "Music performed by musicians in front of an audience.", "I prefer cafés with live music.", "Jonli musiqali kafelarni afzal ko'raman.", ["listen to live music"], "🎸"),
    s(t, "playlist", "/ˈpleɪlɪst/", "B1", "neutral", "pleylist", "A list of songs you put together to listen to.", "I made a playlist for running.", "Yugurish uchun pleylist tuzdim.", ["make a playlist", "my running playlist"], "📃"),
    s(t, "lyrics", "/ˈlɪrɪks/", "B1", "neutral", "qo'shiq so'zlari", "The words of a song.", "I learn English from song lyrics.", "Qo'shiq so'zlaridan ingliz tilini o'rganaman.", ["the lyrics of", "meaningful lyrics"], "📝"),
    s(t, "art gallery", "/ˈɑːt ˌɡæləri/", "B1", "neutral", "san'at galereyasi", "A place where paintings and art are shown.", "There's a small art gallery near my house.", "Uyimning yaqinida kichik san'at galereyasi bor.", ["visit an art gallery"], "🖼️"),
    s(t, "exhibition", "/ˌeksɪˈbɪʃn/", "B1", "neutral", "ko'rgazma", "A public show of art or objects.", "I went to a photography exhibition last weekend.", "O'tgan dam olish kuni fotografiya ko'rgazmasiga bordim.", ["an art exhibition", "go to an exhibition"], "🏛️"),
    s(t, "masterpiece", "/ˈmɑːstəpiːs/", "B2", "neutral", "durdona asar", "An excellent work of art.", "Many people think that painting is a masterpiece.", "Ko'pchilik o'sha rasmni durdona asar deb hisoblaydi.", ["a true masterpiece"], "👑"),
    s(t, "artistic", "/ɑːˈtɪstɪk/", "B1", "neutral", "san'atga qobiliyatli", "Good at drawing, painting or creating art.", "I'm not very artistic, but my sister draws beautifully.", "Men unchalik san'atga qobiliyatli emasman, lekin singlim chiroyli chizadi.", ["very artistic", "artistic talent"], "🎨"),
    s(t, "sketch", "/sketʃ/", "B1", "neutral", "eskiz chizmoq", "To draw something quickly and simply.", "I like to sketch people in cafés.", "Kafelarda odamlarning eskizini chizishni yaxshi ko'raman.", ["sketch a portrait", "a quick sketch"], "✏️"),
    s(t, "abstract art", "/ˌæbstrækt ˈɑːt/", "B2", "neutral", "abstrakt san'at", "Art that uses shapes and colours rather than realistic images.", "To be honest, I don't really understand abstract art.", "Rostini aytsam, abstrakt san'atni unchalik tushunmayman.", ["modern abstract art"], "🟥"),
    s(t, "street art", "/ˈstriːt ɑːt/", "B1", "neutral", "ko'cha san'ati", "Art such as murals painted in public places.", "Street art makes the city look more colourful.", "Ko'cha san'ati shaharni rang-barangroq ko'rsatadi.", ["colourful street art"], "🧱"),
    s(t, "music festival", "/ˈmjuːzɪk ˌfestɪvl/", "B1", "neutral", "musiqa festivali", "An event where many bands play, often outdoors.", "I'd love to go to a music festival in Europe.", "Yevropadagi musiqa festivaliga borishni xohlardim.", ["go to a music festival"], "🎪"),
    s(t, "talented", "/ˈtæləntɪd/", "B1", "neutral", "iste'dodli", "Having a natural skill.", "My cousin is a really talented singer.", "Amakivachcham juda iste'dodli xonanda.", ["really talented", "a talented artist"], "🌟"),
    s(t, "relaxing tunes", "/rɪˌlæksɪŋ ˈtjuːnz/", "B1", "informal", "tinchlantiruvchi kuylar", "Calm music that helps you relax.", "I listen to relaxing tunes while I study.", "O'qiyotganimda tinchlantiruvchi kuylar tinglayman.", ["listen to relaxing tunes"], "🎶"),
    s(t, "go to a gig", "/ɡəʊ tu ə ˈɡɪɡ/", "B2", "informal", "konsertga bormoq", "To attend a music performance, usually pop or rock.", "We go to a gig whenever our favourite band plays in town.", "Sevimli guruhimiz shaharda chiqish qilsa, konsertga boramiz.", ["go to a gig"], "🤘"),
    s(t, "creative", "/kriˈeɪtɪv/", "B1", "neutral", "ijodiy", "Good at making new things and having ideas.", "Art lessons helped me become more creative.", "San'at darslari menga ijodkorroq bo'lishga yordam berdi.", ["very creative", "a creative person"], "💡"),
    s(t, "music lessons", "/ˈmjuːzɪk ˌlesnz/", "A2", "neutral", "musiqa darslari", "Classes where you learn to play or sing.", "I took music lessons as a child but gave up.", "Bolaligimda musiqa darslariga qatnaganman, lekin tashladim.", ["take music lessons"], "🎻"),
    s(t, "background music", "/ˈbækɡraʊnd ˌmjuːzɪk/", "B1", "neutral", "fon musiqasi", "Quiet music playing while you do something else.", "I need background music to concentrate.", "Diqqatimni jamlash uchun fon musiqasi kerak.", ["play background music"], "🔉"),
    s(t, "hum", "/hʌm/", "B1", "neutral", "g'o'ng'illab kuylamoq", "To sing with closed lips.", "My dad likes to hum old songs while he cooks.", "Dadam ovqat pishirayotganda eski qo'shiqlarni g'o'ng'illab kuylashni yaxshi ko'radi.", ["hum a tune"], "😗"),
    s(t, "craft", "/krɑːft/", "B1", "neutral", "hunarmandchilik", "Making things by hand, such as pottery or embroidery.", "Pottery is a traditional craft in Rishtan.", "Kulolchilik Rishtonda an'anaviy hunarmandchilikdir.", ["traditional crafts", "arts and crafts"], "🏺"),
  ],
  idioms: [
    idiom(t, "music to my ears", "qulog'imga xush yoqadigan gap", "Very welcome news.", "No homework this weekend? That's music to my ears!", "Reacting to good news.", "informal"),
    idiom(t, "face the music", "oqibatiga javob bermoq", "To accept the bad results of your actions.", "I broke the vase, so I had to face the music.", "Talking about accepting consequences.", "informal"),
    idiom(t, "strike a chord", "yurakka yetib bormoq", "To make people feel sympathy or emotion.", "The song's lyrics really struck a chord with me.", "Describing emotional connection.", "neutral"),
    idiom(t, "a work of art", "san'at asari (juda chiroyli narsa)", "Something made with great skill and beauty.", "My grandmother's embroidery is a work of art.", "Praising something beautiful.", "neutral"),
    idiom(t, "beauty is in the eye of the beholder", "go'zallik ko'ruvchining ko'zida", "Different people find different things beautiful.", "I don't like modern art, but beauty is in the eye of the beholder.", "Politely disagreeing about taste.", "neutral"),
  ],
  dialogue: [
    { speaker: "A", line: "What kind of music do you like?" },
    { speaker: "B", line: "My taste in music is quite varied, but I've grown to love traditional music." },
    { speaker: "A", line: "Do you play an instrument?" },
    { speaker: "B", line: "I took music lessons as a child, but I gave up. I'm a bit tone-deaf!" },
    { speaker: "A", line: "Are you interested in art?" },
    { speaker: "B", line: "Yes, I like to sketch, and I often visit a small art gallery near my house." },
    { speaker: "A", line: "What about modern art?" },
    { speaker: "B", line: "I don't really understand abstract art, but beauty is in the eye of the beholder." },
  ],
};
