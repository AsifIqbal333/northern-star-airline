import Heading from '@/components/heading';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, OrderStatus, Translation, User as UserType } from '@/types';
import { Color } from '@/types/database';
import { Head, router } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowLeft,
    Calendar,
    CheckCircle,
    Clock,
    CreditCard,
    DollarSign,
    Eye,
    Mail,
    Package,
    Phone,
    ShoppingBag,
    Star,
    Truck,
    UserCheck,
    XCircle,
} from 'lucide-react';
import React from 'react';

// Types

interface Product {
    id: number;
    slug: string;
    name: Translation;
    excerpt: Translation;
    description: Translation;
    measurement?: string;
    active: boolean;
}

interface OrderProduct {
    id: number;
    order_id: number;
    product_id: number;
    color_id: number;
    quantity: number;
    product: Product;
    color: Color;
}

interface OrderShipping {
    id: number;
    order_id: number;
    address: string;
    city: string;
    state: string;
    zip_code: string;
    country: string;
}

interface OrderBilling {
    id: number;
    order_id: number;
    address: string;
    city: string;
    state: string;
    zip_code: string;
    country: string;
}

interface Order {
    id: number;
    uuid: string;
    user_id: number;
    number: string;
    tracking_number: string;
    total_price: number;
    status: OrderStatus;
    payment_method: string;
    payment_identifier?: string;
    shipping_method: string;
    created_at: string;
    updated_at: string;
    products: OrderProduct[];
    shipping: OrderShipping;
    billing?: OrderBilling;
}

interface CustomerStats {
    total_orders: number;
    total_spent: number;
    average_order_value: number;
    orders_by_status: {
        pending: number;
        processing: number;
        dispatched: number;
        shipped: number;
        delivered: number;
        cancelled: number;
    };
}

interface CustomerDetailsProps {
    customer: UserType;
    orders: Order[];
    stats: CustomerStats;
    locale: 'en' | 'ti';
}

