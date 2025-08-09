<?php

namespace App\Console\Commands;

use App\Models\Rental;
use App\Notifications\RentalReminderNotification;
use Carbon\Carbon;
use Illuminate\Console\Command;

class SendRentalReminders extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'rentals:send-reminders';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Send rental reminders to customers';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $tomorrow = Carbon::tomorrow();

        // Send pick-up reminders (24 hours before)
        $upcomingRentals = Rental::where('status', 'active')
            ->where('payment_status', 'paid')
            ->whereDate('start_date', $tomorrow)
            ->with(['customer', 'car'])
            ->get();

        foreach ($upcomingRentals as $rental) {
            $rental->customer->notify(new RentalReminderNotification($rental, 'pickup'));
        }

        // Send return reminders (24 hours before)
        $returningRentals = Rental::where('status', 'active')
            ->whereDate('end_date', $tomorrow)
            ->with(['customer', 'car'])
            ->get();

        foreach ($returningRentals as $rental) {
            $rental->customer->notify(new RentalReminderNotification($rental, 'return'));
        }

        $this->info('Rental reminders sent successfully!');
    }
}
