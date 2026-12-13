import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "food";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "home-cooked", "/ˌhəʊm ˈkʊkt/", "B1", "neutral", "uyda pishirilgan", "Made at home, not bought ready-made.", "Nothing beats a home-cooked meal after a long day.", "Uzoq kundan keyin uyda pishirilgan ovqatga hech narsa yetmaydi.", ["a home-cooked meal", "home-cooked food"], "🍲"),
    s(t, "eat out", "/iːt ˈaʊt/", "B1", "neutral", "tashqarida ovqatlanmoq", "To eat at a restaurant or café.", "We eat out about once a month as a family.", "Oila bo'lib oyda bir marta tashqarida ovqatlanamiz.", ["eat out at", "prefer to eat out"], "🍽️"),
    s(t, "takeaway", "/ˈteɪkəweɪ/", "B1", "neutral", "olib ketiladigan ovqat", "Food bought from a restaurant to eat at home (British English).", "On Fridays we often order a takeaway.", "Jumalari ko'pincha olib ketiladigan ovqat buyurtma qilamiz.", ["order a takeaway", "a takeaway pizza"], "🥡"),
    s(t, "mouth-watering", "/ˈmaʊθ ˌwɔːtərɪŋ/", "B2", "neutral", "og'izni suvlantiruvchi", "Looking or smelling so good that you want to eat it.", "The smell of fresh bread is mouth-watering.", "Yangi nonning hidi og'izni suvlantiradi.", ["mouth-watering dishes"], "🤤"),
    s(t, "a sweet tooth", "/ə ˌswiːt ˈtuːθ/", "B2", "informal", "shirinlikka o'ch", "A strong liking for sweet food.", "I've got a sweet tooth, so I can't say no to dessert.", "Shirinlikka o'chman, shuning uchun desertdan voz kecholmayman.", ["have a sweet tooth"], "🍰"),
    s(t, "spicy", "/ˈspaɪsi/", "A2", "neutral", "achchiq, ziravorli", "Having a strong, hot taste from spices.", "I love spicy food, especially Indian dishes.", "Achchiq ovqatni, ayniqsa hind taomlarini yaxshi ko'raman.", ["spicy food", "too spicy"], "🌶️"),
    s(t, "bland", "/blænd/", "B2", "neutral", "ta'msiz", "Having very little flavour.", "Hospital food is often a bit bland.", "Shifoxona ovqati ko'pincha biroz ta'msiz bo'ladi.", ["a bit bland", "bland food"], "🥣"),
    s(t, "traditional dish", "/trəˌdɪʃənl ˈdɪʃ/", "B1", "neutral", "milliy taom", "A meal that has been made in a region for a long time.", "Plov is the most famous traditional dish in Uzbekistan.", "Palov O'zbekistondagi eng mashhur milliy taom.", ["a traditional dish", "our national dish"], "🍛"),
    s(t, "recipe", "/ˈresəpi/", "B1", "neutral", "retsept", "Instructions for cooking a particular dish.", "My grandma's samsa recipe is a family secret.", "Buvimning somsa retsepti oilaviy sir.", ["follow a recipe", "a family recipe"], "📜"),
    s(t, "ingredients", "/ɪnˈɡriːdiənts/", "B1", "neutral", "masalliqlar", "The foods you mix together to make a dish.", "You only need four ingredients for this salad.", "Bu salat uchun atigi to'rtta masalliq kerak.", ["fresh ingredients", "local ingredients"], "🧅"),
    s(t, "junk food", "/ˈdʒʌŋk fuːd/", "B1", "informal", "zararli ovqat", "Unhealthy food with lots of fat, sugar or salt.", "I try to avoid junk food, but crisps are my weakness.", "Zararli ovqatdan qochishga harakat qilaman, lekin chips mening zaif tomonim.", ["eat junk food", "cut out junk food"], "🍔"),
    s(t, "fussy eater", "/ˌfʌsi ˈiːtə/", "B2", "informal", "ovqat tanlaydigan odam", "Someone who only likes a few kinds of food.", "My little brother is a really fussy eater.", "Ukam ovqatni juda tanlaydi.", ["a fussy eater"], "🙅"),
    s(t, "a quick snack", "/ə ˌkwɪk ˈsnæk/", "B1", "neutral", "yengil tamaddi", "A small amount of food eaten between meals.", "I usually have a quick snack between classes.", "Odatda darslar orasida yengil tamaddi qilaman.", ["have a quick snack"], "🍌"),
    s(t, "cook from scratch", "/ˌkʊk frəm ˈskrætʃ/", "B2", "neutral", "noldan pishirmoq", "To make food from basic ingredients, not ready-made products.", "I prefer to cook from scratch when I have time.", "Vaqtim bo'lsa, noldan pishirishni afzal ko'raman.", ["cook from scratch", "make something from scratch"], "👩‍🍳"),
    s(t, "starving", "/ˈstɑːvɪŋ/", "B1", "informal", "juda och", "Very hungry (informal exaggeration).", "I'm starving; let's get something to eat.", "Juda ochman; biror narsa yeylik.", ["absolutely starving"], "😩"),
    s(t, "full", "/fʊl/", "A2", "neutral", "to'q", "Having eaten enough.", "No more for me, thanks; I'm full.", "Menga yetarli, rahmat; to'qman.", ["I'm full", "full up"], "😌"),
    s(t, "street food", "/ˈstriːt fuːd/", "B1", "neutral", "ko'cha taomlari", "Food sold from stalls and carts in public places.", "Street food in Tashkent is cheap and delicious.", "Toshkentdagi ko'cha taomlari arzon va mazali.", ["try the street food", "a street food stall"], "🍢"),
    s(t, "vegetarian", "/ˌvedʒəˈteəriən/", "B1", "neutral", "vegetarian", "Not eating meat or fish.", "It can be difficult to be vegetarian in Uzbekistan.", "O'zbekistonda vegetarian bo'lish qiyin bo'lishi mumkin.", ["a vegetarian dish", "go vegetarian"], "🥦"),
    s(t, "heavy", "/ˈhevi/", "B1", "neutral", "og'ir (hazm qilish qiyin)", "Containing a lot of fat and making you feel full and slow.", "Plov is delicious but quite heavy for dinner.", "Palov mazali, lekin kechki ovqat uchun ancha og'ir.", ["a heavy meal", "quite heavy"], "🧈"),
    s(t, "light meal", "/ˌlaɪt ˈmiːl/", "B1", "neutral", "yengil ovqat", "A small meal that does not make you feel too full.", "I usually have a light meal in the evening.", "Kechqurun odatda yengil ovqatlanaman.", ["a light meal", "something light"], "🥗"),
    s(t, "my go-to", "/maɪ ˈɡəʊ tuː/", "B2", "informal", "doim tanlaydigan narsam", "The thing you always choose.", "Lagman is my go-to dish when I eat out.", "Tashqarida ovqatlanganimda lag'mon doim tanlaydigan taomim.", ["my go-to dish", "my go-to place"], "⭐"),
    s(t, "flavour", "/ˈfleɪvə/", "B1", "neutral", "ta'm", "The particular taste of a food.", "I love the flavour of fresh herbs in soup.", "Sho'rvadagi yangi ko'katlar ta'mini yaxshi ko'raman.", ["a strong flavour", "full of flavour"], "👅"),
    s(t, "in the mood for", "/ɪn ðə ˈmuːd fə/", "B1", "informal", "...ni xohlab turmoq", "To want something at a particular time.", "I'm not really in the mood for pizza tonight.", "Bugun kechqurun pitssa yegim kelmayapti.", ["in the mood for", "not in the mood for"], "🤔"),
    s(t, "help yourself", "/ˌhelp jɔːˈself/", "B1", "neutral", "marhamat, oling", "A polite way of telling a guest to take food.", "There's plenty of fruit on the table, so help yourself.", "Stolda meva ko'p, marhamat, oling.", ["help yourself to"], "🙌"),
    s(t, "set the table", "/ˌset ðə ˈteɪbl/", "A2", "neutral", "dasturxon tuzamoq", "To put plates, cutlery and glasses on the table before a meal.", "It's my job to set the table before dinner.", "Kechki ovqatdan oldin dasturxon tuzash mening vazifam.", ["set the table", "clear the table"], "🍴"),
  ],
  idioms: [
    idiom(t, "eat like a horse", "juda ko'p yemoq", "To eat a lot.", "My brother eats like a horse but never puts on weight.", "Describing someone with a big appetite.", "informal"),
    idiom(t, "a piece of the pie", "ulush", "A share of something good, such as money or success.", "Every company wants a piece of the pie in the food delivery market.", "Talking about sharing profits or success.", "informal"),
    idiom(t, "too many cooks spoil the broth", "qo'y ko'p bo'lsa, cho'pon adashadi (ko'p oshpaz oshni buzadi)", "When too many people try to manage something, the result is bad.", "We all tried to plan the party together, and it was chaos. Too many cooks spoil the broth!", "Commenting on poor teamwork.", "neutral"),
    idiom(t, "bite off more than you can chew", "kuchidan ortiq ishni bo'yniga olmoq", "To try to do more than you are able to.", "I bit off more than I could chew when I offered to cook for thirty guests.", "Talking about taking on too much.", "informal"),
    idiom(t, "spill the beans", "sirni ochib qo'ymoq", "To tell a secret.", "Come on, spill the beans. Who's the birthday cake for?", "Asking or telling about secrets.", "informal"),
  ],
  dialogue: [
    { speaker: "A", line: "What's your favourite food?" },
    { speaker: "B", line: "Plov, definitely. It's our most famous traditional dish, though it's quite heavy." },
    { speaker: "A", line: "Do you cook?" },
    { speaker: "B", line: "Yes, I like to cook from scratch at weekends. My grandma gave me her recipe." },
    { speaker: "A", line: "Do you eat out much?" },
    { speaker: "B", line: "Sometimes. Lagman is my go-to dish. And street food here is amazing." },
    { speaker: "A", line: "Any foods you don't like?" },
    { speaker: "B", line: "I'm not a fussy eater, but I find some food a bit bland. And I've got a sweet tooth!" },
  ],
};
