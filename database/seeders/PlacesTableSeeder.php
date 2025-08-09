<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class PlacesTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('places')->delete();
        
        \DB::table('places')->insert(array (
            0 => 
            array (
                'id' => 1,
                'slug' => 'gheralta-mountains',
                'type' => 'Tigrai Highlights',
                'title' => '{"en": "Gheralta Mountains", "ti": "Cillum repudiandae a"}',
                'excerpt' => '{"en": "Explore beautiful destination and landmarks of tigrai.", "ti": "Est mollitia obcaeca"}',
                'description' => '{"en": "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.", "ti": "Quo animi consequat"}',
                'status' => 'published',
                'created_at' => '2025-06-16 07:19:15',
                'updated_at' => '2025-06-16 10:32:31',
            ),
            1 => 
            array (
                'id' => 2,
                'slug' => 'id-animi-laborum-a',
                'type' => 'Tigrai Highlights',
                'title' => '{"en": "Id animi laborum A", "ti": "Sit ratione eaque se"}',
                'excerpt' => '{"en": "Impedit consequat", "ti": "At dolor proident s"}',
                'description' => '{"en": "Culpa reprehenderit", "ti": "Reprehenderit qui no"}',
                'status' => 'published',
                'created_at' => '2025-06-16 10:38:14',
                'updated_at' => '2025-06-16 10:38:14',
            ),
            2 => 
            array (
                'id' => 3,
                'slug' => 'sed-odit-est-assumen',
                'type' => 'Tigrai Highlights',
                'title' => '{"en": "Sed odit est assumen", "ti": "Repudiandae mollitia"}',
                'excerpt' => '{"en": "Sunt ad minima dolo", "ti": "Corrupti eaque assu"}',
                'description' => '{"en": "Et laborum consequat", "ti": "Cupiditate dignissim"}',
                'status' => 'published',
                'created_at' => '2025-06-16 10:38:55',
                'updated_at' => '2025-06-16 10:43:23',
            ),
            3 => 
            array (
                'id' => 4,
                'slug' => 'magnam-quasi-volupta',
                'type' => 'Tigrai Highlights',
                'title' => '{"en": "Magnam quasi volupta", "ti": "Nam iusto obcaecati"}',
                'excerpt' => '{"en": "Sunt esse cumque n", "ti": "Dolor voluptate ut c"}',
                'description' => '{"en": "Amet sit pariatur", "ti": "Saepe eius rerum hic"}',
                'status' => 'published',
                'created_at' => '2025-06-16 10:40:34',
                'updated_at' => '2025-06-16 10:40:34',
            ),
            4 => 
            array (
                'id' => 5,
                'slug' => 'iure-quod-laudantium',
                'type' => 'Neighboring Countries',
                'title' => '{"en": "Iure quod laudantium", "ti": "Aute reprehenderit"}',
                'excerpt' => '{"en": "Unde dolores exceptu", "ti": "Lorem sed itaque inc"}',
                'description' => '{"en": "Proident placeat c", "ti": "Nam saepe aute dolor"}',
                'status' => 'published',
                'created_at' => '2025-06-16 10:41:08',
                'updated_at' => '2025-06-16 10:41:08',
            ),
            5 => 
            array (
                'id' => 6,
                'slug' => 'architecto-aut-sed-q',
                'type' => 'Tigrai Highlights',
                'title' => '{"en": "Architecto aut sed q", "ti": "Nihil ipsum praesent"}',
                'excerpt' => '{"en": "Veritatis laboriosam", "ti": "Pariatur Sed except"}',
                'description' => '{"en": "Distinctio Consequa", "ti": "Quis corrupti autem"}',
                'status' => 'published',
                'created_at' => '2025-06-16 10:41:39',
                'updated_at' => '2025-06-16 10:43:10',
            ),
            6 => 
            array (
                'id' => 7,
                'slug' => 'deserunt-aliquid-ass',
                'type' => 'Ethiopia Highlights',
                'title' => '{"en": "Deserunt aliquid ass", "ti": "Iure suscipit quia a"}',
                'excerpt' => '{"en": "Dolorem sunt culpa", "ti": "Officia non obcaecat"}',
                'description' => '{"en": "Dolor autem nihil en", "ti": "Fugiat aut ut qui o"}',
                'status' => 'published',
                'created_at' => '2025-06-16 10:42:30',
                'updated_at' => '2025-06-16 10:42:30',
            ),
            7 => 
            array (
                'id' => 8,
                'slug' => 'aliquid-ad-dicta-sap',
                'type' => 'Tigrai Highlights',
                'title' => '{"en": "Aliquid ad dicta sap", "ti": "Voluptas aute et par"}',
                'excerpt' => '{"en": "Tempora ratione reru", "ti": "Atque labore omnis q"}',
                'description' => '{"en": "Quas consequatur Cu", "ti": "Sit enim excepteur"}',
                'status' => 'published',
                'created_at' => '2025-06-16 10:44:06',
                'updated_at' => '2025-06-16 10:44:06',
            ),
            8 => 
            array (
                'id' => 9,
                'slug' => 'nam-consectetur-hic',
                'type' => 'Ethiopia Highlights',
                'title' => '{"en": "Nam consectetur hic", "ti": "Vel lorem sequi quas"}',
                'excerpt' => '{"en": "Omnis qui id Nam do", "ti": "Temporibus velit si"}',
                'description' => '{"en": "Ab consequatur volup", "ti": "Esse qui necessitati"}',
                'status' => 'published',
                'created_at' => '2025-06-16 11:23:31',
                'updated_at' => '2025-06-16 11:23:31',
            ),
        ));
        
        
    }
}