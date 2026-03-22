import { AnalysisResultType } from "./types/analysisResultType";
import { SuggestedProductType } from "./types/suggestedProductType";

export const outfitAnalysis: AnalysisResultType = {
    detectedClothing: [
        {
            type: "shirt",
            description: "white button-up shirt",
            confidence: 0.95,
            attributes: {
                sleeve: "full sleeve",
                fit: "regular",
                pattern: "solid",
            },
        },
        {
            type: "suit jacket",
            description: "black suit jacket",
            confidence: 0.96,
            attributes: {
                fit: "regular",
                material: "wool",
            },
        },
        // {
        //     type: "pants",
        //     description: "black dress pants",
        //     confidence: 0.95,
        //     attributes: {
        //         fit: "regular",
        //         material: "wool",
        //     },
        // },
        // {
        //     type: "sandals",
        //     description: "brown flip-flops",
        //     confidence: 0.94,
        //     attributes: {
        //         material: "leather",
        //     },
        // },
    ],

    detectedColors: {
        primary: "black",
        secondary: "white",
        palette: ["black", "white", "brown"],
    },

    styleCategory: {
        main: "business casual",
        subStyle: "smart-casual",
    },

    visualAssessment: {
        looksGood: [
            "professional appearance",
            "contrast between jacket and shirt",
            "clean lines",
        ],
        fitRating: 7,
    },

    ageSuitability: {
        recommendedAgeRange: "25-45",
        versatility: "young professional",
    },

    suitabilityScores: {
        office: 8,
        casual: 7,
        college: 6,
        party: 4,
        formalEvent: 6,
        travel: 5,
        meeting: 8,
    },

    improvementTips: [
        "consider shoes with more coverage for a formal look",
        "add a tie for a more polished business attire",
        "ensure pants are pressed for a sharp appearance",
    ],

    matchingSuggestions: {
        shoes: ["black leather shoes", "brown leather shoes"],
        belt: ["black leather belt", "brown leather belt"],
        accessories: ["minimal watch", "simple tie"],
    },

    occasionSuitability: [
        "office",
        "casual business meetings",
        "colleagues lunch",
        "smart-casual events",
    ],

    confidenceLevels: {
        clothingDetection: 0.98,
        colorAccuracy: 0.97,
        stylePrediction: 0.95,
    },

    overallRating: {
        score: 7.5,
        verdict: "Good, with room for minor adjustments",
    },

    metadata: {
        analyzedAt: "2024-05-22T14:30:00Z",
        aiModel: "outfit-analysis-v1",
    },
};


