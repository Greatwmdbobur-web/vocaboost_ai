import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "sports";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "play football", "/pleɪ ˈfʊtbɔːl/", "A2", "neutral", "futbol o'ynamoq", "To take part in a game of football.", "I play football with my friends every Saturday.", "Har shanba do'stlarim bilan futbol o'ynayman.", ["play football", "play tennis"], "⚽"),
    s(t, "go swimming", "/ɡəʊ ˈswɪmɪŋ/", "A2", "neutral", "suzishga bormoq", "To swim as an activity.", "In summer we go swimming in the lake.", "Yozda ko'lda suzishga boramiz.", ["go swimming", "go cycling"], "🏊‍♀️"),
    s(t, "do yoga", "/duː ˈjəʊɡə/", "B1", "neutral", "yoga bilan shug'ullanmoq", "To practise yoga.", "My mum likes to do yoga every morning.", "Onam har kuni ertalab yoga bilan shug'ullanishni yaxshi ko'radi.", ["do yoga", "do karate"], "🧘‍♀️"),
    s(t, "team sports", "/ˈtiːm spɔːts/", "B1", "neutral", "jamoaviy sport turlari", "Sports played by groups, such as football or basketball.", "Team sports teach children how to cooperate.", "Jamoaviy sport turlari bolalarga hamkorlik qilishni o'rgatadi.", ["play team sports"], "🏀"),
    s(t, "individual sports", "/ˌɪndɪvɪdʒuəl ˈspɔːts/", "B2", "neutral", "yakka sport turlari", "Sports you do alone, such as tennis or running.", "I prefer individual sports because I can train when I want.", "Yakka sport turlarini afzal ko'raman, chunki xohlagan paytda mashq qila olaman.", ["individual sports like"], "🎾"),
    s(t, "big fan", "/bɪɡ ˈfæn/", "B1", "informal", "katta muxlis", "A person who likes a team or sport very much.", "My dad is a big fan of Pakhtakor.", "Dadam Paxtakorning katta muxlisi.", ["a big fan of", "a huge fan"], "📣"),
    s(t, "support a team", "/səˌpɔːt ə ˈtiːm/", "B1", "neutral", "jamoaga muxlislik qilmoq", "To want a particular team to win.", "It's more fun to support a team with your whole family.", "Butun oila bilan bitta jamoaga muxlislik qilish qiziqroq.", ["support a team", "which team do you support"], "🧣"),
    s(t, "score a goal", "/ˌskɔːr ə ˈɡəʊl/", "A2", "neutral", "gol urmoq", "To get a point by putting the ball in the goal.", "It's a great feeling to score a goal in the last minute.", "Oxirgi daqiqada gol urish ajoyib tuyg'u.", ["score a goal", "score the winning goal"], "🥅"),
    s(t, "win the match", "/ˌwɪn ðə ˈmætʃ/", "A2", "neutral", "o'yinda g'alaba qozonmoq", "To be the winner of a game.", "We need one more goal to win the match.", "O'yinda g'alaba qozonish uchun yana bitta gol kerak.", ["win the match", "lose the match"], "🏆"),
    s(t, "draw", "/drɔː/", "B1", "neutral", "durang", "A game that ends with equal scores.", "The match ended in a draw, one-all.", "O'yin 1:1 hisobida durang bilan yakunlandi.", ["end in a draw", "a goalless draw"], "🤝"),
    s(t, "tournament", "/ˈtʊənəmənt/", "B1", "neutral", "turnir", "A competition with many teams or players and several rounds.", "Our school organises a football tournament every spring.", "Maktabimiz har bahor futbol turnirini tashkil qiladi.", ["win a tournament", "a chess tournament"], "🏆"),
    s(t, "extreme sports", "/ɪkˌstriːm ˈspɔːts/", "B2", "neutral", "ekstremal sport turlari", "Dangerous and exciting sports such as skydiving.", "I'd never try extreme sports like bungee jumping.", "Banji-jamping kabi ekstremal sport turlarini hech qachon sinab ko'rmasdim.", ["try extreme sports"], "🪂"),
    s(t, "live match", "/ˌlaɪv ˈmætʃ/", "B1", "neutral", "jonli o'yin", "A game watched at the stadium or on TV as it happens.", "There's nothing like watching a live match at the stadium.", "Stadionda jonli o'yinni tomosha qilishga hech narsa yetmaydi.", ["watch a live match"], "🏟️"),
    s(t, "work up a sweat", "/ˌwɜːk ʌp ə ˈswet/", "B2", "informal", "terlab ketguncha mashq qilmoq", "To exercise hard enough to sweat.", "A quick game of basketball is a great way to work up a sweat.", "Qisqa basketbol o'yini terlab ketishning ajoyib usuli.", ["work up a sweat"], "💦"),
    s(t, "join a team", "/ˌdʒɔɪn ə ˈtiːm/", "B1", "neutral", "jamoaga qo'shilmoq", "To become a member of a sports team.", "I'd like to join a team at university.", "Universitetda jamoaga qo'shilishni xohlayman.", ["join a team", "join a local team"], "👕"),
    s(t, "coach", "/kəʊtʃ/", "B1", "neutral", "murabbiy", "A person who trains a sports team or player.", "Our coach was strict but very motivating.", "Murabbiyimiz qattiqqo'l, lekin juda ruhlantiruvchi edi.", ["a football coach", "a tough coach"], "📋"),
    s(t, "athlete", "/ˈæθliːt/", "B1", "neutral", "sportchi", "A person who is good at sport, especially one who competes.", "Uzbek athletes did really well at the last Olympics.", "O'zbek sportchilari so'nggi Olimpiadada juda yaxshi natija ko'rsatdi.", ["a professional athlete", "Olympic athletes"], "🏅"),
    s(t, "sporty", "/ˈspɔːti/", "B1", "informal", "sportga mehr qo'ygan", "Liking sport and being good at it.", "I'm not very sporty, but I like walking.", "Men unchalik sportga moyil emasman, lekin yurishni yaxshi ko'raman.", ["not very sporty", "a sporty person"], "👟"),
    s(t, "the Olympics", "/ði əˈlɪmpɪks/", "B1", "neutral", "Olimpiya o'yinlari", "The international sports competition held every four years.", "I always watch the boxing at the Olympics.", "Olimpiya o'yinlarida doim boksni tomosha qilaman.", ["watch the Olympics", "compete in the Olympics"], "🔥"),
    s(t, "fair play", "/ˌfeə ˈpleɪ/", "B2", "neutral", "halol o'yin", "Playing honestly and respecting the rules.", "Children should learn about fair play from an early age.", "Bolalar halol o'yin haqida erta yoshdan o'rganishi kerak.", ["a sense of fair play"], "🤲"),
    s(t, "gym membership", "/ˈdʒɪm ˌmembəʃɪp/", "B1", "neutral", "sport zali a'zoligi", "Paying to use a gym for a period of time.", "I bought a gym membership in January but rarely use it.", "Yanvarda sport zali a'zoligini sotib oldim, lekin kamdan-kam foydalanaman.", ["get a gym membership"], "💳"),
    s(t, "take part in", "/teɪk ˈpɑːt ɪn/", "B1", "neutral", "ishtirok etmoq", "To join an activity or event.", "I'd love to take part in a marathon one day.", "Bir kun marafonda ishtirok etishni xohlardim.", ["take part in a competition"], "🏁"),
    s(t, "national team", "/ˌnæʃnəl ˈtiːm/", "B1", "neutral", "terma jamoa", "The team that represents a country.", "Everyone watches when the national team plays.", "Terma jamoa o'ynaganda hamma tomosha qiladi.", ["the national football team"], "🇺🇿"),
    s(t, "couch potato", "/ˈkaʊtʃ pəˌteɪtəʊ/", "B2", "informal", "divandan turmaydigan dangasa", "Someone who watches a lot of TV and does little exercise.", "My brother is a total couch potato at weekends.", "Akam dam olish kunlari butunlay divandan turmaydigan dangasa.", ["a real couch potato"], "🥔"),
    s(t, "adrenaline rush", "/əˈdrenəlɪn rʌʃ/", "B2", "informal", "adrenalin to'lqini", "A sudden feeling of excitement and energy.", "I love the adrenaline rush of a penalty shoot-out.", "Penaltilar seriyasidagi adrenalin to'lqinini yaxshi ko'raman.", ["get an adrenaline rush"], "⚡"),
  ],
  idioms: [
    idiom(t, "the ball is in your court", "navbat sizda", "It is your turn to make a decision or take action.", "I've sent my application. Now the ball is in their court.", "Saying who needs to act next.", "informal"),
    idiom(t, "go the extra mile", "ortig'i bilan harakat qilmoq", "To make more effort than is expected.", "Our coach always goes the extra mile for the team.", "Praising effort.", "neutral"),
    idiom(t, "neck and neck", "teng-barobar", "Exactly level in a competition.", "The two runners were neck and neck until the final metre.", "Describing a close race or match.", "informal"),
    idiom(t, "throw in the towel", "taslim bo'lmoq", "To give up.", "We were losing 4-0, but we didn't throw in the towel.", "Talking about quitting.", "informal"),
    idiom(t, "be a good sport", "mag'lubiyatni sportchilarcha qabul qilmoq", "To accept losing or teasing in a cheerful way.", "He lost the match but was a good sport about it.", "Praising someone's attitude.", "informal"),
  ],
  dialogue: [
    { speaker: "A", line: "Do you like sport?" },
    { speaker: "B", line: "Yes! I play football with my friends every Saturday, and we enter a tournament every spring." },
    { speaker: "A", line: "Do you support a team?" },
    { speaker: "B", line: "I'm a big fan of Pakhtakor. There's nothing like watching a live match at the stadium." },
    { speaker: "A", line: "Do you prefer team sports or individual sports?" },
    { speaker: "B", line: "Team sports. They teach you fair play and how to cooperate." },
    { speaker: "A", line: "Would you try extreme sports?" },
    { speaker: "B", line: "Never! I like an adrenaline rush, but only from watching penalties." },
  ],
};
