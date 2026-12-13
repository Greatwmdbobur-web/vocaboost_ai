import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "weather";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "boiling hot", "/ˌbɔɪlɪŋ ˈhɒt/", "B1", "informal", "jazirama issiq", "Extremely hot.", "It's boiling hot in Tashkent in July.", "Iyulda Toshkentda jazirama issiq bo'ladi.", ["absolutely boiling hot"], "🔥"),
    s(t, "freezing cold", "/ˌfriːzɪŋ ˈkəʊld/", "B1", "informal", "qahraton sovuq", "Extremely cold.", "It was freezing cold this morning.", "Bugun ertalab qahraton sovuq edi.", ["freezing cold"], "🥶"),
    s(t, "chilly", "/ˈtʃɪli/", "B1", "neutral", "salqin, sovuqroq", "Cold in a way that is unpleasant.", "It gets chilly in the evenings in autumn.", "Kuzda kechqurunlari salqin bo'ladi.", ["a bit chilly", "a chilly evening"], "🧥"),
    s(t, "mild", "/maɪld/", "B1", "neutral", "mo''tadil, iliq", "Not too cold or too hot.", "We had a mild winter this year.", "Bu yil qish mo''tadil keldi.", ["a mild winter", "mild weather"], "🌤️"),
    s(t, "humid", "/ˈhjuːmɪd/", "B2", "neutral", "nam, dim", "Hot and wet in an uncomfortable way.", "I don't like humid weather; I prefer dry heat.", "Nam havoni yoqtirmayman; quruq issiqni afzal ko'raman.", ["hot and humid"], "💧"),
    s(t, "pouring with rain", "/ˌpɔːrɪŋ wɪð ˈreɪn/", "B1", "informal", "jala quyayotgan", "Raining very heavily.", "Take an umbrella; it's pouring with rain.", "Soyabon oling; jala quyyapti.", ["pouring with rain"], "🌧️"),
    s(t, "drizzle", "/ˈdrɪzl/", "B2", "neutral", "mayda yomg'ir", "Light rain in very small drops.", "It's only a drizzle; we can still go for a walk.", "Bu shunchaki mayda yomg'ir; baribir sayrga chiqsak bo'ladi.", ["a light drizzle"], "🌦️"),
    s(t, "sunny spells", "/ˌsʌni ˈspelz/", "B2", "neutral", "vaqti-vaqti bilan quyosh chiqishi", "Short periods of sunshine between clouds.", "The forecast says cloudy with sunny spells.", "Prognozga ko'ra bulutli, vaqti-vaqti bilan quyosh chiqadi.", ["sunny spells"], "⛅"),
    s(t, "weather forecast", "/ˈweðə ˌfɔːkɑːst/", "B1", "neutral", "ob-havo ma'lumoti", "A prediction of the weather.", "I always check the weather forecast before a trip.", "Safar oldidan doim ob-havo ma'lumotini tekshiraman.", ["check the weather forecast"], "📡"),
    s(t, "snowfall", "/ˈsnəʊfɔːl/", "B2", "neutral", "qor yog'ishi", "Snow coming down, or the amount of snow that falls.", "Heavy snowfall closed the mountain roads.", "Kuchli qor yog'ishi tog' yo'llarini yopib qo'ydi.", ["heavy snowfall"], "❄️"),
    s(t, "thunderstorm", "/ˈθʌndəstɔːm/", "B1", "neutral", "momaqaldiroqli bo'ron", "A storm with thunder and lightning.", "There was a huge thunderstorm last night.", "Kecha kechasi kuchli momaqaldiroqli bo'ron bo'ldi.", ["a violent thunderstorm"], "⛈️"),
    s(t, "favourite season", "/ˌfeɪvərɪt ˈsiːzn/", "A2", "neutral", "sevimli fasl", "The time of year you like best.", "Spring is my favourite season because everything is green.", "Bahor sevimli faslim, chunki hamma narsa yashil.", ["my favourite season"], "🌷"),
    s(t, "change of the seasons", "/ˌtʃeɪndʒ əv ðə ˈsiːznz/", "B2", "neutral", "fasllar almashinuvi", "The move from one season to the next.", "I love the change of the seasons in Uzbekistan.", "O'zbekistondagi fasllar almashinuvini yaxshi ko'raman.", ["the change of the seasons"], "🍁"),
    s(t, "get sunburnt", "/ɡet ˈsʌnbɜːnt/", "B1", "neutral", "quyoshda kuymoq", "To have red, painful skin from too much sun.", "If you don't wear sunscreen, you'll get sunburnt.", "Quyoshdan himoya kremi surtmasangiz, kuyib qolasiz.", ["get badly sunburnt"], "🧴"),
    s(t, "soaked", "/səʊkt/", "B1", "informal", "jiqqa ho'l", "Completely wet.", "I forgot my umbrella and got soaked.", "Soyabonimni unutib, jiqqa ho'l bo'ldim.", ["soaked to the skin", "get soaked"], "💦"),
    s(t, "breeze", "/briːz/", "B1", "neutral", "shabada", "A light, gentle wind.", "There's a lovely cool breeze by the lake.", "Ko'l bo'yida yoqimli salqin shabada esadi.", ["a cool breeze", "a gentle breeze"], "🍃"),
    s(t, "the weather turns", "/ðə ˈweðə tɜːnz/", "B2", "informal", "havo aynib qoladi", "When the weather suddenly changes, usually for the worse.", "In the mountains, the weather turns very quickly.", "Tog'larda havo juda tez aynib qoladi.", ["the weather turned cold"], "🌀"),
    s(t, "dry heat", "/ˌdraɪ ˈhiːt/", "B2", "neutral", "quruq issiq", "Hot weather with little moisture in the air.", "Uzbek summers have a dry heat.", "O'zbek yozi quruq issiq bo'ladi.", ["a dry heat"], "🏜️"),
    s(t, "stay indoors", "/steɪ ˌɪnˈdɔːz/", "B1", "neutral", "uyda qolmoq", "To remain inside a building.", "When it's too hot, I stay indoors in the afternoon.", "Juda issiq bo'lsa, tushdan keyin uyda qolaman.", ["stay indoors"], "🏠"),
    s(t, "wrap up warm", "/ræp ʌp ˈwɔːm/", "B2", "informal", "issiq kiyinmoq", "To put on warm clothes.", "Wrap up warm; it's minus ten outside.", "Issiq kiyining; tashqarida minus o'n daraja.", ["wrap up warm"], "🧣"),
    s(t, "weather-dependent", "/ˈweðə dɪˌpendənt/", "C1", "neutral", "ob-havoga bog'liq", "Depending on the weather.", "Our picnic plans are weather-dependent.", "Piknik rejamiz ob-havoga bog'liq.", ["weather-dependent plans"], "🧺"),
    s(t, "climate", "/ˈklaɪmət/", "B1", "neutral", "iqlim", "The usual weather of a region.", "Uzbekistan has a continental climate with hot summers.", "O'zbekiston issiq yozli kontinental iqlimga ega.", ["a continental climate", "a mild climate"], "🌍"),
    s(t, "blue skies", "/ˌbluː ˈskaɪz/", "A2", "neutral", "musaffo osmon", "A clear sky with no clouds.", "I love waking up to blue skies.", "Musaffo osmonga uyg'onishni yaxshi ko'raman.", ["clear blue skies"], "🔵"),
    s(t, "gloomy", "/ˈɡluːmi/", "B2", "neutral", "g'amgin, xira", "Dark and grey, making you feel sad.", "Gloomy weather always makes me feel tired.", "Xira havo meni doim charchatadi.", ["a gloomy day"], "☁️"),
    s(t, "temperatures drop", "/ˌtemprətʃəz ˈdrɒp/", "B2", "neutral", "harorat pasayadi", "When it becomes colder.", "At night, temperatures drop below zero.", "Kechasi harorat noldan pastga tushadi.", ["temperatures drop sharply"], "🌡️"),
  ],
  idioms: [
    idiom(t, "it's raining cats and dogs", "chelaklab quyyapti", "It's raining very heavily.", "We can't go out now; it's raining cats and dogs.", "Describing heavy rain.", "informal", "Common in textbooks but sounds old-fashioned to many native speakers; 'pouring' is more natural."),
    idiom(t, "a ray of sunshine", "quyosh nuri (quvonch keltiruvchi)", "Someone or something that makes people happy.", "My little niece is a ray of sunshine.", "Describing a cheerful person.", "neutral"),
    idiom(t, "every cloud has a silver lining", "har yomonlikda bir yaxshilik bor", "Every bad situation has some good side.", "I missed the train, but I met an old friend. Every cloud has a silver lining.", "Being positive about bad events.", "neutral"),
    idiom(t, "steal someone's thunder", "birovning muvaffaqiyatini o'zlashtirmoq", "To take attention away from someone else.", "My brother announced his engagement at my birthday party and stole my thunder.", "Talking about taking attention.", "informal"),
    idiom(t, "come rain or shine", "nima bo'lsa ham", "Whatever happens; whatever the weather.", "My grandfather walks five kilometres every day, come rain or shine.", "Describing determination.", "informal"),
  ],
  dialogue: [
    { speaker: "A", line: "What's the weather like where you live?" },
    { speaker: "B", line: "Uzbekistan has a continental climate. Summers are boiling hot, but it's a dry heat." },
    { speaker: "A", line: "And winters?" },
    { speaker: "B", line: "Usually mild, but temperatures drop below zero at night, so we wrap up warm." },
    { speaker: "A", line: "What's your favourite season?" },
    { speaker: "B", line: "Spring. There are blue skies and a lovely breeze." },
    { speaker: "A", line: "Does the weather affect your mood?" },
    { speaker: "B", line: "Yes, gloomy weather makes me tired. But my grandfather walks every day, come rain or shine." },
  ],
};
