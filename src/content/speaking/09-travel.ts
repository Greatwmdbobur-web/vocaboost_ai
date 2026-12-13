import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "travel";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "go sightseeing", "/ɡəʊ ˈsaɪtsiːɪŋ/", "B1", "neutral", "diqqatga sazovor joylarni ko'rgani bormoq", "To visit famous places as a tourist.", "We'd love to go sightseeing in Khiva next spring.", "Kelasi bahorda Xivada diqqatga sazovor joylarni ko'rishni xohlaymiz.", ["go sightseeing in"], "🏛️"),
    s(t, "off the beaten track", "/ɒf ðə ˌbiːtn ˈtræk/", "C1", "informal", "turistlar kam boradigan joyda", "In a place that few tourists visit.", "I prefer places off the beaten track, like small mountain villages.", "Kichik tog' qishloqlari kabi turistlar kam boradigan joylarni afzal ko'raman.", ["somewhere off the beaten track"], "🥾"),
    s(t, "touristy", "/ˈtʊərɪsti/", "B2", "informal", "turistlar bilan to'la", "Full of tourists and things for tourists, often in a negative way.", "The old town is beautiful but a bit touristy.", "Eski shahar chiroyli, lekin biroz turistlar bilan to'la.", ["a bit touristy", "too touristy"], "📸"),
    s(t, "breathtaking", "/ˈbreθteɪkɪŋ/", "B2", "neutral", "hayratlanarli", "Extremely beautiful or impressive.", "The view from the top of the mountain was breathtaking.", "Tog' cho'qqisidan ko'rinish hayratlanarli edi.", ["a breathtaking view", "absolutely breathtaking"], "🏔️"),
    s(t, "pack my bags", "/ˌpæk maɪ ˈbæɡz/", "B1", "neutral", "sumkalarimni yig'moq", "To put your clothes and things into bags for a trip.", "I always pack my bags the night before a trip.", "Safardan oldingi kechada doim sumkalarimni yig'aman.", ["pack your bags", "pack light"], "🧳"),
    s(t, "travel light", "/ˌtrævl ˈlaɪt/", "B2", "neutral", "yengil yuk bilan sayohat qilmoq", "To travel with very little luggage.", "I like to travel light, so I only take a backpack.", "Yengil yuk bilan sayohat qilishni yoqtiraman, shuning uchun faqat ryukzak olaman.", ["travel light"], "🎒"),
    s(t, "book in advance", "/bʊk ɪn ədˈvɑːns/", "B1", "neutral", "oldindan band qilmoq", "To reserve tickets or rooms some time before you need them.", "It's cheaper to book in advance during the holidays.", "Bayramlarda oldindan band qilish arzonroq.", ["book flights in advance", "book well in advance"], "🎫"),
    s(t, "set off", "/set ˈɒf/", "B1", "neutral", "yo'lga chiqmoq", "To start a journey.", "We usually set off early to avoid the traffic.", "Tirbandlikdan qochish uchun odatda erta yo'lga chiqamiz.", ["set off early", "set off on a trip"], "🚗"),
    s(t, "road trip", "/ˈrəʊd trɪp/", "B1", "informal", "avtomobilda sayohat", "A long journey by car for pleasure.", "Last summer we went on a road trip to the Fergana Valley.", "O'tgan yozda Farg'ona vodiysiga avtomobilda sayohatga bordik.", ["go on a road trip"], "🛣️"),
    s(t, "jet lag", "/ˈdʒet læɡ/", "B2", "neutral", "vaqt mintaqasi o'zgarishidan charchash", "Tiredness after flying across time zones.", "I always suffer from jet lag after flying to America.", "Amerikaga uchgandan keyin doim vaqt farqidan charchab qolaman.", ["suffer from jet lag", "get over jet lag"], "🥱"),
    s(t, "local cuisine", "/ˌləʊkl kwɪˈziːn/", "B2", "neutral", "mahalliy oshxona", "The typical food of a particular place.", "Trying the local cuisine is the best part of travelling.", "Mahalliy oshxonani tatib ko'rish sayohatning eng yaxshi qismi.", ["try the local cuisine"], "🥘"),
    s(t, "get lost", "/ɡet ˈlɒst/", "A2", "neutral", "adashib qolmoq", "To not know where you are or how to get somewhere.", "It's easy to get lost in the narrow streets of the old city.", "Eski shaharning tor ko'chalarida adashib qolish oson.", ["get lost in", "easy to get lost"], "🗺️"),
    s(t, "budget travel", "/ˈbʌdʒɪt ˌtrævl/", "B2", "neutral", "arzon sayohat", "Travelling while spending as little money as possible.", "Hostels are great for budget travel.", "Xostellar arzon sayohat uchun ajoyib.", ["budget travel tips"], "💲"),
    s(t, "package holiday", "/ˈpækɪdʒ ˌhɒlədeɪ/", "B2", "neutral", "tayyor turpaket", "A holiday where flights, hotel and sometimes food are sold together.", "My parents prefer a package holiday because it's less stressful.", "Ota-onam tayyor turpaketni afzal ko'radi, chunki bu kamroq stressli.", ["go on a package holiday"], "🏝️"),
    s(t, "explore", "/ɪkˈsplɔː/", "B1", "neutral", "o'rganmoq, kezmoq", "To travel around a place to learn about it.", "I love to explore new cities on foot.", "Yangi shaharlarni piyoda kezishni yaxshi ko'raman.", ["explore the city", "explore on foot"], "🧭"),
    s(t, "souvenir", "/ˌsuːvəˈnɪə/", "B1", "neutral", "esdalik sovg'a", "Something you buy to remember a place.", "I always bring back a small souvenir for my mum.", "Onam uchun doim kichik esdalik sovg'a olib kelaman.", ["buy souvenirs", "a souvenir shop"], "🎁"),
    s(t, "crowded", "/ˈkraʊdɪd/", "B1", "neutral", "gavjum", "Full of people.", "The beaches get really crowded in August.", "Avgustda plyajlar juda gavjum bo'lib ketadi.", ["really crowded", "crowded with tourists"], "👥"),
    s(t, "peak season", "/ˈpiːk ˌsiːzn/", "B2", "neutral", "eng qizg'in mavsum", "The busiest time of year for tourism, when prices are highest.", "Flights are much more expensive in peak season.", "Eng qizg'in mavsumda aviachiptalar ancha qimmat.", ["in peak season", "off-peak"], "📈"),
    s(t, "stunning scenery", "/ˌstʌnɪŋ ˈsiːnəri/", "B2", "neutral", "ajoyib manzaralar", "Very beautiful natural views.", "The Chimgan mountains have stunning scenery.", "Chimyon tog'lari ajoyib manzaralarga ega.", ["stunning scenery", "beautiful scenery"], "🌄"),
    s(t, "broaden the mind", "/ˌbrɔːdn ðə ˈmaɪnd/", "C1", "neutral", "fikrni kengaytirmoq", "To help you understand more about the world.", "People say that travel can broaden the mind.", "Odamlar sayohat fikrni kengaytiradi, deyishadi.", ["travel broadens the mind"], "🌍"),
    s(t, "check in", "/tʃek ˈɪn/", "B1", "neutral", "ro'yxatdan o'tmoq (mehmonxona, aeroport)", "To arrive and register at a hotel or airport.", "We need to check in at least two hours before the flight.", "Parvozdan kamida ikki soat oldin ro'yxatdan o'tishimiz kerak.", ["check in at the hotel", "online check-in"], "🛎️"),
    s(t, "backpacking", "/ˈbækpækɪŋ/", "B2", "neutral", "ryukzak bilan sayohat", "Travelling cheaply with a backpack, often staying in hostels.", "I'd love to go backpacking around Europe one day.", "Bir kun Yevropa bo'ylab ryukzak bilan sayohat qilishni xohlardim.", ["go backpacking"], "🏕️"),
    s(t, "the trip of a lifetime", "/ðə ˌtrɪp əv ə ˈlaɪftaɪm/", "B2", "neutral", "umrda bir marta bo'ladigan sayohat", "A very special journey you may only make once.", "Visiting Japan was the trip of a lifetime.", "Yaponiyaga borish umrda bir marta bo'ladigan sayohat bo'ldi.", ["the trip of a lifetime"], "🗾"),
    s(t, "change of scenery", "/ˌtʃeɪndʒ əv ˈsiːnəri/", "B2", "informal", "muhit o'zgarishi", "Being in a different place, which can make you feel better.", "Sometimes you just need a change of scenery.", "Ba'zan sizga shunchaki muhit o'zgarishi kerak.", ["need a change of scenery"], "🔀"),
    s(t, "hidden gem", "/ˌhɪdn ˈdʒem/", "B2", "informal", "yashirin durdona", "A great place that few people know about.", "This little café is a real hidden gem.", "Bu kichik kafe haqiqiy yashirin durdona.", ["a real hidden gem"], "💎"),
  ],
  idioms: [
    idiom(t, "itchy feet", "sayohatga ishtiyoq", "A strong wish to travel or move.", "After six months at home, I get itchy feet.", "Saying you want to travel again.", "informal"),
    idiom(t, "hit the road", "yo'lga tushmoq", "To start a journey.", "It's getting late. We should hit the road.", "Leaving for a trip.", "informal"),
    idiom(t, "a home from home", "uyday qulay joy", "A place where you feel as comfortable as at home.", "The guesthouse was a home from home.", "Praising accommodation.", "neutral"),
    idiom(t, "catch the travel bug", "sayohatga mehr qo'ymoq", "To start loving travel.", "I caught the travel bug on my first trip abroad.", "Explaining how you started travelling.", "informal"),
    idiom(t, "in the middle of nowhere", "olis, chekka joyda", "In a place far from towns and people.", "The hotel was in the middle of nowhere, but the views were amazing.", "Describing remote places.", "informal", "Can sound negative; add something positive if you liked the place."),
  ],
  dialogue: [
    { speaker: "A", line: "Do you like travelling?" },
    { speaker: "B", line: "I love it. I caught the travel bug on my first trip abroad." },
    { speaker: "A", line: "What kind of places do you prefer?" },
    { speaker: "B", line: "Places off the beaten track. Big cities can be a bit touristy." },
    { speaker: "A", line: "Tell me about a trip you enjoyed." },
    { speaker: "B", line: "Last summer we went on a road trip to the mountains. The scenery was breathtaking." },
    { speaker: "A", line: "How do you usually plan?" },
    { speaker: "B", line: "I book in advance, travel light and always try the local cuisine." },
  ],
};
