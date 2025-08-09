<?php

use App\Enums\UserRole;

if (!function_exists('route_name')) {
    function route_name($role_id = null)
    {
        if (!$role_id) {
            $role_id = auth()->user()->role_id;
        }

        return match ($role_id) {
            UserRole::ADMIN->value => 'admin.',
            UserRole::VENDOR->value => 'vendor.',
            UserRole::CORPORATE->value => 'corporate.',
            UserRole::WAKAMILE->value => 'wakamile.',
            UserRole::USER->value => 'user.',
        };
    }
}

if (!function_exists('view_root')) {
    function view_root($role_id = null)
    {
        if (!$role_id) {
            $role_id = auth()->user()->role_id;
        }

        return match ($role_id) {
            UserRole::ADMIN->value => 'admin',
            UserRole::VENDOR->value => 'vendor',
            UserRole::CORPORATE->value => 'corporate',
            UserRole::WAKAMILE->value => 'wakamile',
            UserRole::USER->value => 'user',
        };
    }
}

