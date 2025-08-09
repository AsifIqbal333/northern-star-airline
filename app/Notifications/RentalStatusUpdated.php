<?php

namespace App\Notifications;

use App\Enums\CarRentalStatus;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class RentalStatusUpdated extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct(public CarRentalStatus $status)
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
            ->subject('Your Car Rental Request Status Updated')
            ->greeting("Hello {$notifiable->name},")
            ->line("The status of your car rental request has been updated.")
            ->line("**New Status:** " . ucfirst($this->status->value))
            ->line($this->getStatusMessage())
            ->line('Thank you for using our service!');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'message' => "Your rental request status has been updated to: " . ucfirst($this->status->value),
            'status' => $this->status->value,
        ];
    }

    private function getStatusMessage(): string
    {
        return match ($this->status) {
            CarRentalStatus::PENDING => 'Your request is under review.',
            CarRentalStatus::ACCEPTED => 'Your request has been approved. We will contact you soon.',
            CarRentalStatus::REJECTED => 'Unfortunately, your request has been rejected.',
            CarRentalStatus::COMPLETED => 'Your rental period has been marked as completed. Thank you!',
            CarRentalStatus::CANCELLED => 'Your request has been cancelled as per your request or due to no response.',
        };
    }
}
