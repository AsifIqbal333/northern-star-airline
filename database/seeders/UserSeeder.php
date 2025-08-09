<?php

namespace Database\Seeders;

use App\Enums\UserRole;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = [
            [
                'role_id' => UserRole::ADMIN->value,
                'name' => 'Admin',
                'email' => "admin@northernstarairlines.com",
                'password' => Hash::make('password@123'),
                'remember_token' => Str::random(30),
                'email_verified_at' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'role_id' => UserRole::VENDOR->value,
                'name' => 'Vendor',
                'email' => "vendor@northernstarairlines.com",
                'password' => Hash::make('password@123'),
                'remember_token' => Str::random(30),
                'email_verified_at' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'role_id' => UserRole::CORPORATE->value,
                'name' => 'Corporate',
                'email' => "corporate@northernstarairlines.com",
                'password' => Hash::make('password@123'),
                'remember_token' => Str::random(30),
                'email_verified_at' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'role_id' => UserRole::WAKAMILE->value,
                'name' => 'Wakamile',
                'email' => "wakamile@northernstarairlines.com",
                'password' => Hash::make('password@123'),
                'remember_token' => Str::random(30),
                'email_verified_at' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'role_id' => UserRole::USER->value,
                'name' => 'User',
                'email' => "user@northernstarairlines.com",
                'password' => Hash::make('password@123'),
                'remember_token' => Str::random(30),
                'email_verified_at' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ];

        User::insert($users);
    }
}
