import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "technology";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "gadget", "/ˈɡædʒɪt/", "B1", "neutral", "gadjet, qurilma", "A small, useful electronic device.", "My favourite gadget is my smartwatch.", "Sevimli gadjetim aqlli soatim.", ["the latest gadget", "a useful gadget"], "⌚"),
    s(t, "tech-savvy", "/ˈtek ˌsævi/", "B2", "informal", "texnologiyani yaxshi biladigan", "Good at using modern technology.", "My younger sister is much more tech-savvy than me.", "Singlim mendan ancha texnologiyani yaxshi biladi.", ["really tech-savvy", "not very tech-savvy"], "🧑‍💻"),
    s(t, "can't live without", "/kɑːnt ˈlɪv wɪðaʊt/", "B1", "informal", "...siz yasholmayman", "Something you use so much that it feels essential.", "I can't live without my phone; I use it for everything.", "Telefonimsiz yasholmayman; uni hamma narsa uchun ishlataman.", ["can't live without my phone"], "📱"),
    s(t, "addicted to", "/əˈdɪktɪd tə/", "B1", "neutral", "...ga qaram", "Unable to stop using or doing something.", "I think many teenagers are addicted to their phones.", "Menimcha, ko'p o'smirlar telefonlariga qaram.", ["addicted to my phone", "a bit addicted to"], "🔋"),
    s(t, "the latest model", "/ðə ˌleɪtɪst ˈmɒdl/", "B1", "neutral", "eng so'nggi model", "The newest version of a product.", "I don't need the latest model; my old phone works fine.", "Menga eng so'nggi model kerak emas; eski telefonim yaxshi ishlaydi.", ["the latest model"], "🆕"),
    s(t, "download", "/ˌdaʊnˈləʊd/", "A2", "neutral", "yuklab olmoq", "To copy a file or app from the internet to your device.", "I download podcasts to listen to on the bus.", "Avtobusda tinglash uchun podkastlarni yuklab olaman.", ["download an app", "download files"], "⬇️"),
    s(t, "battery life", "/ˈbætri laɪf/", "B1", "neutral", "batareya quvvati muddati", "How long a device works before it needs charging.", "The battery life on my laptop is terrible.", "Noutbukimning batareya quvvati muddati juda yomon.", ["long battery life", "poor battery life"], "🔋"),
    s(t, "run out of battery", "/rʌn aʊt əv ˈbætri/", "B1", "informal", "zaryadi tugamoq", "When a device has no power left.", "My phone always seems to run out of battery at the worst moment.", "Telefonimning zaryadi doim eng noqulay paytda tugaydiganga o'xshaydi.", ["run out of battery"], "🪫"),
    s(t, "keep up with technology", "/kiːp ˌʌp wɪð tekˈnɒlədʒi/", "B2", "neutral", "texnologiyadan ortda qolmaslik", "To stay informed about new technology.", "It's hard for older people to keep up with technology.", "Keksalar uchun texnologiyadan ortda qolmaslik qiyin.", ["keep up with technology"], "🏃"),
    s(t, "app", "/æp/", "A2", "neutral", "ilova", "A program on a phone or tablet.", "There's an app for almost everything these days.", "Hozir deyarli hamma narsa uchun ilova bor.", ["a useful app", "download an app"], "📲"),
    s(t, "go online", "/ɡəʊ ˌɒnˈlaɪn/", "A2", "neutral", "internetga kirmoq", "To connect to the internet.", "The first thing I do in the morning is go online.", "Ertalab birinchi qiladigan ishim internetga kirish.", ["go online to"], "🌐"),
    s(t, "video call", "/ˈvɪdiəʊ kɔːl/", "B1", "neutral", "video qo'ng'iroq", "A call where you can see the other person on a screen.", "I have a video call with my cousin in Korea every Sunday.", "Har yakshanba Koreyadagi amakivachcham bilan video qo'ng'iroq qilaman.", ["make a video call", "on a video call"], "📹"),
    s(t, "time-saving", "/ˈtaɪm ˌseɪvɪŋ/", "B2", "neutral", "vaqtni tejaydigan", "Helping you do things faster.", "Online banking is really time-saving.", "Onlayn banking haqiqatan ham vaqtni tejaydi.", ["a time-saving device", "really time-saving"], "⏱️"),
    s(t, "come in handy", "/kʌm ɪn ˈhændi/", "B2", "informal", "asqatmoq, kerak bo'lib qolmoq", "To be useful.", "A power bank can really come in handy when you travel.", "Sayohatda power bank juda asqatishi mumkin.", ["come in handy"], "🔌"),
    s(t, "crash", "/kræʃ/", "B1", "informal", "qotib qolmoq (kompyuter)", "When a computer or program suddenly stops working.", "My laptop tends to crash when I open too many tabs.", "Ko'p oyna ochsam, noutbukim qotib qoladi.", ["the computer crashed", "keep crashing"], "💥"),
    s(t, "back up", "/bæk ˈʌp/", "B2", "neutral", "zaxira nusxa olmoq", "To make a copy of files so you don't lose them.", "I always back up my photos to the cloud.", "Suratlarimning zaxira nusxasini doim bulutga olaman.", ["back up your files", "a backup copy"], "☁️"),
    s(t, "user manual", "/ˈjuːzə ˌmænjuəl/", "B1", "neutral", "foydalanish qo'llanmasi", "A book or document that explains how to use a device.", "Nobody reads the user manual these days.", "Hozir hech kim foydalanish qo'llanmasini o'qimaydi.", ["read the user manual"], "📘"),
    s(t, "smart home", "/ˌsmɑːt ˈhəʊm/", "B2", "neutral", "aqlli uy", "A house with devices you can control with your phone or voice.", "I'd love to have a smart home with automatic lights.", "Avtomatik chiroqli aqlli uyga ega bo'lishni xohlardim.", ["smart home devices"], "🏠"),
    s(t, "touchscreen", "/ˈtʌtʃskriːn/", "B1", "neutral", "sensorli ekran", "A screen you control by touching it with your finger.", "My grandmother finds a touchscreen difficult to use.", "Buvim sensorli ekrandan foydalanishni qiyin deb biladi.", ["a touchscreen phone", "a touchscreen display"], "👆"),
    s(t, "technophobe", "/ˈteknəfəʊb/", "C1", "informal", "texnologiyadan qo'rqadigan odam", "Someone who dislikes or is afraid of technology.", "My grandfather is a bit of a technophobe.", "Bobom biroz texnologiyadan qo'rqadi.", ["a bit of a technophobe"], "🙈"),
    s(t, "wireless", "/ˈwaɪələs/", "B1", "neutral", "simsiz", "Working without cables.", "I've just bought some wireless earphones.", "Endigina simsiz quloqchinlar sotib oldim.", ["wireless earphones", "wireless internet"], "🎧"),
    s(t, "upgrade", "/ˌʌpˈɡreɪd/", "B2", "neutral", "yangilamoq", "To replace a device with a better one or improve software.", "I need to upgrade my laptop; it's really slow.", "Noutbukimni yangilashim kerak; u juda sekin.", ["upgrade my phone", "a free upgrade"], "⬆️"),
    s(t, "online banking", "/ˌɒnlaɪn ˈbæŋkɪŋ/", "B1", "neutral", "onlayn banking", "Managing your bank account on the internet.", "Thanks to online banking, I rarely visit a bank.", "Onlayn banking tufayli bankka kamdan-kam boraman.", ["use online banking"], "🏦"),
    s(t, "tech support", "/ˈtek səˌpɔːt/", "B1", "neutral", "texnik yordam", "A service that helps people solve problems with technology.", "I'm basically the family tech support.", "Men aslida oilaning texnik yordamchisiman.", ["call tech support", "the family tech support"], "🛠️"),
    s(t, "glued to the screen", "/ˌɡluːd tə ðə ˈskriːn/", "B2", "informal", "ekrandan ko'z uzolmay", "Looking at a screen for a long time without stopping.", "My little brother is glued to the screen all weekend.", "Ukam butun dam olish kunlari ekrandan ko'z uzolmaydi.", ["glued to the screen", "glued to my phone"], "👀"),
  ],
  idioms: [
    idiom(t, "behind the times", "zamondan orqada", "Old-fashioned and not up to date.", "My parents are a bit behind the times; they still use a flip phone.", "Describing someone who doesn't use new technology.", "informal"),
    idiom(t, "on the same wavelength", "fikrlari bir joydan chiqadigan", "Thinking in a similar way to someone.", "My best friend and I are on the same wavelength about gadgets.", "Talking about shared views.", "informal"),
    idiom(t, "pull the plug", "to'xtatmoq, bekor qilmoq", "To stop something from continuing.", "The company pulled the plug on the app because nobody used it.", "Talking about stopping a project.", "informal"),
    idiom(t, "a double-edged sword", "ikki tomonlama qilich", "Something with both good and bad effects.", "Technology is a double-edged sword: it connects us but can also isolate us.", "Giving a balanced opinion.", "neutral", "Very useful in Part 3 answers."),
    idiom(t, "reinvent the wheel", "velosipedni qayta ixtiro qilmoq", "To waste time creating something that already exists.", "Why build a new app? There's no need to reinvent the wheel.", "Arguing against unnecessary work.", "informal"),
  ],
  dialogue: [
    { speaker: "A", line: "What gadget do you use most often?" },
    { speaker: "B", line: "My phone. Honestly, I can't live without it." },
    { speaker: "A", line: "Do you always buy the latest model?" },
    { speaker: "B", line: "No, I only upgrade when it starts to crash or the battery life gets terrible." },
    { speaker: "A", line: "Are you good with technology?" },
    { speaker: "B", line: "Fairly tech-savvy, yes. I'm basically the family tech support!" },
    { speaker: "A", line: "Is technology a good thing overall?" },
    { speaker: "B", line: "It's a double-edged sword. It's time-saving, but people are glued to the screen." },
  ],
};
