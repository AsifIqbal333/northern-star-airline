import { OrderStatus } from '@/types';
import { CheckCheck, Clock, Loader, PackageCheck, Send, Truck, XCircle } from 'lucide-react';

export default function OrderStatusIcon({ status }: { status: OrderStatus }) {
    switch (status) {
        case 'pending':
            return (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-100">
                    <Clock className="h-4 w-4 text-yellow-600" />
                </div>
            );
        case 'processing':
            return (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                    <Loader className="h-4 w-4 text-blue-600" />
                </div>
            );
        case 'dispatched':
            return (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100">
                    <Send className="h-4 w-4 text-indigo-600" />
                </div>
            );
        case 'shipped':
            return (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100">
                    <Truck className="h-4 w-4 text-purple-600" />
                </div>
            );
        case 'delivered':
            return (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100">
                    <PackageCheck className="h-4 w-4 text-purple-600" />
                </div>
            );
        case 'completed':
            return (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                    <CheckCheck className="h-4 w-4 text-green-600" />
                </div>
            );
        case 'cancelled':
            return (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
                    <XCircle className="h-4 w-4 text-red-600" />
                </div>
            );
        default:
            return (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-100">
                    <Clock className="h-4 w-4 text-yellow-600" />
                </div>
            );
    }
}
