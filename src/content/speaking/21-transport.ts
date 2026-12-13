import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "transport";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "catch the bus", "/ˌkætʃ ðə ˈbʌs/", "A2", "neutral", "avtobusga ulgurmoq", "To get on a bus in time.", "I have to catch the bus at seven every morning.", "Har kuni ertalab yettida avtobusga ulgurishim kerak.", ["catch the bus", "miss the bus"], "🚌"),
    s(t, "take the metro", "/ˌteɪk ðə ˈmetrəʊ/", "A2", "neutral", "metroda bormoq", "To travel by underground train.", "I take the metro because it's fast and cheap.", "Metroda boraman, chunki tez va arzon.", ["take the metro"], "🚇"),
    s(t, "on foot", "/ɒn ˈfʊt/", "A2", "neutral", "piyoda", "Walking.", "My school is close, so I go on foot.", "Maktabim yaqin, shuning uchun piyoda boraman.", ["go on foot"], "🚶"),
    s(t, "give me a lift", "/ɡɪv mi ə ˈlɪft/", "B1", "informal", "meni mashinada olib bormoq", "To take someone somewhere in your car.", "Could you give me a lift to the station?", "Meni bekatgacha mashinada olib borolasizmi?", ["give somebody a lift"], "🚘"),
    s(t, "taxi app", "/ˈtæksi ˌæp/", "B1", "neutral", "taksi ilovasi", "A phone app for booking taxis.", "I use a taxi app late at night.", "Kechasi taksi ilovasidan foydalanaman.", ["use a taxi app"], "🚕"),
    s(t, "stuck in traffic", "/ˌstʌk ɪn ˈtræfɪk/", "B1", "informal", "tirbandlikda qolib ketgan", "Unable to move because of heavy traffic.", "Sorry I'm late; I was stuck in traffic for an hour.", "Kechirasiz, kechikdim; bir soat tirbandlikda qolib ketdim.", ["get stuck in traffic"], "😩"),
    s(t, "get a driving licence", "/ɡet ə ˈdraɪvɪŋ ˌlaɪsns/", "B1", "neutral", "haydovchilik guvohnomasi olmoq", "To pass a test that allows you to drive.", "I want to get a driving licence this year.", "Shu yili haydovchilik guvohnomasini olmoqchiman.", ["get a driving licence"], "🪪"),
    s(t, "learn to drive", "/lɜːn tə ˈdraɪv/", "A2", "neutral", "mashina haydashni o'rganmoq", "To learn how to drive a car.", "My dad helped me learn to drive.", "Dadam mashina haydashni o'rganishimga yordam berdi.", ["learn to drive"], "🛞"),
    s(t, "cycle to work", "/ˌsaɪkl tə ˈwɜːk/", "B1", "neutral", "ishga velosipedda bormoq", "To ride a bike to work.", "In spring I cycle to work.", "Bahorda ishga velosipedda boraman.", ["cycle to school"], "🚴"),
    s(t, "e-scooter", "/ˈiː ˌskuːtə/", "B1", "neutral", "elektr samokat", "An electric scooter you stand on.", "E-scooters are everywhere in Tashkent now.", "Toshkentda hozir hamma joyda elektr samokatlar.", ["rent an e-scooter"], "🛴"),
    s(t, "the journey takes", "/ðə ˈdʒɜːni teɪks/", "B1", "neutral", "yo'l ... vaqt oladi", "A useful way to say how long a trip lasts.", "The journey takes about forty minutes by bus.", "Avtobusda yo'l taxminan qirq daqiqa oladi.", ["the journey takes about"], "⏱️"),
    s(t, "ticket", "/ˈtɪkɪt/", "A1", "neutral", "chipta", "A piece of paper or code that lets you travel.", "You can buy a ticket with your phone.", "Chiptani telefon orqali sotib olishingiz mumkin.", ["buy a ticket", "a return ticket"], "🎫"),
    s(t, "travel card", "/ˈtrævl kɑːd/", "B1", "neutral", "yo'l kartasi", "A card you top up and use for buses and metro.", "I top up my travel card every month.", "Har oy yo'l kartamni to'ldiraman.", ["top up a travel card"], "💳"),
    s(t, "bus stop", "/ˈbʌs stɒp/", "A1", "neutral", "avtobus bekati", "A place where buses stop for passengers.", "The bus stop is right outside my house.", "Avtobus bekati uyimning oldida.", ["at the bus stop"], "🚏"),
    s(t, "punctual", "/ˈpʌŋktʃuəl/", "B2", "neutral", "o'z vaqtida keladigan", "Arriving at the right time.", "The trains here are very punctual.", "Bu yerdagi poyezdlar juda o'z vaqtida keladi.", ["very punctual"], "⏰"),
    s(t, "delayed", "/dɪˈleɪd/", "B1", "neutral", "kechiktirilgan", "Late.", "My flight was delayed by three hours.", "Reysim uch soatga kechiktirildi.", ["delayed by", "a delayed train"], "⌛"),
    s(t, "packed", "/pækt/", "B1", "informal", "tiqilinch, liq to'la", "Very full of people.", "The metro is always packed in the morning.", "Ertalab metro doim liq to'la.", ["absolutely packed"], "🥫"),
    s(t, "the fastest way", "/ðə ˈfɑːstɪst weɪ/", "A2", "neutral", "eng tez yo'l", "The way that takes the least time.", "The metro is the fastest way to get to the centre.", "Markazga borishning eng tez yo'li metro.", ["the fastest way to"], "⚡"),
    s(t, "go by car", "/ɡəʊ baɪ ˈkɑː/", "A2", "neutral", "mashinada bormoq", "To travel in a car.", "We usually go by car to visit my grandparents.", "Bobom va buvimnikiga odatda mashinada boramiz.", ["go by train", "go by plane"], "🚗"),
    s(t, "pick me up", "/ˌpɪk mi ˈʌp/", "B1", "neutral", "olib ketmoq", "To collect someone in a car.", "Can you pick me up from the airport tonight?", "Bugun kechqurun meni aeroportdan olib ketolasizmi?", ["pick somebody up from"], "🛬"),
    s(t, "drop off", "/drɒp ˈɒf/", "B1", "neutral", "tushirib qo'ymoq", "To take someone somewhere and leave them.", "I can drop off the kids at school on my way to work.", "Ishga ketayotib bolalarni maktabga tushirib qo'yishim mumkin.", ["drop somebody off at"], "📍"),
    s(t, "road rage", "/ˈrəʊd reɪdʒ/", "B2", "informal", "haydovchilarning yo'ldagi jahli", "Angry, aggressive behaviour by drivers.", "There's a lot of road rage in heavy traffic.", "Og'ir tirbandlikda haydovchilarning jahli ko'p chiqadi.", ["road rage incidents"], "😡"),
    s(t, "speed limit", "/ˈspiːd ˌlɪmɪt/", "B1", "neutral", "tezlik chegarasi", "The fastest speed allowed on a road.", "Most drivers ignore the speed limit at night.", "Ko'p haydovchilar kechasi tezlik chegarasiga e'tibor bermaydi.", ["break the speed limit"], "🚸"),
    s(t, "overnight train", "/ˌəʊvənaɪt ˈtreɪn/", "B1", "neutral", "tungi poyezd", "A train that travels through the night.", "We took the overnight train to Khiva.", "Xivaga tungi poyezdda bordik.", ["take the overnight train"], "🌙"),
    s(t, "fuel prices", "/ˈfjuːəl ˌpraɪsɪz/", "B1", "neutral", "yoqilg'i narxlari", "The cost of petrol and gas.", "Fuel prices have gone up again.", "Yoqilg'i narxlari yana oshdi.", ["rising fuel prices"], "⛽"),
  ],
  idioms: [
    idiom(t, "in the same boat", "bir xil ahvolda", "In the same difficult situation as others.", "Everyone was late because of the snow, so we were all in the same boat.", "Sharing a problem.", "informal"),
    idiom(t, "miss the boat", "imkoniyatni boy bermoq", "To miss an opportunity.", "Tickets sold out in an hour. If you hesitate, you'll miss the boat.", "Talking about lost chances.", "informal"),
    idiom(t, "drive someone round the bend", "jonga tegmoq", "To make someone very annoyed.", "The noise of car horns drives me round the bend.", "Complaining about annoyances.", "informal"),
    idiom(t, "get the green light", "ruxsat olmoq", "To get permission to start something.", "The new metro line finally got the green light.", "Talking about approval.", "neutral"),
    idiom(t, "a bumpy ride", "notinch davr", "A difficult period with many problems.", "The first year of the new bus system was a bumpy ride.", "Describing difficult times.", "informal"),
  ],
  dialogue: [
    { speaker: "A", line: "How do you usually get to work?" },
    { speaker: "B", line: "I take the metro. It's the fastest way, although it's packed in the morning." },
    { speaker: "A", line: "How long does it take?" },
    { speaker: "B", line: "The journey takes about thirty minutes. By car I'd be stuck in traffic." },
    { speaker: "A", line: "Can you drive?" },
    { speaker: "B", line: "Not yet. I want to get a driving licence this year." },
    { speaker: "A", line: "Has transport improved in your city?" },
    { speaker: "B", line: "Yes. The new metro line got the green light, and e-scooters are everywhere now." },
  ],
};
