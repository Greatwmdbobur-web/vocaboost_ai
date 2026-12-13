import { idiom, s } from "../helpers";
import type { SpeakingTopicContent } from "../types";

const t = "shopping";

export const content: SpeakingTopicContent = {
  status: "draft",
  items: [
    s(t, "go shopping", "/ɡəʊ ˈʃɒpɪŋ/", "A2", "neutral", "xarid qilgani bormoq", "To visit shops to buy things.", "I usually go shopping on Saturday afternoons.", "Odatda shanba kuni tushdan keyin xarid qilgani boraman.", ["go shopping for clothes"], "🛍️"),
    s(t, "window-shopping", "/ˈwɪndəʊ ˌʃɒpɪŋ/", "B2", "informal", "faqat tomosha qilib yurish (do'konlarda)", "Looking at things in shops without buying anything.", "I love window-shopping, but I rarely buy anything.", "Do'konlarni tomosha qilishni yaxshi ko'raman, lekin kamdan-kam narsa sotib olaman.", ["go window-shopping"], "🪟"),
    s(t, "shop around", "/ʃɒp əˈraʊnd/", "B2", "neutral", "narxlarni solishtirib chiqmoq", "To compare prices in different shops before buying.", "It's worth it to shop around for a new phone.", "Yangi telefon uchun narxlarni solishtirib chiqishga arziydi.", ["shop around for"], "🔍"),
    s(t, "bargain", "/ˈbɑːɡɪn/", "B1", "neutral", "arzon xarid", "Something bought for less than its usual price.", "This jacket was a real bargain; it was half price.", "Bu kurtka haqiqiy arzon xarid bo'ldi; yarim narxda edi.", ["a real bargain", "bargain hunting"], "🏷️"),
    s(t, "haggle", "/ˈhæɡl/", "B2", "informal", "savdolashmoq", "To argue about the price of something.", "At Chorsu Bazaar you're expected to haggle.", "Chorsu bozorida savdolashishingiz kutiladi.", ["haggle over the price"], "🗣️"),
    s(t, "rip-off", "/ˈrɪp ɒf/", "B2", "informal", "aldov, juda qimmat narsa", "Something that costs far more than it should.", "Twenty dollars for a coffee? What a rip-off!", "Bir qahva uchun yigirma dollar? Bu aldov-ku!", ["a total rip-off"], "😠"),
    s(t, "on sale", "/ɒn ˈseɪl/", "B1", "neutral", "chegirmada", "Available at a lower price than usual.", "These shoes are on sale this week.", "Bu oyoq kiyimlar shu hafta chegirmada.", ["on sale", "in the sales"], "🔖"),
    s(t, "impulse buy", "/ˈɪmpʌls baɪ/", "B2", "informal", "o'ylamasdan qilingan xarid", "Something you buy suddenly without planning.", "That expensive hat was an impulse buy.", "O'sha qimmat shlyapa o'ylamasdan qilingan xarid edi.", ["an impulse buy", "impulse buying"], "💥"),
    s(t, "shopaholic", "/ˌʃɒpəˈhɒlɪk/", "B2", "informal", "xaridga qaram odam", "Someone who cannot stop shopping.", "My cousin is a real shopaholic.", "Amakivachcham haqiqiy xaridga qaram odam.", ["a real shopaholic"], "🛒"),
    s(t, "shop online", "/ʃɒp ˌɒnˈlaɪn/", "B1", "neutral", "onlayn xarid qilmoq", "To buy things through the internet.", "I prefer to shop online because it saves time.", "Onlayn xarid qilishni afzal ko'raman, chunki vaqtni tejaydi.", ["shop online", "online shopping"], "💻"),
    s(t, "try on", "/traɪ ˈɒn/", "A2", "neutral", "kiyib ko'rmoq", "To put on clothes to see if they fit.", "I always try on jeans before I buy them.", "Jinsini sotib olishdan oldin doim kiyib ko'raman.", ["try on clothes", "the changing room"], "👖"),
    s(t, "fit", "/fɪt/", "A2", "neutral", "o'lchamiga to'g'ri kelmoq", "To be the right size.", "These trousers don't fit me any more.", "Bu shim endi menga to'g'ri kelmaydi.", ["fit perfectly", "doesn't fit"], "📏"),
    s(t, "suit", "/suːt/", "B1", "neutral", "yarashmoq", "To look good on someone.", "That colour really seems to suit you.", "Bu rang sizga haqiqatan yarashganga o'xshaydi.", ["suit you", "really suit"], "👗"),
    s(t, "refund", "/ˈriːfʌnd/", "B1", "neutral", "pulni qaytarish", "Money given back when you return something.", "I took the broken headphones back and got a refund.", "Buzilgan quloqchinlarni qaytarib, pulimni oldim.", ["get a refund", "ask for a refund"], "↩️"),
    s(t, "receipt", "/rɪˈsiːt/", "B1", "neutral", "chek", "A piece of paper showing what you paid.", "Keep the receipt in case you need to return it.", "Qaytarishingiz kerak bo'lsa, chekni saqlab qo'ying.", ["keep the receipt"], "🧾"),
    s(t, "brand-name", "/ˈbrænd neɪm/", "B2", "neutral", "brend, mashhur markali", "Made by a well-known company.", "I don't care about brand-name clothes.", "Brend kiyimlarga ahamiyat bermayman.", ["brand-name products"], "™️"),
    s(t, "second-hand", "/ˌsekənd ˈhænd/", "B1", "neutral", "ishlatilgan", "Owned by someone else before.", "I bought a second-hand bike for half the price.", "Yarim narxga ishlatilgan velosiped sotib oldim.", ["second-hand clothes", "buy second-hand"], "♻️"),
    s(t, "shopping mall", "/ˈʃɒpɪŋ mɔːl/", "B1", "neutral", "savdo markazi", "A large building with many shops.", "Teenagers often meet at the shopping mall.", "O'smirlar ko'pincha savdo markazida uchrashadi.", ["a big shopping mall"], "🏬"),
    s(t, "local market", "/ˌləʊkl ˈmɑːkɪt/", "B1", "neutral", "mahalliy bozor", "An outdoor or indoor place where people sell food and goods.", "I buy fruit at the local market; it's fresher.", "Mevani mahalliy bozordan olaman; u yangiroq.", ["at the local market"], "🍉"),
    s(t, "splash out", "/splæʃ ˈaʊt/", "B2", "informal", "pulni ayamay sarflamoq", "To spend a lot of money on something special.", "I'm going to splash out on a nice watch for my dad.", "Dadamga chiroyli soat uchun pulni ayamay sarflamoqchiman.", ["splash out on"], "💸"),
    s(t, "can't afford", "/kɑːnt əˈfɔːd/", "B1", "neutral", "pulim yetmaydi", "Not having enough money for something.", "I can't afford designer clothes.", "Brend kiyimlarga pulim yetmaydi.", ["can't afford it"], "🚫"),
    s(t, "pricey", "/ˈpraɪsi/", "B2", "informal", "qimmatroq", "Expensive.", "That café is nice but a bit pricey.", "U kafe yaxshi, lekin biroz qimmat.", ["a bit pricey", "quite pricey"], "💰"),
    s(t, "good value for money", "/ɡʊd ˌvæljuː fə ˈmʌni/", "B2", "neutral", "narxiga arziydigan", "Worth the price you pay.", "The lunch menu is good value for money.", "Tushlik menyusi narxiga arziydi.", ["good value for money"], "👌"),
    s(t, "delivery", "/dɪˈlɪvəri/", "B1", "neutral", "yetkazib berish", "Bringing goods to your home.", "Free delivery is the main reason I shop online.", "Bepul yetkazib berish onlayn xarid qilishimning asosiy sababi.", ["free delivery", "next-day delivery"], "🚚"),
    s(t, "queue", "/kjuː/", "B1", "neutral", "navbat", "A line of people waiting.", "I hate waiting in a long queue at the checkout.", "Kassadagi uzun navbatda kutishni yomon ko'raman.", ["wait in a queue", "a long queue"], "🧍‍♂️"),
  ],
  idioms: [
    idiom(t, "shop till you drop", "holdan toyguncha xarid qilmoq", "To shop for a very long time.", "On my birthday, my sister and I shopped till we dropped.", "Describing a long shopping trip.", "informal"),
    idiom(t, "cost an arm and a leg", "juda qimmatga tushmoq", "To be very expensive.", "That new phone costs an arm and a leg.", "Complaining about prices.", "informal"),
    idiom(t, "a steal", "suv tekin", "Something very cheap for its value.", "I got these boots for ten dollars. They were a steal!", "Boasting about a cheap purchase.", "informal"),
    idiom(t, "money doesn't grow on trees", "pul daraxtda o'smaydi", "Money is limited, so spend it carefully.", "My parents always said money doesn't grow on trees.", "Talking about spending carefully.", "informal"),
    idiom(t, "pay through the nose", "haddan tashqari ko'p pul to'lamoq", "To pay too much for something.", "We paid through the nose for tickets at the last minute.", "Complaining about overpaying.", "informal"),
  ],
  dialogue: [
    { speaker: "A", line: "Do you enjoy shopping?" },
    { speaker: "B", line: "I love window-shopping, but I'm careful with money." },
    { speaker: "A", line: "Do you shop online or in stores?" },
    { speaker: "B", line: "Mostly online. Free delivery is great, and I hate waiting in a queue." },
    { speaker: "A", line: "Where do you buy food?" },
    { speaker: "B", line: "At the local market. You can haggle, and it's good value for money." },
    { speaker: "A", line: "What was your last big purchase?" },
    { speaker: "B", line: "I splashed out on headphones. They cost an arm and a leg, but they're amazing." },
  ],
};
