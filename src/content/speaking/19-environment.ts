import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "environment";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "go green", "/ɡəʊ ˈɡriːn/", "B1", "informal", "ekologik turmushga o'tmoq", "To start living in a more environmentally friendly way.", "My family decided to go green last year.", "Oilam o'tgan yili ekologik turmushga o'tishga qaror qildi.", ["go green"], "🌿"),
    s(t, "eco-friendly", "/ˌiːkəʊ ˈfrendli/", "B1", "informal", "ekologik toza", "Not harmful to the environment.", "I try to buy eco-friendly products.", "Ekologik toza mahsulotlar sotib olishga harakat qilaman.", ["eco-friendly products", "more eco-friendly"], "🍃"),
    s(t, "litter", "/ˈlɪtə/", "B1", "neutral", "axlat (ko'chada tashlangan)", "Rubbish left on the ground in public places.", "It makes me angry when people drop litter in parks.", "Odamlar bog'larda axlat tashlasa, jahlim chiqadi.", ["drop litter", "pick up litter"], "🚯"),
    s(t, "reusable bag", "/riːˌjuːzəbl ˈbæɡ/", "B1", "neutral", "qayta ishlatiladigan sumka", "A strong bag you can use many times.", "I always carry a reusable bag when I go shopping.", "Xaridga borganimda doim qayta ishlatiladigan sumka olib yuraman.", ["take a reusable bag"], "👜"),
    s(t, "save energy", "/seɪv ˈenədʒi/", "A2", "neutral", "energiyani tejamoq", "To use less electricity, gas and so on.", "We turn off the lights to save energy.", "Energiyani tejash uchun chiroqlarni o'chiramiz.", ["save energy at home"], "💡"),
    s(t, "turn off", "/tɜːn ˈɒf/", "A2", "neutral", "o'chirmoq", "To stop a machine or light working.", "Please turn off the tap while you brush your teeth.", "Tishingizni yuvayotganda jo'mrakni yopib turing.", ["turn off the lights"], "🔌"),
    s(t, "waste water", "/weɪst ˈwɔːtə/", "B1", "neutral", "suvni isrof qilmoq", "To use more water than needed.", "We shouldn't waste water, especially in summer.", "Ayniqsa yozda suvni isrof qilmasligimiz kerak.", ["waste water"], "🚿"),
    s(t, "the countryside", "/ðə ˈkʌntrisaɪd/", "A2", "neutral", "qishloq joylari, tabiat", "Land outside towns and cities, with fields and farms.", "I love spending weekends in the countryside.", "Dam olish kunlarini qishloq joylarida o'tkazishni yaxshi ko'raman.", ["in the countryside"], "🌾"),
    s(t, "fresh air", "/ˌfreʃ ˈeə/", "A2", "neutral", "toza havo", "Clean air outdoors.", "The mountains have such fresh air.", "Tog'larda havo juda toza.", ["get some fresh air"], "🌬️"),
    s(t, "smog", "/smɒɡ/", "B2", "neutral", "tutunli tuman, smog", "Polluted air that looks like fog, common in cities.", "In winter there's often smog over the city.", "Qishda shahar ustida tez-tez smog bo'ladi.", ["thick smog", "a layer of smog"], "🌫️"),
    s(t, "wildlife", "/ˈwaɪldlaɪf/", "B1", "neutral", "yovvoyi tabiat", "Animals and plants living in natural conditions.", "There's amazing wildlife in the Zaamin national park.", "Zomin milliy bog'ida ajoyib yovvoyi tabiat bor.", ["protect wildlife", "wildlife documentaries"], "🦌"),
    s(t, "plant trees", "/plɑːnt ˈtriːz/", "A2", "neutral", "daraxt ekmoq", "To put young trees in the ground.", "Every spring our school helps to plant trees.", "Har bahor maktabimiz daraxt ekishga yordam beradi.", ["plant trees"], "🌳"),
    s(t, "heatwave", "/ˈhiːtweɪv/", "B2", "neutral", "jazirama", "A period of very hot weather.", "Last summer's heatwave was unbearable.", "O'tgan yozgi jazirama chidab bo'lmas edi.", ["a heatwave", "during a heatwave"], "🥵"),
    s(t, "plastic waste", "/ˌplæstɪk ˈweɪst/", "B1", "neutral", "plastik chiqindilar", "Used plastic that is thrown away.", "Plastic waste is everywhere, even in the mountains.", "Plastik chiqindilar hamma joyda, hatto tog'larda ham.", ["reduce plastic waste"], "🧴"),
    s(t, "sort the rubbish", "/sɔːt ðə ˈrʌbɪʃ/", "B1", "neutral", "chiqindilarni saralamoq", "To separate waste into different types for recycling.", "At home we sort the rubbish into plastic, paper and food.", "Uyda chiqindilarni plastik, qog'oz va oziq-ovqatga saralaymiz.", ["sort the rubbish"], "🗂️"),
    s(t, "solar panels", "/ˌsəʊlə ˈpænlz/", "B1", "neutral", "quyosh panellari", "Equipment that turns sunlight into electricity.", "My uncle put solar panels on his roof.", "Amakim tomiga quyosh panellari o'rnatdi.", ["install solar panels"], "🔆"),
    s(t, "make a difference", "/meɪk ə ˈdɪfrəns/", "B1", "neutral", "o'zgarish yasamoq", "To have a positive effect.", "Small actions can make a difference.", "Kichik harakatlar o'zgarish yasashi mumkin.", ["really make a difference"], "✨"),
    s(t, "do my bit", "/duː maɪ ˈbɪt/", "B2", "informal", "o'z hissamni qo'shmoq", "To do your share of work for a good cause.", "I cycle to work to do my bit for the planet.", "Sayyora uchun o'z hissamni qo'shish uchun ishga velosipedda boraman.", ["do your bit"], "🚲"),
    s(t, "endangered animals", "/ɪnˌdeɪndʒəd ˈænɪmlz/", "B1", "neutral", "yo'qolib ketish xavfidagi hayvonlar", "Animals that may soon disappear.", "Snow leopards are endangered animals, so they need protection.", "Qor qoplonlari yo'qolib ketish xavfidagi hayvonlar, shuning uchun himoyaga muhtoj.", ["protect endangered animals"], "🐆"),
    s(t, "national park", "/ˌnæʃnəl ˈpɑːk/", "B1", "neutral", "milliy bog'", "A large protected area of natural land.", "I'd like to visit every national park in Uzbekistan.", "O'zbekistondagi har bir milliy bog'ga borishni xohlayman.", ["visit a national park"], "🏕️"),
    s(t, "drinking water", "/ˈdrɪŋkɪŋ ˌwɔːtə/", "B1", "neutral", "ichimlik suvi", "Water that is safe to drink.", "Clean drinking water is not available everywhere.", "Toza ichimlik suvi hamma joyda mavjud emas.", ["clean drinking water"], "🚰"),
    s(t, "the planet", "/ðə ˈplænɪt/", "A2", "neutral", "sayyora", "The Earth.", "We all need to do more to protect the planet.", "Barchamiz sayyorani asrash uchun ko'proq harakat qilishimiz kerak.", ["save the planet", "protect the planet"], "🌍"),
    s(t, "nature lover", "/ˈneɪtʃə ˌlʌvə/", "B1", "informal", "tabiat ishqibozi", "Someone who loves being outdoors.", "I'm a real nature lover; I go hiking every month.", "Men haqiqiy tabiat ishqibozi; har oy tog'ga yurishga chiqaman.", ["a real nature lover"], "🥾"),
    s(t, "the seasons are changing", "/ðə ˌsiːznz ə ˈtʃeɪndʒɪŋ/", "B1", "neutral", "fasllar o'zgarmoqda", "Weather patterns are not what they used to be.", "My grandmother says the seasons are changing; winters are shorter now.", "Buvim fasllar o'zgarmoqda, deydi; qishlar endi qisqaroq.", ["the seasons are changing"], "🍂"),
    s(t, "car-free day", "/ˌkɑː friː ˈdeɪ/", "B2", "neutral", "avtomobilsiz kun", "A day when cars are not allowed in a city area.", "Our city should have a car-free day every month.", "Shahrimizda har oy avtomobilsiz kun bo'lishi kerak.", ["a car-free day"], "🚷"),
  ],
  idioms: [
    idiom(t, "a drop in the ocean", "dengizdan bir tomchi", "A very small amount compared to what is needed.", "One person recycling is a drop in the ocean, but it still matters.", "Talking about small contributions.", "neutral"),
    idiom(t, "out of the woods", "xavfdan qutulgan", "Out of danger or difficulty.", "The forest is recovering, but it isn't out of the woods yet.", "Talking about recovery.", "informal"),
    idiom(t, "a breath of fresh air", "yangi nafas, yoqimli yangilik", "Something new and refreshing.", "Our new teacher was a breath of fresh air.", "Praising something refreshing.", "neutral"),
    idiom(t, "the calm before the storm", "bo'rondan oldingi sukunat", "A quiet period before trouble.", "The weather was strangely still. It was the calm before the storm.", "Describing quiet before problems.", "neutral"),
    idiom(t, "make hay while the sun shines", "temirni qizig'ida bos", "Use a good opportunity while it lasts.", "The weather's lovely, so let's go hiking. Make hay while the sun shines!", "Encouraging action now.", "informal"),
  ],
  dialogue: [
    { speaker: "A", line: "Do you care about the environment?" },
    { speaker: "B", line: "Yes. My family decided to go green last year." },
    { speaker: "A", line: "What do you do?" },
    { speaker: "B", line: "We sort the rubbish, save energy and I always carry a reusable bag." },
    { speaker: "A", line: "Does it really help?" },
    { speaker: "B", line: "It's a drop in the ocean, but small actions can make a difference." },
    { speaker: "A", line: "What environmental problem worries you most?" },
    { speaker: "B", line: "The smog in winter and the heatwaves in summer. My grandmother says the seasons are changing." },
  ],
};
