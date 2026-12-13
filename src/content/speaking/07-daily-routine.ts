import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "daily-routine";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "a typical day", "/ə ˌtɪpɪkl ˈdeɪ/", "B1", "neutral", "odatiy kun", "A normal day in your life.", "On a typical day, I wake up at seven and go to university.", "Odatiy kunda yettida turib, universitetga boraman.", ["on a typical day", "a typical day for me"], "📆"),
    s(t, "wake up", "/weɪk ˈʌp/", "A2", "neutral", "uyg'onmoq", "To stop sleeping.", "I usually wake up before my alarm goes off.", "Odatda budilnik jiringlashidan oldin uyg'onaman.", ["wake up early", "wake up late"], "⏰"),
    s(t, "get up", "/ɡet ˈʌp/", "A2", "neutral", "o'rnidan turmoq", "To get out of bed after waking.", "I find it hard to get up in winter.", "Qishda o'rnimdan turish qiyin.", ["get up early", "get up at"], "🛏️"),
    s(t, "night owl", "/ˈnaɪt aʊl/", "B2", "informal", "kechgacha bedor yuradigan odam", "Someone who likes staying up late at night.", "I'm a real night owl; I do my best work after midnight.", "Men haqiqiy tungi qushman; eng yaxshi ishimni yarim tundan keyin qilaman.", ["a real night owl"], "🦉"),
    s(t, "stay up late", "/ˌsteɪ ʌp ˈleɪt/", "B1", "neutral", "kechgacha uxlamay o'tirmoq", "To go to bed much later than usual.", "I try not to stay up late on weekdays.", "Ish kunlari kechgacha o'tirmaslikka harakat qilaman.", ["stay up late watching", "stay up late studying"], "🌙"),
    s(t, "oversleep", "/ˌəʊvəˈsliːp/", "B1", "neutral", "uxlab qolmoq", "To sleep longer than you intended.", "If I oversleep, I miss the bus.", "Agar uxlab qolsam, avtobusdan qolaman.", ["oversleep and miss"], "😴"),
    s(t, "grab a bite", "/ɡræb ə ˈbaɪt/", "B2", "informal", "tezda biror narsa yeb olmoq", "To eat something quickly.", "I usually grab a bite on the way to work.", "Odatda ishga ketayotib tezda biror narsa yeb olaman.", ["grab a bite to eat"], "🥪"),
    s(t, "skip breakfast", "/skɪp ˈbrekfəst/", "B1", "neutral", "nonushtani tashlab ketmoq", "To not eat breakfast.", "I know I shouldn't skip breakfast, but I'm always in a hurry.", "Nonushtani tashlab ketmasligim kerakligini bilaman, lekin doim shoshib qolaman.", ["skip breakfast", "skip meals"], "🍳"),
    s(t, "in a rush", "/ɪn ə ˈrʌʃ/", "B1", "informal", "shoshib", "Hurrying because you do not have much time.", "I'm always in a rush in the mornings.", "Ertalablari doim shoshib qolaman.", ["in a rush", "always in a rush"], "🏃‍♀️"),
    s(t, "get ready", "/ɡet ˈredi/", "A2", "neutral", "tayyorlanmoq", "To prepare yourself, for example by washing and dressing.", "It takes me twenty minutes to get ready.", "Tayyorlanishim uchun yigirma daqiqa kerak.", ["get ready for work", "get ready to go out"], "👕"),
    s(t, "do the housework", "/duː ðə ˈhaʊswɜːk/", "B1", "neutral", "uy ishlarini qilmoq", "To clean and tidy your home.", "We do the housework together on Saturday mornings.", "Shanba ertalablari uy ishlarini birga qilamiz.", ["do the housework"], "🧽"),
    s(t, "run errands", "/rʌn ˈerəndz/", "B2", "neutral", "mayda yumushlarni bajarmoq", "To go out to do small jobs like shopping or going to the bank.", "On Sundays I run errands for my grandmother.", "Yakshanbalari buvim uchun mayda yumushlarni bajaraman.", ["run errands for"], "🛍️"),
    s(t, "have a nap", "/hæv ə ˈnæp/", "B1", "informal", "biroz mizg'ib olmoq", "To sleep for a short time during the day.", "I like to have a nap after lunch on hot days.", "Issiq kunlari tushlikdan keyin biroz mizg'ib olishni yaxshi ko'raman.", ["have a quick nap", "an afternoon nap"], "💤"),
    s(t, "wind down", "/waɪnd ˈdaʊn/", "B2", "informal", "asta-sekin tinchlanmoq", "To relax gradually, especially before sleep.", "I read for half an hour to wind down before bed.", "Uxlashdan oldin tinchlanish uchun yarim soat kitob o'qiyman.", ["wind down before bed", "wind down after work"], "🕯️"),
    s(t, "screen time", "/ˈskriːn taɪm/", "B2", "neutral", "ekran oldida o'tkazilgan vaqt", "The time you spend looking at phones, computers or TV.", "I'm trying to cut down my screen time in the evenings.", "Kechqurunlari ekran oldida o'tkazadigan vaqtimni qisqartirishga harakat qilyapman.", ["reduce screen time", "too much screen time"], "📱"),
    s(t, "stick to a routine", "/ˌstɪk tu ə ruːˈtiːn/", "B2", "neutral", "tartibga rioya qilmoq", "To follow the same daily plan regularly.", "It's easier to stick to a routine during term time.", "O'quv davrida tartibga rioya qilish osonroq.", ["stick to a routine", "a daily routine"], "📋"),
    s(t, "hectic", "/ˈhektɪk/", "B2", "neutral", "juda band, tig'iz", "Very busy and full of activity.", "Mondays are always hectic at my office.", "Ofisimda dushanbalar doim juda tig'iz bo'ladi.", ["a hectic day", "a hectic schedule"], "🌀"),
    s(t, "laid-back", "/ˌleɪd ˈbæk/", "B2", "informal", "bo'sh, xotirjam", "Relaxed and not worried.", "My weekends are pretty laid-back.", "Dam olish kunlarim ancha xotirjam o'tadi.", ["a laid-back weekend", "pretty laid-back"], "🏖️"),
    s(t, "busy schedule", "/ˌbɪzi ˈʃedjuːl/", "B1", "neutral", "band jadval", "A plan with lots of things to do.", "With my busy schedule, I rarely have time to cook.", "Band jadvalim tufayli ovqat pishirishga kamdan-kam vaqtim bo'ladi.", ["a busy schedule", "fit something into a busy schedule"], "🗓️"),
    s(t, "take a break", "/teɪk ə ˈbreɪk/", "A2", "neutral", "tanaffus qilmoq", "To stop working for a short time to rest.", "I take a break every hour to stretch my legs.", "Har soatda oyoqlarimni yozish uchun tanaffus qilaman.", ["take a short break", "take a coffee break"], "☕"),
    s(t, "head home", "/hed ˈhəʊm/", "B1", "informal", "uyga yo'l olmoq", "To start going home.", "I usually head home at about six.", "Odatda soat oltilarda uyga yo'l olaman.", ["head home after work"], "🏠"),
    s(t, "on weekdays", "/ɒn ˈwiːkdeɪz/", "A2", "neutral", "ish kunlari", "From Monday to Friday.", "On weekdays I get up at half past six.", "Ish kunlari olti yarimda turaman.", ["on weekdays", "at weekends"], "📅"),
    s(t, "early bird", "/ˈɜːli bɜːd/", "B2", "informal", "erta turuvchi", "Someone who gets up early in the morning.", "My dad is an early bird; he's up at five every day.", "Dadam erta turuvchi; har kuni beshda turadi.", ["a real early bird"], "🐦"),
    s(t, "same old routine", "/ˌseɪm əʊld ruːˈtiːn/", "B2", "informal", "o'sha-o'sha zerikarli tartib", "Doing the same boring things every day.", "I get bored with the same old routine, so I try new things at weekends.", "O'sha-o'sha tartibdan zerikaman, shuning uchun dam olish kunlari yangi narsalarni sinab ko'raman.", ["the same old routine"], "🔄"),
    s(t, "get some fresh air", "/ɡet sʌm ˌfreʃ ˈeə/", "B1", "neutral", "toza havoda bo'lmoq", "To go outside, especially after being indoors for a long time.", "I go for a walk at lunchtime to get some fresh air.", "Toza havoda bo'lish uchun tushlik paytida sayrga chiqaman.", ["get some fresh air"], "🌳"),
  ],
  idioms: [
    idiom(t, "the early bird catches the worm", "erta turganning rizqi ulug'", "People who start early have the best chance of success.", "I always get to the gym at six. The early bird catches the worm!", "Explaining why you get up early.", "neutral"),
    idiom(t, "hit the sack", "uxlashga yotmoq", "To go to bed.", "I'm exhausted. I'm going to hit the sack.", "Saying you're going to sleep.", "informal"),
    idiom(t, "sleep like a log", "qotib uxlamoq", "To sleep very deeply.", "After the hike, I slept like a log.", "Describing good sleep.", "informal"),
    idiom(t, "a creature of habit", "odatlariga qattiq bog'langan odam", "Someone who always does the same things in the same way.", "I'm a creature of habit; I eat the same breakfast every day.", "Describing yourself or someone with a fixed routine.", "neutral"),
    idiom(t, "rise and shine", "tur, kun yorishdi (uyg'onish chaqirig'i)", "A cheerful way of telling someone to wake up and get out of bed.", "My mum used to open the curtains and say, 'Rise and shine!'", "Talking about mornings, often humorously.", "informal", "Said to someone else; it can sound annoying to a tired person!"),
  ],
  dialogue: [
    { speaker: "A", line: "What does a typical day look like for you?" },
    { speaker: "B", line: "On weekdays it's pretty hectic. I get up at half six and I'm always in a rush." },
    { speaker: "A", line: "Do you have breakfast?" },
    { speaker: "B", line: "Not really. I often skip breakfast and grab a bite on the way." },
    { speaker: "A", line: "Are you a morning person?" },
    { speaker: "B", line: "No, I'm a night owl! I tend to stay up late, so mornings are hard." },
    { speaker: "A", line: "How do you relax in the evening?" },
    { speaker: "B", line: "I try to cut down my screen time and read to wind down. Then I hit the sack." },
  ],
};
