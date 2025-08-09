<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class ProductColorVariantsTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('product_color_variants')->delete();
        
        \DB::table('product_color_variants')->insert(array (
            0 => 
            array (
                'id' => 1,
                'product_id' => 1,
                'name' => '{"en": "Gray", "ti": "Gray"}',
                'price' => '56.00',
                'sku' => 'sku-305',
                'stock' => 89,
                'created_at' => '2025-07-14 18:51:08',
                'updated_at' => '2025-07-14 18:51:08',
            ),
            1 => 
            array (
                'id' => 2,
                'product_id' => 1,
                'name' => '{"en": "Red", "ti": "Red"}',
                'price' => '77.75',
                'sku' => 'sku-3055',
                'stock' => 36,
                'created_at' => '2025-07-14 18:51:08',
                'updated_at' => '2025-07-14 18:51:08',
            ),
            2 => 
            array (
                'id' => 3,
                'product_id' => 2,
                'name' => '{"en": "Blue", "ti": null}',
                'price' => '100.00',
                'sku' => '1455',
                'stock' => 10,
                'created_at' => '2025-07-14 18:52:07',
                'updated_at' => '2025-07-14 18:52:07',
            ),
            3 => 
            array (
                'id' => 4,
                'product_id' => 3,
                'name' => '{"en": "Red", "ti": "Red"}',
                'price' => '45.00',
                'sku' => 'proc234',
                'stock' => 20,
                'created_at' => '2025-07-14 18:53:25',
                'updated_at' => '2025-07-14 18:53:25',
            ),
            4 => 
            array (
                'id' => 5,
                'product_id' => 3,
                'name' => '{"en": "Green", "ti": "Green"}',
                'price' => '89.00',
                'sku' => 'sku-30534',
                'stock' => 15,
                'created_at' => '2025-07-14 18:53:25',
                'updated_at' => '2025-07-14 18:53:25',
            ),
        ));
        
        
    }
}