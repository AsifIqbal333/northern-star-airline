<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Authorized\FaqRequest;
use App\Models\Faq;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FaqsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('admin/support/faqs/index', [
            'faqs' => $this->transformData(Faq::latest()->get())
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('admin/support/faqs/upsert');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(FaqRequest $request)
    {
        $faq = new Faq();
        $faq->type = $request->type;
        $faq->question = $request->question;
        $faq->answer = $request->answer;

        $faq->save();

        // return true;
    }

    /**
     * Display the specified resource.
     */
    public function show(Faq $faq)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Faq $faq)
    {
        return Inertia::render('admin/support/faqs/upsert', ['faq' => $faq]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(FaqRequest $request, Faq $faq)
    {
        $faq->type = $request->type;
        $faq->question = $request->question;
        $faq->answer = $request->answer;

        $faq->save();
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Faq $faq)
    {
        $faq->delete();

        // return to_route('admin.faqs.index');
    }

    private function transformData($faqs)
    {
        $data = [];
        foreach ($faqs as $faq) {
            $data[] = [
                'id' => $faq->id,
                'type' => $faq->type,
                'question' => $faq->question,
                'answer' => str($faq->answer)->limit(50)
            ];
        }

        return $data;
    }
}
