<?php

namespace App\Notifications;

use App\Models\Rental;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class PaymentLinkNotification extends Notification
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
            ->subject('Complete Your Car Rental Payment')
            ->greeting('Hello ' . $notifiable->name . '!')
            ->line('Your car rental request has been approved!')
            ->line('Car: ' . $this->rental->car->name)
            ->line('Total Amount: $' . $this->rental->total_amount)
            ->action('Complete Payment', $this->rental->stripe_payment_link)
            ->line('Please complete your payment within 24 hours to secure your booking.');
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
            'message' => 'Your rental request has been approved. Please complete payment.',
            'payment_link' => $this->rental->stripe_payment_link,
        ];
    }
}
