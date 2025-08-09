<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WakaMilesController extends Controller
{
    public function index()
    {
        return Inertia::render('website/wakamiles/index');
    }

    public function earnMiles()
    {
        return Inertia::render('website/wakamiles/earn-miles');
    }

    public function login()
    {
        return Inertia::render('website/wakamiles/login');
    }
    public function register()
    {
        return Inertia::render('website/wakamiles/register');
    }

    public function account()
    {
        return Inertia::render('website/wakamiles/account');
    }
}
