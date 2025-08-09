<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class SupportController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        $root = view_root();
        return Inertia::render("$root/support/index", [
            'faqs' => faqs()
        ]);
    }
}
