<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class PlaceSectionsTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('place_sections')->delete();
        
        \DB::table('place_sections')->insert(array (
            0 => 
            array (
                'id' => 1,
                'place_id' => 1,
                'heading' => '{"en": "A haven for adventurers and history enthusiasts!", "ti": "Magna perferendis di"}',
                'content' => '{"en": "Nestled in the heart of Ethiopia, the Gheralta Mountains offer a breathtaking blend of adventure and history. Towering sandstone cliffs challenge thrill-seekers with exhilarating hikes, while hidden within these rugged landscapes lie ancient rock-hewn churches, some dating back to the 4th century. Whether you\'re scaling dramatic peaks for panoramic views or exploring centuries-old frescoes and sacred sites, Gheralta is a destination where nature and heritage come together in an unforgettable journey.", "ti": "Nulla aperiam unde a"}',
                'created_at' => '2025-06-16 07:19:18',
                'updated_at' => '2025-06-16 10:30:49',
            ),
            1 => 
            array (
                'id' => 2,
                'place_id' => 1,
                'heading' => '{"en": "Best Hiking Routes in Gheralta", "ti": "Aut pariatur Ipsa"}',
                'content' => '{"en": "Gheralta is a paradise for hikers, offering trails that blend adventure with history. Whether you\'re looking for a challenging climb or a scenic trek, these routes will lead you through breathtaking landscapes and ancient treasures.", "ti": "Nostrud dolores omni"}',
                'created_at' => '2025-06-16 10:30:49',
                'updated_at' => '2025-06-16 10:30:49',
            ),
            2 => 
            array (
                'id' => 3,
                'place_id' => 1,
                'heading' => '{"en": "Heading", "ti": "Heading"}',
                'content' => '{"en": "One of Ethiopia’s most famous and exhilarating hikes, the Abuna Yemata Guh trek is not for the faint-hearted. The trail features a steep, near-vertical rock climb requiring handholds and footholds, making it an adrenaline-pumping adventure. However, the effort is well worth it—at the summit, hikers are rewarded with stunning panoramic views of the surrounding mountains and valleys. The highlight of this trek is the rock-hewn church of Abuna Yemata Guh, perched at the peak and adorned with ancient frescoes and religious paintings that date back over a thousand years.", "ti": "Nulla cupidatat cons"}',
                'created_at' => '2025-06-16 10:30:49',
                'updated_at' => '2025-06-16 18:44:24',
            ),
            3 => 
            array (
                'id' => 4,
                'place_id' => 1,
                'heading' => '{"en": "Why do we use it?", "ti": "Est sit sequi pariat"}',
                'content' => '{"en": "The Maryam Korkor trail offers a more moderate hike while still providing breathtaking scenery. This route takes you through vast plateaus, winding footpaths, and striking rock formations before reaching the magnificent church of Maryam Korkor. This church, carved into a sheer rock face, boasts impressive architectural details and mesmerizing religious artwork. Along the way, you’ll enjoy sweeping views of the Gheralta landscape, with its golden-hued cliffs and rolling hills stretching as far as the eye can see.", "ti": "Elit deserunt earum"}',
                'created_at' => '2025-06-16 10:30:49',
                'updated_at' => '2025-06-16 18:18:10',
            ),
            4 => 
            array (
                'id' => 5,
                'place_id' => 2,
                'heading' => '{"en": "Non ut optio fugiat", "ti": "Ad in laborum quis u"}',
                'content' => '{"en": "Quas mollit consequa", "ti": "Saepe obcaecati cum"}',
                'created_at' => '2025-06-16 10:38:14',
                'updated_at' => '2025-06-16 10:38:14',
            ),
            5 => 
            array (
                'id' => 6,
                'place_id' => 3,
                'heading' => '{"en": "Sint expedita dolor", "ti": "Dolores dolores eos"}',
                'content' => '{"en": "Adipisicing reiciend", "ti": "Accusantium dolorum"}',
                'created_at' => '2025-06-16 10:38:55',
                'updated_at' => '2025-06-16 10:38:55',
            ),
            6 => 
            array (
                'id' => 7,
                'place_id' => 4,
                'heading' => '{"en": "Laborum iste sint d", "ti": "Eveniet a voluptate"}',
                'content' => '{"en": "Et est voluptas rep", "ti": "Consectetur voluptat"}',
                'created_at' => '2025-06-16 10:40:34',
                'updated_at' => '2025-06-16 10:40:34',
            ),
            7 => 
            array (
                'id' => 8,
                'place_id' => 5,
                'heading' => '{"en": "Nisi aut dolor qui a", "ti": "Maxime magni laborum"}',
                'content' => '{"en": "Consequatur harum s", "ti": "Natus minus laborum"}',
                'created_at' => '2025-06-16 10:41:08',
                'updated_at' => '2025-06-16 10:41:08',
            ),
            8 => 
            array (
                'id' => 9,
                'place_id' => 6,
                'heading' => '{"en": "Est saepe explicabo", "ti": "Provident sint non"}',
                'content' => '{"en": "Ipsum tenetur nihil", "ti": "Anim quis autem duci"}',
                'created_at' => '2025-06-16 10:41:39',
                'updated_at' => '2025-06-16 10:41:39',
            ),
            9 => 
            array (
                'id' => 10,
                'place_id' => 7,
                'heading' => '{"en": "Sit deserunt cupida", "ti": "Cillum aperiam sunt"}',
                'content' => '{"en": "Voluptatem Quaerat", "ti": "Sunt ex consequuntur"}',
                'created_at' => '2025-06-16 10:42:30',
                'updated_at' => '2025-06-16 10:42:30',
            ),
            10 => 
            array (
                'id' => 11,
                'place_id' => 8,
                'heading' => '{"en": "Aliquip voluptate ea", "ti": "Reprehenderit earum"}',
                'content' => '{"en": "Nostrum pariatur Se", "ti": "Ut tempore recusand"}',
                'created_at' => '2025-06-16 10:44:06',
                'updated_at' => '2025-06-16 10:44:06',
            ),
            11 => 
            array (
                'id' => 12,
                'place_id' => 9,
                'heading' => '{"en": "Non necessitatibus f", "ti": "Animi magni possimu"}',
                'content' => '{"en": "Nemo magnam ex ea qu", "ti": "Suscipit laboris eum"}',
                'created_at' => '2025-06-16 11:23:31',
                'updated_at' => '2025-06-16 11:23:31',
            ),
            12 => 
            array (
                'id' => 13,
                'place_id' => 1,
                'heading' => '{"ti": null}',
                'content' => '{"en": "New section with image", "ti": "New section with image"}',
                'created_at' => '2025-06-16 18:50:57',
                'updated_at' => '2025-06-16 18:50:57',
            ),
            13 => 
            array (
                'id' => 14,
                'place_id' => 1,
                'heading' => '{"ti": null}',
                'content' => '{"en": "iteration", "ti": "iteration"}',
                'created_at' => '2025-06-16 18:53:35',
                'updated_at' => '2025-06-16 18:53:35',
            ),
        ));
        
        
    }
}