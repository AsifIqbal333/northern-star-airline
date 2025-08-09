<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class ProductCategoriesTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('product_categories')->delete();
        
        \DB::table('product_categories')->insert(array (
            0 => 
            array (
                'id' => 1,
                'product_id' => 1,
                'category_id' => 1,
                'created_at' => '2025-07-14 18:51:08',
                'updated_at' => '2025-07-14 18:51:08',
            ),
            1 => 
            array (
                'id' => 2,
                'product_id' => 2,
                'category_id' => 1,
                'created_at' => '2025-07-14 18:52:07',
                'updated_at' => '2025-07-14 18:52:07',
            ),
            2 => 
            array (
                'id' => 3,
                'product_id' => 2,
                'category_id' => 2,
                'created_at' => '2025-07-14 18:52:07',
                'updated_at' => '2025-07-14 18:52:07',
            ),
            3 => 
            array (
                'id' => 4,
                'product_id' => 3,
                'category_id' => 2,
                'created_at' => '2025-07-14 18:53:25',
                'updated_at' => '2025-07-14 18:53:25',
            ),
        ));
        
        
    }
}