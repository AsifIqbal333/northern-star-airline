<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->callOnce([
            RoleSeeder::class,
            UserSeeder::class
        ]);
        $this->call(PlacesTableSeeder::class);
        $this->call(PlaceSectionsTableSeeder::class);
        $this->call(AttachmentsTableSeeder::class);
        $this->call(ArticlesTableSeeder::class);
        $this->call(ArticleSectionsTableSeeder::class);
        $this->call(CategoriesTableSeeder::class);
        $this->call(ProductsTableSeeder::class);
        $this->call(ProductCategoriesTableSeeder::class);
        $this->call(ProductColorVariantsTableSeeder::class);
    }
}
