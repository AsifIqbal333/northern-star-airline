<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class ProductsTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('products')->delete();
        
        \DB::table('products')->insert(array (
            0 => 
            array (
                'id' => 1,
                'slug' => 'ecoflow-stainless-steel-water-bottle',
                'name' => '{"en": "EcoFlow Stainless Steel Water Bottle", "ti": "EcoFlow Stainless Steel Water Bottle"}',
                'excerpt' => '{"en": "A durable, double-walled stainless steel water bottle designed to keep drinks hot for 12 hours or cold for 24 hours. Leak-proof, eco-friendly, and perfect for travel or gym use.", "ti": "A durable, double-walled stainless steel water bottle designed to keep drinks hot for 12 hours or cold for 24 hours. Leak-proof, eco-friendly, and perfect for travel or gym use."}',
                'description' => '{"en": "Keep your drinks hot or cold all day with this stylish and sustainable bottle.", "ti": "Keep your drinks hot or cold all day with this stylish and sustainable bottle."}',
            'measurement' => '750 ml (25 oz)',
                'active' => 1,
                'created_at' => '2025-07-14 18:51:08',
                'updated_at' => '2025-07-14 18:51:08',
            ),
            1 => 
            array (
                'id' => 2,
                'slug' => 'oakridge-memory-foam-pillow',
                'name' => '{"en": "Oakridge Memory Foam Pillow", "ti": "Oakridge Memory Foam Pillow"}',
                'excerpt' => '{"en": "Experience restful sleep with the Oakridge Memory Foam Pillow. Ergonomically contoured to support the neck and spine alignment. Ideal for side and back sleepers.", "ti": "Experience restful sleep with the Oakridge Memory Foam Pillow. Ergonomically contoured to support the neck and spine alignment. Ideal for side and back sleepers."}',
                'description' => '{"en": "Say goodbye to neck pain with our premium memory foam support pillow.", "ti": "Say goodbye to neck pain with our premium memory foam support pillow."}',
                'measurement' => '24 x 16 x 5 inches',
                'active' => 1,
                'created_at' => '2025-07-14 18:52:07',
                'updated_at' => '2025-07-14 18:52:07',
            ),
            2 => 
            array (
                'id' => 3,
                'slug' => 'emberlight-soy-wax-candle-lavender-scent',
                'name' => '{"en": "Emberlight Soy Wax Candle – Lavender Scent", "ti": "Emberlight Soy Wax Candle – Lavender Scent"}',
                'excerpt' => '{"en": "Hand-poured soy wax candle with a calming lavender fragrance. Made with natural essential oils and cotton wick for clean, long-lasting burning.", "ti": "Hand-poured soy wax candle with a calming lavender fragrance. Made with natural essential oils and cotton wick for clean, long-lasting burning."}',
                'description' => '{"en": "Set the mood with a soothing lavender-scented candle made from pure soy wax.", "ti": "Set the mood with a soothing lavender-scented candle made from pure soy wax."}',
            'measurement' => '8 oz (burn time approx. 40 hours)',
                'active' => 1,
                'created_at' => '2025-07-14 18:53:25',
                'updated_at' => '2025-07-14 18:53:25',
            ),
        ));
        
        
    }
}