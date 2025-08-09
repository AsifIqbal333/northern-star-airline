<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        return redirect()->intended(route(route_name() . "dashboard", absolute: false));
        // return Inertia::render('dashboard');
    }
}
