<?php

namespace App\Notifications;

use App\Models\Rental;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class RentalReturnNotification extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct(public Rental $rental)
    {
        //
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail', 'database'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Car Return Processed')
            ->greeting('Hello ' . $notifiable->name . '!')
            ->line('Your car return has been processed successfully.')
            ->line('Car: ' . $this->rental->car->name)
            ->line('Return Date: ' . $this->rental->actual_return_date->format('M d, Y H:i'))
            ->lineIf($this->rental->delay_charges > 0, 'Delay Charges:' . $this->rental->delay_charges)
            ->lineIf($this->rental->damage_charges > 0, 'Damage  Charges:' . $this->rental->damage_charges)
            ->line('Final Amount:' . $this->rental->total_amount)
            ->line('Thank you for choosing our service!');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'rental_id' => $this->rental->id,
            'message' => 'Your car return has been processed.',
            'total_amount' => $this->rental->total_amount,
        ];
    }
}
