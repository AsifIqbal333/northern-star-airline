<?php

namespace App\Notifications;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OrderPlacedNotification extends Notification implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct(public Order $order)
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
            ->subject('New Order Placed')
            ->line("Order #{$this->order->number} has been placed.")
            ->line("User ID: {$this->order->user_id}")
            ->line("Total Price: \${$this->order->total_price}")
            ->action('View Order', route('admin.orders.show', $this->order->id));
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'message' => "Order #{$this->order->number} has been placed.",
            'order_id' => $this->order->id,
            'order_number' => $this->order->number,
            'user_id' => $this->order->user_id,
            'total_price' => $this->order->total_price,
        ];
    }
}
