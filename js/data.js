// ==========================================================
// ANIME HAVEN - DATA
// To add a figurine: copy one product below, give it a UNIQUE
// id, set its series, and point "images" to your photo files.
// Collection pages, product pages, and the cart all read from
// this file, so you only edit it here.
// ==========================================================

const SERIES = [
    {
        id: "bleach",
        name: "Bleach",
        cover: "bleach/bleach-bg.jpg",
        description: "Ichigo Kurosaki becomes a Soul Reaper and protects humans from evil spirits called Hollows."
    },
    {
        id: "demon-slayer",
        name: "Demon Slayer",
        cover: "demon slayer/ds-bg.jpg",
        description: "Tanjiro Kamado becomes a demon slayer to find a way to turn his sister Nezuko back into a human."
    },
    {
        id: "dragon-ball",
        name: "Dragon Ball",
        cover: "dragon ball/dbz-bg.jpg",
        description: "Goku and his friends train, explore, and face powerful enemies while searching for the Dragon Balls."
    },
    {
        id: "hunter-x-hunter",
        name: "Hunter x Hunter",
        cover: "hxh/hxh-bg.jpg",
        description: "Gon Freecss dreams of becoming a Hunter and finding his missing father."
    },
    {
        id: "jujutsu-kaisen",
        name: "Jujutsu Kaisen",
        cover: "jjk/jjk-bg.jpg",
        description: "Yuji Itadori joins a school where sorcerers learn to fight dangerous curses."
    },
    {
        id: "naruto",
        name: "Naruto",
        cover: "naruto/naruto-bg.jpg",
        description: "Naruto Uzumaki, a young ninja, dreams of becoming the Hokage and earning his village's respect."
    },
    {
        id: "one-piece",
        name: "One Piece",
        cover: "one piece/op-bg.jpg",
        description: "Monkey D. Luffy and his crew sail the seas in search of the legendary treasure called One Piece."
    },
    {
        id: "sailor-moon",
        name: "Sailor Moon",
        cover: "sailor moon/sm-bg.jpg",
        description: "Usagi Tsukino and the Sailor Guardians protect the world from dark forces."
    }
];

