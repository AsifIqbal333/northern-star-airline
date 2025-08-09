<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class ArticlesTableSeeder extends Seeder
{

    /**
     * Auto generated seed file
     *
     * @return void
     */
    public function run()
    {
        

        \DB::table('articles')->delete();
        
        \DB::table('articles')->insert(array (
            0 => 
            array (
                'id' => 1,
                'slug' => 'renewable-energy-investment',
                'type' => 'investment',
                'title' => '{"en": "Renewable Energy Investment", "ti": "Renewable Energy Investment"}',
            'excerpt' => '{"en": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous efforts to innovate and expand in a competitive market.", "ti": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous efforts to innovate and expand in a competitive market."}',
            'description' => '{"en": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning.", "ti": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning."}',
                'roi' => 88,
                'status' => 1,
                'created_at' => '2025-07-11 05:37:27',
                'updated_at' => '2025-07-11 06:06:16',
            ),
            1 => 
            array (
                'id' => 2,
                'slug' => 'renewable-energy-investment-1',
                'type' => 'investment',
                'title' => '{"en": "Renewable Energy Investment", "ti": "Renewable Energy Investment"}',
            'excerpt' => '{"en": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous efforts to innovate and expand in a competitive market.", "ti": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous efforts to innovate and expand in a competitive market."}',
            'description' => '{"en": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning", "ti": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning"}',
                'roi' => 55,
                'status' => 1,
                'created_at' => '2025-07-11 07:08:21',
                'updated_at' => '2025-07-11 07:08:21',
            ),
            2 => 
            array (
                'id' => 4,
                'slug' => 'company-achieves-30-yoy-growth',
                'type' => 'shareholder-communication',
                'title' => '{"en": "Company Achieves 30% YOY Growth", "ti": "Company Achieves 30% YOY Growth"}',
            'excerpt' => '{"en": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous efforts to innovate and expand in a competitive market.", "ti": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous efforts to innovate and expand in a competitive market."}',
            'description' => '{"en": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning", "ti": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning"}',
                'roi' => NULL,
                'status' => 1,
                'created_at' => '2025-07-11 07:24:11',
                'updated_at' => '2025-07-11 07:24:11',
            ),
            3 => 
            array (
                'id' => 5,
                'slug' => 'how-to-drive-a-car-safely',
                'type' => 'news',
                'title' => '{"en": "How to Drive a Car Safely", "ti": "How to Drive a Car Safely"}',
                'excerpt' => '{"en": "Ah, the joy of the open road—it’s a good feeling. But if you’re new to driving, you may feel a little nervous about getting behind the wheel. Don’t worry. While it’s true that accidents can happen to anybody, there are things you can do to drive safely and do your best to avoid them.", "ti": "Ah, the joy of the open road—it’s a good feeling. But if you’re new to driving, you may feel a little nervous about getting behind the wheel. Don’t worry. While it’s true that accidents can happen to anybody, there are things you can do to drive safely and do your best to avoid them."}',
            'description' => '{"en": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning", "ti": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning"}',
                'roi' => NULL,
                'status' => 1,
                'created_at' => '2025-07-11 07:26:43',
                'updated_at' => '2025-07-11 07:26:43',
            ),
            4 => 
            array (
                'id' => 6,
                'slug' => 'how-to-make-dance-music',
                'type' => 'news',
                'title' => '{"en": "How to Make Dance Music", "ti": "How to Make Dance Music"}',
            'excerpt' => '{"en": "Download torrents from verified or trusted uploaders. If you\'re a BitTorrent user looking for safety tips, use this method. Both of the big-name BitTorrent indexers (The Pirate Bay and KickAssTorrents) use symbols to highlight torrents uploaded by verified users.", "ti": "Download torrents from verified or trusted uploaders. If you\'re a BitTorrent user looking for safety tips, use this method. Both of the big-name BitTorrent indexers (The Pirate Bay and KickAssTorrents) use symbols to highlight torrents uploaded by verified users."}',
            'description' => '{"en": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning", "ti": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning"}',
                'roi' => NULL,
                'status' => 1,
                'created_at' => '2025-07-11 07:28:57',
                'updated_at' => '2025-07-11 07:28:57',
            ),
            5 => 
            array (
                'id' => 7,
                'slug' => 'opening-day-of-boating-season-seattle-wa',
                'type' => 'event',
                'title' => '{"en": "Opening Day of Boating Season, Seattle WA", "ti": "Opening Day of Boating Season, Seattle WA"}',
            'excerpt' => '{"en": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous efforts to innovate and expand in a competitive market.", "ti": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous efforts to innovate and expand in a competitive market."}',
            'description' => '{"en": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning", "ti": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning"}',
                'roi' => NULL,
                'status' => 1,
                'created_at' => '2025-07-11 07:30:33',
                'updated_at' => '2025-07-11 07:30:33',
            ),
            6 => 
            array (
                'id' => 8,
                'slug' => 'how-to-choose-the-right-laptop-for-programming',
                'type' => 'event',
                'title' => '{"en": "How to choose the right laptop for programming", "ti": "How to choose the right laptop for programming"}',
            'excerpt' => '{"en": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous efforts to innovate and expand in a competitive market.", "ti": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous efforts to innovate and expand in a competitive market."}',
            'description' => '{"en": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning", "ti": "Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic planning"}',
                'roi' => NULL,
                'status' => 1,
                'created_at' => '2025-07-11 07:32:30',
                'updated_at' => '2025-07-11 07:32:30',
            ),
        ));
        
        
    }
}