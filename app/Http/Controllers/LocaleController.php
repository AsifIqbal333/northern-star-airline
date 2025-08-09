<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;

class LocaleController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request)
    {
        $locale = $request->input('locale');

        // Validate that the locale is supported
        if (in_array($locale, ['en', 'ti'])) {
            // Store the locale in the session
            session(['locale' => $locale]);

            // Set the application locale
            App::setLocale($locale);
        }

        return redirect()->back();
    }
}