const PRODUCTS = [

    // ---------- BLEACH ----------
    {
        id: "ichigo",
        series: "bleach",
        name: "Ichigo Kurosaki",
        description: "Bleach anime figurine of Ichigo Kurosaki.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["bleach/ichigo1.jpg", "bleach/ichigo2.jpg", "bleach/ichigo3.jpg"]
    },

    // ---------- DEMON SLAYER ----------
    {
        id: "tanjiro",
        series: "demon-slayer",
        name: "Tanjiro Kamado",
        description: "Demon Slayer anime figurine of Tanjiro Kamado.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["demon slayer/tanjiro.jpg"]
    },
    {
        id: "nezuko",
        series: "demon-slayer",
        name: "Nezuko Kamado",
        description: "16 cm PVC statue of Nezuko Kamado for desktop display.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["demon slayer/nezuko1.jpg", "demon slayer/nezuko2.jpg", "demon slayer/nezuko3.jpg"]
    },
    {
        id: "kyojuro",
        series: "demon-slayer",
        name: "Kyojuro Rengoku",
        description: "18 cm PVC statue of Kyojuro Rengoku for desktop display.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["demon slayer/kyojuro1.jpg", "demon slayer/kyojuro2.jpg", "demon slayer/kyojuro3.jpg"]
    },

    // ---------- DRAGON BALL ----------
    {
        id: "goku",
        series: "dragon-ball",
        name: "Son Goku",
        description: "32 cm PVC statue of Son Goku for desktop display.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["dragon ball/goku1.jpg", "dragon ball/goku2.jpg", "dragon ball/goku3.jpg"]
    },
    {
        id: "vegetto",
        series: "dragon-ball",
        name: "Vegetto",
        description: "38 cm PVC statue of Vegetto for desktop display.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["dragon ball/vegetto1.jpg", "dragon ball/vegetto2.jpg", "dragon ball/vegetto3.jpg"]
    },
    {
        id: "vegeta",
        series: "dragon-ball",
        name: "Vegeta",
        description: "Dragon Ball anime figurine of Vegeta.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["dragon ball/vegeta1.jpg", "dragon ball/vegeta2.jpg", "dragon ball/vegeta3.jpg"]
    },

    // ---------- HUNTER X HUNTER ----------
    {
        id: "gon",
        series: "hunter-x-hunter",
        name: "Gon Freecss",
        description: "Hunter x Hunter anime figurine of Gon Freecss.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["hxh/gon.jpg"]
    },

    // ---------- JUJUTSU KAISEN ----------
    {
        id: "yuji",
        series: "jujutsu-kaisen",
        name: "Yuji Itadori",
        description: "Jujutsu Kaisen anime figurine of Yuji Itadori.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["jjk/yuji.jpg"]
    },
    {
        id: "gojo",
        series: "jujutsu-kaisen",
        name: "Satoru Gojo",
        description: "10 cm PVC action figure of Satoru Gojo, made for desktop display.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["jjk/gojo1.jpg", "jjk/gojo2.jpg", "jjk/gojo3.jpg"]
    },
    {
        id: "okkotsu",
        series: "jujutsu-kaisen",
        name: "Yuta Okkotsu",
        description: "21 cm PVC statue of Yuta Okkotsu for desktop display.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["jjk/okkotsu1.jpg", "jjk/okkotsu2.jpg", "jjk/okkotsu3.jpg"]
    },
    {
        id: "sukuna",
        series: "jujutsu-kaisen",
        name: "Ryomen Sukuna",
        description: "30 cm PVC statue of Ryomen Sukuna for desktop display.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["jjk/sukuna1.jpg", "jjk/sukuna2.jpg", "jjk/sukuna3.jpg"]
    },

    // ---------- NARUTO ----------
    {
        id: "naruto",
        series: "naruto",
        name: "Naruto Uzumaki",
        description: "30 cm statue of Naruto Uzumaki from the Fourth Great Ninja War scene.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["naruto/naruto1.jpg", "naruto/naruto2.jpg"]
    },
    {
        id: "sasuke",
        series: "naruto",
        name: "Sasuke Uchiha",
        description: "28 cm PVC figure of Sasuke Uchiha for desktop display.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["naruto/sasuke1.jpg", "naruto/sasuke2.jpg", "naruto/sasuke3.jpg"]
    },
    {
        id: "madara",
        series: "naruto",
        name: "Madara Uchiha",
        description: "28 cm PVC figure of Madara Uchiha for desktop display.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["naruto/madara1.jpg", "naruto/madara2.jpg", "naruto/madara3.jpg"]
    },

    // ---------- ONE PIECE ----------
    {
        id: "luffy",
        series: "one-piece",
        name: "Monkey D. Luffy",
        description: "24 cm PVC statue of Monkey D. Luffy for desktop display.",
        price: 1200, oldPrice: 1500, rating: 5.0, reviews: 100,
        images: ["one piece/luffy1.jpg", "one piece/luffy2.jpg", "one piece/luffy3.jpg"]
    },
    {
        id: "zoro",
        series: "one-piece",
        name: "Roronoa Zoro",
        description: "22 cm PVC figure of Roronoa Zoro in his three heads, six arms, nine blades pose.",
        price: 1200, oldPrice: 1500, rating: 5.0, reviews: 100,
        images: ["one piece/zoro1.jpg", "one piece/zoro2.jpg", "one piece/zoro3.jpg"]
    },
    {
        id: "sanji",
        series: "one-piece",
        name: "Sanji Vinsmoke",
        description: "30 cm statue of Sanji Vinsmoke.",
        price: 1200, oldPrice: 1500, rating: 5.0, reviews: 100,
        images: ["one piece/sanji1.jpg", "one piece/sanji2.jpg", "one piece/sanji3.jpg"]
    },
    {
        id: "brook",
        series: "one-piece",
        name: "Brook",
        description: "33 cm PVC statue of Brook for desktop display.",
        price: 1200, oldPrice: 1500, rating: 5.0, reviews: 100,
        images: ["one piece/brook1.jpg", "one piece/brook2.jpg", "one piece/brook3.jpg"]
    },
    {
        id: "nami",
        series: "one-piece",
        name: "Nami",
        description: "26 cm collectible statue of Nami for desktop display.",
        price: 1200, oldPrice: 1500, rating: 5.0, reviews: 100,
        images: ["one piece/nami1.jpg", "one piece/nami2.jpg", "one piece/nami3.jpg"]
    },
    {
        id: "usopp",
        series: "one-piece",
        name: "Usopp",
        description: "25 cm figure of Usopp in his Two Years Later look.",
        price: 1200, oldPrice: 1500, rating: 5.0, reviews: 100,
        images: ["one piece/usopp1.jpg", "one piece/usopp2.jpg", "one piece/usopp3.jpg"]
    },

    // ---------- SAILOR MOON ----------
    {
        id: "moon",
        series: "sailor-moon",
        name: "Sailor Moon",
        description: "35 cm resin statue of Usagi Tsukino by Moon Glow Studio. A rare collector's piece.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["sailor moon/moon1.jpg", "sailor moon/moon2.jpg", "sailor moon/moon3.jpg"]
    },
    {
        id: "mercury",
        series: "sailor-moon",
        name: "Sailor Mercury",
        description: "17 cm PVC action figure of Ami Mizuno from Sailor Moon Crystal.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["sailor moon/mercury1.jpg", "sailor moon/mercury2.jpg", "sailor moon/mercury3.jpg"]
    },
    {
        id: "bandai",
        series: "sailor-moon",
        name: "Sailor Mars",
        description: "29 cm Sailor Mars figure from Bandai Tamashii Nations, imported from Japan.",
        price: 1500, oldPrice: 1800, rating: 5.0, reviews: 87,
        images: ["sailor moon/bandai1.jpg", "sailor moon/bandai2.jpg", "sailor moon/bandai3.jpg"]
    }
];

// Figurines shown on the home page
const FEATURED_IDS = ["gojo", "luffy", "vegetto", "moon"];

// Figurines shown as the three hero images on the home page
const HERO_IDS = ["gojo", "luffy", "moon"];
