import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "books";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "bookworm", "/ˈbʊkwɜːm/", "B1", "informal", "kitobxon, kitob qurti", "Someone who loves reading.", "I've been a bookworm since I was a child.", "Bolaligimdan beri kitob qurtiman.", ["a real bookworm"], "🐛"),
    s(t, "page-turner", "/ˈpeɪdʒ ˌtɜːnə/", "B2", "informal", "qo'ldan qo'ymay o'qiladigan kitob", "A book so exciting that you want to keep reading.", "The novel is a real page-turner.", "Roman haqiqatan qo'ldan qo'ymay o'qiladigan kitob.", ["a real page-turner"], "📖"),
    s(t, "can't put it down", "/kɑːnt ˌpʊt ɪt ˈdaʊn/", "B1", "informal", "qo'ldan qo'yolmaslik", "So interesting you keep reading.", "This thriller is so good that I can't put it down.", "Bu triller shunchalik yaxshiki, qo'ldan qo'yolmayman.", ["couldn't put it down"], "✋"),
    s(t, "fiction", "/ˈfɪkʃn/", "B1", "neutral", "badiiy adabiyot", "Stories about imaginary people and events.", "I mostly read fiction, especially detective stories.", "Asosan badiiy adabiyot, ayniqsa detektiv hikoyalar o'qiyman.", ["read fiction", "science fiction"], "🐉"),
    s(t, "non-fiction", "/ˌnɒn ˈfɪkʃn/", "B1", "neutral", "ilmiy-ommabop adabiyot", "Books about real facts, people and events.", "Lately I've been reading more non-fiction.", "So'nggi paytlarda ko'proq ilmiy-ommabop kitoblar o'qiyapman.", ["non-fiction books"], "📚"),
    s(t, "novel", "/ˈnɒvl/", "B1", "neutral", "roman", "A long story in a book.", "My favourite novel is 'Days Gone By' by Abdulla Qodiriy.", "Sevimli romanim Abdulla Qodiriyning 'O'tkan kunlar'i.", ["a historical novel", "a classic novel"], "📕"),
    s(t, "author", "/ˈɔːθə/", "B1", "neutral", "muallif", "The writer of a book.", "Who is your favourite author?", "Sevimli muallifingiz kim?", ["a famous author", "my favourite author"], "✒️"),
    s(t, "e-book", "/ˈiː bʊk/", "B1", "neutral", "elektron kitob", "A book you read on a screen.", "An e-book is convenient when I travel.", "Sayohat qilganimda elektron kitob qulay.", ["read an e-book", "e-book reader"], "📱"),
    s(t, "paperback", "/ˈpeɪpəbæk/", "B2", "neutral", "yumshoq muqovali kitob", "A book with a soft cover.", "I prefer a paperback to an e-book.", "Elektron kitobdan ko'ra yumshoq muqovali kitobni afzal ko'raman.", ["in paperback"], "📒"),
    s(t, "audiobook", "/ˈɔːdiəʊbʊk/", "B1", "neutral", "audiokitob", "A recording of a book being read aloud.", "I listen to an audiobook on my way to work.", "Ishga ketayotib audiokitob tinglayman.", ["listen to an audiobook"], "🎧"),
    s(t, "bedtime story", "/ˈbedtaɪm ˌstɔːri/", "A2", "neutral", "uxlash oldidan ertak", "A story read to children before they sleep.", "My mum read me a bedtime story every night.", "Onam har kecha menga uxlash oldidan ertak o'qib berardi.", ["read a bedtime story"], "🌛"),
    s(t, "character", "/ˈkærəktə/", "B1", "neutral", "qahramon, personaj", "A person in a story.", "The main character is a young girl from a small village.", "Bosh qahramon kichik qishloqdan chiqqan yosh qiz.", ["the main character", "a likeable character"], "🧑"),
    s(t, "set in", "/ˈset ɪn/", "B2", "neutral", "...da sodir bo'ladigan", "Taking place in a particular time or place.", "The story is set in nineteenth-century Kokand.", "Voqealar o'n to'qqizinchi asr Qo'qonida sodir bo'ladi.", ["set in the future", "set in London"], "🗺️"),
    s(t, "based on a true story", "/ˌbeɪst ɒn ə ˌtruː ˈstɔːri/", "B1", "neutral", "haqiqiy voqeaga asoslangan", "Telling events that really happened.", "The book is based on a true story.", "Kitob haqiqiy voqeaga asoslangan.", ["based on a true story"], "📜"),
    s(t, "borrow from the library", "/ˌbɒrəʊ frəm ðə ˈlaɪbrəri/", "B1", "neutral", "kutubxonadan olmoq", "To take a book from a library for a time.", "I usually borrow from the library instead of buying books.", "Odatda kitob sotib olish o'rniga kutubxonadan olaman.", ["borrow books from the library"], "🏛️"),
    s(t, "bestseller", "/ˌbestˈselə/", "B2", "neutral", "eng ko'p sotilgan kitob", "A book that sells a very large number of copies.", "Her first novel became an international bestseller.", "Uning birinchi romani xalqaro miqyosda eng ko'p sotilgan kitobga aylandi.", ["an international bestseller"], "🔝"),
    s(t, "read for pleasure", "/riːd fə ˈpleʒə/", "B1", "neutral", "zavq uchun o'qimoq", "To read because you enjoy it, not for study.", "I don't have much time to read for pleasure.", "Zavq uchun o'qishga ko'p vaqtim yo'q.", ["read for pleasure"], "😊"),
    s(t, "flick through", "/ˈflɪk θruː/", "B2", "informal", "varaqlab chiqmoq", "To look quickly through pages.", "I like to flick through magazines in the waiting room.", "Kutish zalida jurnallarni varaqlab chiqishni yoqtiraman.", ["flick through a magazine"], "📄"),
    s(t, "chapter", "/ˈtʃæptə/", "B1", "neutral", "bob", "One of the main parts of a book.", "I read one chapter every night before bed.", "Har kecha uxlashdan oldin bitta bob o'qiyman.", ["the first chapter", "the last chapter"], "🔖"),
    s(t, "well-written", "/ˌwel ˈrɪtn/", "B2", "neutral", "yaxshi yozilgan", "Written with skill.", "It's a well-written book with a clever ending.", "Bu aqlli yakunli, yaxshi yozilgan kitob.", ["a well-written novel"], "🖋️"),
    s(t, "hard to get into", "/ˌhɑːd tə ɡet ˈɪntuː/", "B2", "informal", "boshlash qiyin (kitob)", "Difficult to start enjoying at the beginning.", "The book was hard to get into, but it got better.", "Kitobni boshlash qiyin edi, lekin keyin yaxshilandi.", ["hard to get into"], "🧗"),
    s(t, "recommend", "/ˌrekəˈmend/", "B1", "neutral", "tavsiya qilmoq", "To suggest that something is good.", "I'd recommend this book to anyone who likes history.", "Tarixni yoqtiradigan har kimga bu kitobni tavsiya qilardim.", ["highly recommend", "recommend a book"], "👍"),
    s(t, "poetry", "/ˈpəʊətri/", "B1", "neutral", "she'riyat", "Poems in general.", "Uzbek poetry has a long and rich history.", "O'zbek she'riyati uzoq va boy tarixga ega.", ["read poetry", "classical poetry"], "🌹"),
    s(t, "comic books", "/ˈkɒmɪk bʊks/", "B1", "neutral", "komikslar", "Stories told in pictures.", "I used to read comic books as a teenager.", "O'smirligimda komikslar o'qirdim.", ["read comic books"], "💬"),
    s(t, "book club", "/ˈbʊk klʌb/", "B1", "neutral", "kitobxonlar klubi", "A group that meets to discuss books.", "I joined a book club to read more in English.", "Ingliz tilida ko'proq o'qish uchun kitobxonlar klubiga qo'shildim.", ["join a book club"], "☕"),
  ],
  idioms: [
    idiom(t, "don't judge a book by its cover", "muqovasiga qarab baho berma", "Don't judge something only by how it looks.", "The café looks old, but don't judge a book by its cover: the food is great.", "Advising against quick judgements.", "neutral"),
    idiom(t, "an open book", "ochiq odam", "A person who doesn't hide their feelings or thoughts.", "My brother is an open book; you always know what he's thinking.", "Describing honest people.", "informal"),
    idiom(t, "read between the lines", "satrlar orasini o'qimoq", "To understand a hidden meaning.", "If you read between the lines, the letter is quite sad.", "Talking about hidden meanings.", "neutral"),
    idiom(t, "in my good books", "ko'nglimga yoqib turgan", "Someone you are pleased with at the moment.", "My sister helped me move, so she's in my good books.", "Talking about approval.", "informal"),
    idiom(t, "a closed book", "tushunarsiz narsa yoki odam", "Something or someone you know nothing about or can't understand.", "Physics has always been a closed book to me.", "Saying a subject is hard to understand.", "informal"),
  ],
  dialogue: [
    { speaker: "A", line: "Do you enjoy reading?" },
    { speaker: "B", line: "Yes, I've been a bookworm since I was a child." },
    { speaker: "A", line: "What do you read?" },
    { speaker: "B", line: "Mostly fiction. My favourite novel is 'Days Gone By'. It's a real page-turner." },
    { speaker: "A", line: "Paper books or e-books?" },
    { speaker: "B", line: "I prefer a paperback, but I listen to an audiobook on the bus." },
    { speaker: "A", line: "Would you recommend a book to me?" },
    { speaker: "B", line: "It might be hard to get into at first, but don't judge a book by its cover!" },
  ],
};
