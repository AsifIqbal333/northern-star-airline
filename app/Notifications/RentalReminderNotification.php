<?php

namespace App\Notifications;

use App\Models\Rental;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class RentalReminderNotification extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct(public Rental $rental, public string $type)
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
        $car = $this->rental->car;
        $start = $this->rental->start_date->format('F j, Y g:i A');
        $end = $this->rental->end_date->format('F j, Y g:i A');

        if ($this->type === 'pickup') {
            return (new MailMessage)
                ->subject('Upcoming Car Rental Pickup Reminder')
                ->greeting('Hello ' . $notifiable->name . ',')
                ->line('This is a reminder that your car rental is scheduled to start within 24 hours.')
                ->line('**Pickup Location:** ' . $this->rental->pick_up)
                ->line('**Car:** ' . $car->name)
                ->line('**Start Time:** ' . $start)
                ->action('View Rental Details', url('/user/rentals/' . $this->rental->uuid))
                ->line('Please make sure to arrive at the pickup location on time.');
        }

        if ($this->type === 'return') {
            return (new MailMessage)
                ->subject('Upcoming Car Return Reminder')
                ->greeting('Hello ' . $notifiable->name . ',')
                ->line('This is a reminder that your car rental is due to end within 24 hours.')
                ->line('**Drop-off Location:** ' . $this->rental->drop_off)
                ->line('**Car:** ' . $car->name)
                ->line('**Return Time:** ' . $end)
                ->action('View Rental Details', url('/user/rentals/' . $this->rental->uuid))
                ->line('Please ensure the car is returned on time to avoid late fees.');
        }

        return (new MailMessage)
            ->line('Reminder notification type is not recognized.');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        $car = $this->rental->car;
        $start = $this->rental->start_date->format('F j, Y g:i A');
        $end = $this->rental->end_date->format('F j, Y g:i A');

        if ($this->type === 'pickup') {
            return [
                'title' => 'Upcoming Pickup Reminder',
                'message' => "Your rental for the {$car->name} is scheduled to start on {$start} at {$this->rental->pick_up}.",
                'rental_id' => $this->rental->id,
                'uuid' => $this->rental->uuid,
                'type' => 'pickup',
                'car_name' => $car->name,
                'pickup_location' => $this->rental->pick_up,
                'start_date' => $this->rental->start_date,
            ];
        }

        if ($this->type === 'return') {
            return [
                'title' => 'Upcoming Return Reminder',
                'message' => "Your rental for the {$car->name} is due to be returned on {$end} at {$this->rental->drop_off}.",
                'rental_id' => $this->rental->id,
                'uuid' => $this->rental->uuid,
                'type' => 'return',
                'car_name' => $car->name,
                'dropoff_location' => $this->rental->drop_off,
                'end_date' => $this->rental->end_date,
            ];
        }

        return [
            'title' => 'Rental Reminder',
            'message' => 'A rental reminder was triggered, but the type was not recognized.',
            'rental_id' => $this->rental->id,
            'uuid' => $this->rental->uuid,
            'type' => 'unknown',
        ];
    }
}
