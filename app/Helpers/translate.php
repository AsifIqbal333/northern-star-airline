<?php

use App\Models\Faq;

if (!function_exists('faqs')) {
    function faqs()
    {
        $faqs = [];
        $faqsBytype = Faq::get()->groupBy('type');

        foreach ($faqsBytype as $type => $items) {
            $item['type'] = $type;
            $item['faqs'] = [];

            foreach ($items as $faq) {
                $faqItem = [];
                $faqItem['id'] = $faq->id;
                $faqItem['question'] = $faq->question;
                $faqItem['answer'] = $faq->answer;

                $item['faqs'][] = $faqItem;
            }

            $faqs[] = $item;
        }

        return $faqs;
    }
}
