<?php

namespace App\Http\Controllers\Corporate;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InvestmentOpportunityController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(string $id, Request $request)
    {
        return Inertia::render('corporate/investor-relations/show', ['id' => $id]);
    }
}