export const suggestedProduct: { query: string, products: SuggestedProductType[] }[] = [
    {
        "query": "brown leather shoes",
        "products": [
            {
                "asin": "B0CDQ9MHST",
                "product_title": "Hush Puppies Men&#x27;s Slip-on Formal Shoes",
                "product_price": "₹1,750",
                "product_original_price": "₹3,499",
                "currency": "INR",
                "product_star_rating": "3.8",
                "product_num_ratings": 778,
                "product_url": "https://www.amazon.in/dp/B0CDQ9MHST",
                "product_photo": "https://m.media-amazon.com/images/I/71CUFRkuFKL._AC_UL960_QL65_.jpg",
                "product_num_offers": 1,
                "product_minimum_offer_price": "₹1,750",
                "is_best_seller": false,
                "is_amazon_choice": false,
                "is_prime": false,
                "climate_pledge_friendly": false,
                "sales_volume": null,
                "delivery": "FREE delivery Wed, 25 MarOr fastest delivery Tue, 24 Mar",
                "has_variations": true
            },
            {
                "asin": "B0BVZ29MSM",
                "product_title": "Liberty Fortune HOL-125E – Premium Leather Oxford Brogue Lacing Formal Shoes – Stylish, Cushioned &amp; Non-Slip – Business, Wedding, Office Wear – Black, Brown, Tan – Shoes for Men Formal",
                "product_price": "₹1,299",
                "product_original_price": "₹2,199",
                "currency": "INR",
                "product_star_rating": "3.9",
                "product_num_ratings": 1083,
                "product_url": "https://www.amazon.in/dp/B0BVZ29MSM",
                "product_photo": "https://m.media-amazon.com/images/I/51Fd-mTBfQL._AC_UL960_QL65_.jpg",
                "product_num_offers": 1,
                "product_minimum_offer_price": "₹1,299",
                "is_best_seller": false,
                "is_amazon_choice": false,
                "is_prime": false,
                "climate_pledge_friendly": false,
                "sales_volume": "50+ bought in past month",
                "delivery": "FREE delivery Wed, 25 MarOr fastest delivery Tue, 24 Mar",
                "has_variations": true
            },
            {
                "asin": "B0CDQ8TY85",
                "product_title": "Hush Puppies Men&#x27;s Lace-up Formal Shoes",
                "product_price": "₹1,979",
                "product_original_price": "₹3,299",
                "currency": "INR",
                "product_star_rating": "3.9",
                "product_num_ratings": 1264,
                "product_url": "https://www.amazon.in/dp/B0CDQ8TY85",
                "product_photo": "https://m.media-amazon.com/images/I/718Xy+ee5LL._AC_UL960_QL65_.jpg",
                "product_num_offers": 1,
                "product_minimum_offer_price": "₹1,979",
                "is_best_seller": false,
                "is_amazon_choice": false,
                "is_prime": false,
                "climate_pledge_friendly": false,
                "sales_volume": null,
                "delivery": "FREE delivery Wed, 25 Mar",
                "has_variations": true
            }
        ]
    },
    {
        "query": "dark brown leather belt",
        "products": [
            {
                "asin": "B0824PLNV5",
                "product_title": "URBAN FOREST Leather Belt for Men",
                "product_price": "₹496",
                "product_original_price": "₹2,000",
                "currency": "INR",
                "product_star_rating": "4",
                "product_num_ratings": 10435,
                "product_url": "https://www.amazon.in/dp/B0824PLNV5",
                "product_photo": "https://m.media-amazon.com/images/I/81jv56HsVOL._AC_UL960_QL65_.jpg",
                "product_num_offers": 1,
                "product_minimum_offer_price": "₹496",
                "is_best_seller": false,
                "is_amazon_choice": false,
                "is_prime": false,
                "climate_pledge_friendly": false,
                "sales_volume": null,
                "delivery": "FREE delivery Wed, 25 Mar on first orderOr fastest delivery Tue, 24 Mar",
                "has_variations": true,
                "product_badge": "Limited time deal"
            },
            {
                "asin": "B0C3HT1YZF",
                "product_title": "ZORO Men&#x27;s Genuine Leather Belt for Men | Black,Brown,Tan",
                "product_price": "₹239",
                "product_original_price": "₹1,499",
                "currency": "INR",
                "product_star_rating": "3.9",
                "product_num_ratings": 1652,
                "product_url": "https://www.amazon.in/dp/B0C3HT1YZF",
                "product_photo": "https://m.media-amazon.com/images/I/71XETum57DL._AC_UL960_QL65_.jpg",
                "product_num_offers": 1,
                "product_minimum_offer_price": "₹239",
                "is_best_seller": false,
                "is_amazon_choice": false,
                "is_prime": false,
                "climate_pledge_friendly": false,
                "sales_volume": null,
                "delivery": "FREE delivery Wed, 25 Mar on first orderOr fastest delivery Tue, 24 Mar",
                "has_variations": true,
                "product_badge": "Limited time deal"
            },
            {
                "asin": "B0C9727WRP",
                "product_title": "Creature Formal/Casual Black Color Genuine Leather Belts For Men (Length- 46 inches||40MM||BL-042-BLK)",
                "product_price": "₹447",
                "product_original_price": "₹1,999",
                "currency": "INR",
                "product_star_rating": "4",
                "product_num_ratings": 2665,
                "product_url": "https://www.amazon.in/dp/B0C9727WRP",
                "product_photo": "https://m.media-amazon.com/images/I/71I9Q85Um7L._AC_UL960_QL65_.jpg",
                "product_num_offers": 1,
                "product_minimum_offer_price": "₹447",
                "is_best_seller": false,
                "is_amazon_choice": false,
                "is_prime": false,
                "climate_pledge_friendly": false,
                "sales_volume": "400+ bought in past month",
                "delivery": "FREE delivery Wed, 25 Mar on first orderOr fastest delivery Tue, 24 Mar",
                "has_variations": true,
                "product_badge": "Limited time deal"
            }
        ]
    },
    {
        "query": "minimal watch",
        "products": [
            {
                "asin": "B0FWZWKXLC",
                "product_title": "Shocknshop Minimalist Creative Sketch Design Black Analog Plastic Chain Strap Wrist Watch for Men Boys -WCH375",
                "product_price": "₹499",
                "product_original_price": "₹1,999",
                "currency": "INR",
                "product_star_rating": "4",
                "product_num_ratings": 31,
                "product_url": "https://www.amazon.in/dp/B0FWZWKXLC",
                "product_photo": "https://m.media-amazon.com/images/I/71cGhxVGGgL._AC_UL960_QL65_.jpg",
                "product_num_offers": 1,
                "product_minimum_offer_price": "₹499",
                "is_best_seller": false,
                "is_amazon_choice": true,
                "is_prime": false,
                "climate_pledge_friendly": false,
                "sales_volume": "100+ bought in past month",
                "delivery": "FREE delivery Wed, 25 MarOr fastest delivery Tue, 24 Mar",
                "has_variations": false,
                "product_badge": "Amazon's"
            },
            {
                "asin": "B099WNYHY2",
                "product_title": "Fastrack Analog Unisex-Adult Watch",
                "product_price": "₹995",
                "product_original_price": null,
                "currency": "INR",
                "product_star_rating": "4.1",
                "product_num_ratings": 15527,
                "product_url": "https://www.amazon.in/dp/B099WNYHY2",
                "product_photo": "https://m.media-amazon.com/images/I/61FFBTzKiUL._AC_UL960_QL65_.jpg",
                "product_num_offers": 1,
                "product_minimum_offer_price": "₹995",
                "is_best_seller": false,
                "is_amazon_choice": false,
                "is_prime": false,
                "climate_pledge_friendly": false,
                "sales_volume": "1K+ bought in past month",
                "delivery": "FREE delivery Wed, 25 MarOr fastest delivery Tue, 24 Mar",
                "has_variations": false
            },
            {
                "asin": "B0FLQK83JM",
                "product_title": "ON TIME OCTUS Analog Ultra Light Weight Polycarbonate Plastic Strap Unisex Wrist Watch for Man &amp; Woman",
                "product_price": "₹472",
                "product_original_price": "₹999",
                "currency": "INR",
                "product_star_rating": "4",
                "product_num_ratings": 130,
                "product_url": "https://www.amazon.in/dp/B0FLQK83JM",
                "product_photo": "https://m.media-amazon.com/images/I/612-qahn8ML._AC_UL960_QL65_.jpg",
                "product_num_offers": 1,
                "product_minimum_offer_price": "₹472",
                "is_best_seller": false,
                "is_amazon_choice": false,
                "is_prime": false,
                "climate_pledge_friendly": false,
                "sales_volume": "500+ bought in past month",
                "delivery": "FREE delivery Wed, 25 Mar on first order",
                "coupon_text": "Save 3% with coupon",
                "has_variations": false,
                "product_badge": "Limited time deal"
            }
        ]
    }
]