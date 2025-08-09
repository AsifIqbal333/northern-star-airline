<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class CategoriesTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('categories')->delete();
        
        \DB::table('categories')->insert(array (
            0 => 
            array (
                'id' => 1,
                'name' => '{"en": "Table", "ti": "Table"}',
                'active' => 1,
                'created_at' => '2025-07-14 18:46:17',
                'updated_at' => '2025-07-14 18:46:31',
            ),
            1 => 
            array (
                'id' => 2,
                'name' => '{"en": "Chair", "ti": "Chair"}',
                'active' => 1,
                'created_at' => '2025-07-14 18:47:48',
                'updated_at' => '2025-07-14 18:47:48',
            ),
        ));
        
        
    }
}