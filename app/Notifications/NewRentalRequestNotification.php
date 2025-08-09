<?php

namespace App\Notifications;

use App\Models\RentalRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewRentalRequestNotification extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct(public RentalRequest $rentalRequest)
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
            ->subject('New Rental Request Received')
            ->greeting('Hello Admin,')
            ->line('A new rental request has been submitted.')
            ->line('Customer: ' . $this->rentalRequest->full_name)
            ->line('Pickup: ' . $this->rentalRequest->pick_up . ' at ' . $this->rentalRequest->pick_up_time->format('Y-m-d H:i'))
            ->line('Drop-off: ' . $this->rentalRequest->drop_off . ' at ' . $this->rentalRequest->drop_off_time->format('Y-m-d H:i'))
            ->action('View Request', url('/admin/rental-requests/' . $this->rentalRequest->id))
            ->line('Please review and respond as soon as possible.');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'title' => 'New Rental Request Received',
            'message' => 'A new rental request has been submitted by ' . $this->rentalRequest->full_name . '.',
            'url' => url('/admin/rental-requests/' . $this->rentalRequest->id),
        ];
    }
}
