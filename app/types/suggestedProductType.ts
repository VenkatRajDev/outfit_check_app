export type SuggestedProductType = {
    asin: string;
    climate_pledge_friendly?: boolean;
    currency?: string;
    delivery?: string | null;
    has_variations?: boolean;
    is_amazon_choice?: boolean;
    is_best_seller?: boolean;
    is_prime?: boolean;
    product_minimum_offer_price?: string | null;
    product_num_offers?: number | null;
    product_num_ratings?: number | null;
    product_original_price?: string | null;
    product_photo?: string;
    product_price?: string;
    product_star_rating?: string | null;
    product_title?: string;
    product_url?: string;
    sales_volume?: string | null,
    product_badge?: string | null,
    coupon_text?: string | null
};