const CustomerDetails: React.FC<CustomerDetailsProps> = ({ customer, orders, stats, locale }) => {
    const statusConfig = {
        pending: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: Clock, label: 'Pending' },
        processing: { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: AlertCircle, label: 'Processing' },
        dispatched: { color: 'bg-purple-100 text-purple-800 border-purple-200', icon: Package, label: 'Dispatched' },
        shipped: { color: 'bg-indigo-100 text-indigo-800 border-indigo-200', icon: Truck, label: 'Shipped' },
        delivered: { color: 'bg-green-100 text-green-800 border-green-200', icon: CheckCircle, label: 'Delivered' },
        cancelled: { color: 'bg-red-100 text-red-800 border-red-200', icon: XCircle, label: 'Cancelled' },
    };

    const getTranslatedText = (translations: Translation): string => {
        return translations[locale];
    };

    const formatCurrency = (amount: number): string => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(amount);
    };

    const formatDate = (dateString: string): string => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const formatDateTime = (dateString: string): string => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getCustomerJoinDate = (): string => {
        const joinDate = new Date(customer.created_at);
        const now = new Date();
        const diffTime = Math.abs(now.getTime() - joinDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays < 30) {
            return `${diffDays} days ago`;
        } else if (diffDays < 365) {
            const months = Math.floor(diffDays / 30);
            return `${months} month${months > 1 ? 's' : ''} ago`;
        } else {
            const years = Math.floor(diffDays / 365);
            return `${years} year${years > 1 ? 's' : ''} ago`;
        }
    };

    const getCustomerStatus = (): { status: string; color: string } => {
        const recentOrders = orders.filter((order) => {
            const orderDate = new Date(order.created_at);
            const thirtyDaysAgo = new Date();
            thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
            return orderDate >= thirtyDaysAgo;
        });

        if (recentOrders.length > 0) {
            return { status: 'Active', color: 'bg-green-100 text-green-800 border-green-200' };
        } else if (orders.length > 0) {
            return { status: 'Inactive', color: 'bg-gray-100 text-gray-800 border-gray-200' };
        } else {
            return { status: 'New', color: 'bg-blue-100 text-blue-800 border-blue-200' };
        }
    };

    const customerStatus = getCustomerStatus();

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Customers',
            href: route('admin.users.index'),
        },
        {
            title: customer.name,
            href: route('admin.customers.show', customer.id),
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Customer - ${customer.name}`} />

            <div className="container mx-auto max-w-7xl px-4 py-8">
                {/* Header */}
                <div className="mb-8 grid gap-4">
                    <div className="flex flex-wrap items-center justify-end gap-4">
                        <Button variant="outline" size="sm" onClick={() => router.get(route('admin.users.index'))}>
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Customers
                        </Button>
                        {/* <Button variant="outline" size="sm">
                            <Edit3 className="mr-2 h-4 w-4" />
                            Edit Customer
                        </Button> */}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <Heading
                                title={customer.name}
                                description={`Customer since ${formatDate(customer.created_at)} • ${getCustomerJoinDate()}`}
                                className="mb-0"
                            />
                        </div>
                        <Badge className={`${customerStatus.color} px-3 py-1`}>
                            <UserCheck className="mr-1 h-3 w-3" />
                            {customerStatus.status}
                        </Badge>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
                    {/* Customer Profile Sidebar */}
                    <div className="space-y-6 lg:col-span-1">
                        {/* Customer Info Card */}
                        <Card>
                            <CardContent className="p-6">
                                <div className="text-center">
                                    <Avatar className="mx-auto mb-4 h-20 w-20">
                                        <AvatarImage src={customer.avatar} />
                                        <AvatarFallback className="text-lg">
                                            {customer.name
                                                .split(' ')
                                                .map((n) => n[0])
                                                .join('')
                                                .toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                    <h3 className="text-xl font-semibold">{customer.name}</h3>
                                    <p className="text-sm text-gray-600">Customer ID: #{customer.id}</p>
                                </div>

                                <Separator className="my-4" />

                                <div className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <Mail className="h-4 w-4 text-gray-500" />
                                        <span className="text-sm">{customer.email}</span>
                                    </div>
                                    {customer.phone && (
                                        <div className="flex items-center gap-2">
                                            <Phone className="h-4 w-4 text-gray-500" />
                                            <span className="text-sm">{customer.phone}</span>
                                        </div>
                                    )}
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4 text-gray-500" />
                                        <span className="text-sm">Joined {formatDate(customer.created_at)}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Quick Stats */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Quick Stats</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <ShoppingBag className="h-4 w-4 text-blue-500" />
                                        <span className="text-sm">Total Orders</span>
                                    </div>
                                    <span className="font-semibold">{stats.total_orders}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <DollarSign className="h-4 w-4 text-green-500" />
                                        <span className="text-sm">Total Spent</span>
                                    </div>
                                    <span className="font-semibold">{formatCurrency(stats.total_spent)}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Star className="h-4 w-4 text-yellow-500" />
                                        <span className="text-sm">Avg Order Value</span>
                                    </div>
                                    <span className="font-semibold">{formatCurrency(stats.average_order_value)}</span>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Order Status Breakdown */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Order Status</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {Object.entries(stats.orders_by_status).map(([status, count]) => {
                                    if (count === 0) return null;
                                    const StatusIcon = statusConfig[status as keyof typeof statusConfig]?.icon || Clock;
                                    return (
                                        <div key={status} className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <StatusIcon className="h-4 w-4 text-gray-500" />
                                                <span className="text-sm capitalize">{status}</span>
                                            </div>
                                            <Badge variant="outline" className="text-xs">
                                                {count}
                                            </Badge>
                                        </div>
                                    );
                                })}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        <Tabs defaultValue="orders" className="w-full">
                            <TabsList className="flex w-full flex-wrap">
                                <TabsTrigger value="orders">Order History</TabsTrigger>
                                <TabsTrigger value="addresses">Addresses</TabsTrigger>
                                <TabsTrigger value="activity">Activity</TabsTrigger>
                            </TabsList>

                            {/* Orders Tab */}
                            <TabsContent value="orders" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Order History</CardTitle>
                                        <CardDescription>
                                            {orders.length} order{orders.length !== 1 ? 's' : ''} • Total value: {formatCurrency(stats.total_spent)}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        {orders.length === 0 ? (
                                            <div className="py-8 text-center">
                                                <ShoppingBag className="mx-auto mb-4 h-12 w-12 text-gray-400" />
                                                <p className="text-gray-500">No orders found for this customer.</p>
                                            </div>
                                        ) : (
                                            <div className="space-y-4">
                                                {orders.map((order) => (
                                                    <div key={order.id} className="rounded-lg border p-4 transition-colors hover:bg-gray-50">
                                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                                            <div className="order-2 flex items-center gap-4 md:order-1">
                                                                <div>
                                                                    <div className="flex items-center gap-2">
                                                                        <h4 className="font-semibold">Order #{order.number}</h4>
                                                                        <Badge className={`${statusConfig[order.status]?.color} text-xs`}>
                                                                            {statusConfig[order.status]?.label}
                                                                        </Badge>
                                                                    </div>
                                                                    <p className="text-sm text-gray-600">
                                                                        {formatDateTime(order.created_at)} • {order.products.length} item
                                                                        {order.products.length !== 1 ? 's' : ''}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                            <div className="order-1 flex w-full items-center justify-between gap-4 md:order-2 md:w-auto md:justify-normal">
                                                                <div className="text-right">
                                                                    <p className="font-semibold">{formatCurrency(order.total_price)}</p>
                                                                    <p className="text-sm text-gray-600 capitalize">
                                                                        {order.payment_method.replace('-', ' ')}
                                                                    </p>
                                                                </div>
                                                                <Button
                                                                    variant="outline"
                                                                    size="sm"
                                                                    onClick={() => router.get(`/admin/orders/${order.id}`)}
                                                                >
                                                                    <Eye className="mr-2 h-4 w-4" />
                                                                    View
                                                                </Button>
                                                            </div>
                                                        </div>

                                                        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                                                            <div>
                                                                <p className="mb-1 text-sm font-medium text-gray-700">Products</p>
                                                                <div className="space-y-1">
                                                                    {order.products.slice(0, 2).map((item) => (
                                                                        <p key={item.id} className="text-sm text-gray-600">
                                                                            {item.quantity}x {getTranslatedText(item.product.name)}
                                                                        </p>
                                                                    ))}
                                                                    {order.products.length > 2 && (
                                                                        <p className="text-sm text-gray-500">
                                                                            +{order.products.length - 2} more items
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <div>
                                                                <p className="mb-1 text-sm font-medium text-gray-700">Shipping Address</p>
                                                                <p className="text-sm text-gray-600">
                                                                    {order.shipping.city}, {order.shipping.state}
                                                                    <br />
                                                                    {order.shipping.country}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Addresses Tab */}
                            <TabsContent value="addresses" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Customer Addresses</CardTitle>
                                        <CardDescription>Addresses used in previous orders</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                            {/* Shipping Addresses */}
                                            <div>
                                                <h4 className="mb-4 flex items-center gap-2 font-semibold">
                                                    <Truck className="h-4 w-4" />
                                                    Shipping Addresses
                                                </h4>
                                                <div className="space-y-4">
                                                    {[
                                                        ...new Map(
                                                            orders.map((order) => [
                                                                `${order.shipping.address}-${order.shipping.city}-${order.shipping.state}-${order.shipping.zip_code}`,
                                                                order.shipping,
                                                            ]),
                                                        ).values(),
                                                    ].map((address, index) => (
                                                        <div key={index} className="rounded-lg border p-4">
                                                            <div className="space-y-1 text-sm">
                                                                <p className="font-medium">{customer.name}</p>
                                                                <p>{address.address}</p>
                                                                <p>
                                                                    {address.city}, {address.state} {address.zip_code}
                                                                </p>
                                                                <p>{address.country}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Billing Addresses */}
                                            <div>
                                                <h4 className="mb-4 flex items-center gap-2 font-semibold">
                                                    <CreditCard className="h-4 w-4" />
                                                    Billing Addresses
                                                </h4>
                                                <div className="space-y-4">
                                                    {[
                                                        ...new Map(
                                                            orders
                                                                .filter((order) => order.billing)
                                                                .map((order) => [
                                                                    `${order.billing!.address}-${order.billing!.city}-${order.billing!.state}-${order.billing!.zip_code}`,
                                                                    order.billing!,
                                                                ]),
                                                        ).values(),
                                                    ].map((address, index) => (
                                                        <div key={index} className="rounded-lg border p-4">
                                                            <div className="space-y-1 text-sm">
                                                                <p className="font-medium">{customer.name}</p>
                                                                <p>{address.address}</p>
                                                                <p>
                                                                    {address.city}, {address.state} {address.zip_code}
                                                                </p>
                                                                <p>{address.country}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                    {orders.filter((order) => order.billing).length === 0 && (
                                                        <p className="text-sm text-gray-500">No billing addresses found</p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>

                            {/* Activity Tab */}
                            <TabsContent value="activity" className="space-y-6">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Recent Activity</CardTitle>
                                        <CardDescription>Customer activity timeline</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="space-y-4">
                                            {orders.slice(0, 10).map((order) => (
                                                <div key={order.id} className="flex items-center gap-4">
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                                                        <ShoppingBag className="h-4 w-4 text-blue-600" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="text-sm font-medium">Placed order #{order.number}</p>
                                                        <p className="text-xs text-gray-600">
                                                            {formatDateTime(order.created_at)} • {formatCurrency(order.total_price)}
                                                        </p>
                                                    </div>
                                                    <Badge className={`${statusConfig[order.status]?.color} text-xs`}>
                                                        {statusConfig[order.status]?.label}
                                                    </Badge>
                                                </div>
                                            ))}

                                            <div className="flex items-center gap-4">
                                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                                                    <UserCheck className="h-4 w-4 text-green-600" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium">Customer account created</p>
                                                    <p className="text-xs text-gray-600">{formatDateTime(customer.created_at)}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
};

export default CustomerDetails;
