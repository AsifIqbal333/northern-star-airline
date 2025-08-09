import Heading from '@/components/heading';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem, OrderStatus, User } from '@/types';
import { Head, Link, router } from '@inertiajs/react';
import { Calendar as CalendarIcon, DollarSign, Download, Eye, Filter, Package, RefreshCw, Search, TrendingUp, Users } from 'lucide-react';
import React, { useState } from 'react';

// Types
interface OrderSummary {
    id: number;
    uuid: string;
    user_id: number;
    number: string;
    tracking_number: string;
    total_price: number;
    status: OrderStatus;
    payment_method: string;
    shipping_method: string;
    created_at: string;
    user: User;
    products_count: number;
}

interface PaginationLinks {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginatedOrders {
    data: OrderSummary[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    links: PaginationLinks[];
}

interface Filters {
    status?: string;
    search?: string;
    date_from?: string;
    date_to?: string;
}

interface OrdersIndexProps {
    orders: PaginatedOrders;
    filters: Filters;
    orderStatuses: Record<string, string>;
}

const OrdersIndex: React.FC<OrdersIndexProps> = ({ orders, filters, orderStatuses }) => {
    const [selectedOrders, setSelectedOrders] = useState<number[]>([]);
    const [bulkAction, setBulkAction] = useState<string>('');
    const [localFilters, setLocalFilters] = useState<Filters>(filters);
    const [openStartDate, setOpenStartDate] = React.useState(false);
    const [openEndDate, setOpenEndDate] = React.useState(false);

    const statusConfig = {
        pending: { color: 'bg-yellow-100 text-yellow-800', label: 'Pending' },
        processing: { color: 'bg-blue-100 text-blue-800', label: 'Processing' },
        dispatched: { color: 'bg-purple-100 text-purple-800', label: 'Dispatched' },
        shipped: { color: 'bg-indigo-100 text-indigo-800', label: 'Shipped' },
        delivered: { color: 'bg-green-100 text-green-800', label: 'Delivered' },
        cancelled: { color: 'bg-red-100 text-red-800', label: 'Cancelled' },
    };

    const handleFilterChange = (key: keyof Filters, value: string) => {
        const newFilters = { ...localFilters, [key]: value === 'none' ? '' : value };
        setLocalFilters(newFilters);

        // Update URL with filters
        router.get('/admin/orders', newFilters, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const handleBulkAction = () => {
        if (!bulkAction || selectedOrders.length === 0) return;

        router.patch(
            '/admin/orders/bulk-update-status',
            {
                order_ids: selectedOrders,
                status: bulkAction,
            },
            {
                onSuccess: () => {
                    setSelectedOrders([]);
                    setBulkAction('');
                },
            },
        );
    };

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedOrders(orders.data.map((order) => order.id));
        } else {
            setSelectedOrders([]);
        }
    };

    const handleSelectOrder = (orderId: number, checked: boolean) => {
        if (checked) {
            setSelectedOrders([...selectedOrders, orderId]);
        } else {
            setSelectedOrders(selectedOrders.filter((id) => id !== orderId));
        }
    };

    const exportOrders = (format: 'csv' | 'pdf') => {
        const params = new URLSearchParams(localFilters as Record<string, string>);
        window.open(`/admin/orders/export/${format}?${params.toString()}`);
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
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    // Calculate summary stats
    const totalRevenue = orders.data.reduce((sum, order) => (order.status !== 'cancelled' ? sum + Number(order.total_price) : sum), 0);

    const averageOrderValue = orders.data.length > 0 ? totalRevenue / orders.data.filter((o) => o.status !== 'cancelled').length : 0;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Orders',
            href: route('admin.orders.index'),
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Orders Management" />

            <div className="container mx-auto max-w-7xl px-4 py-8">
                {/* Header */}
                <div className="mb-8 flex items-center justify-between">
                    <Heading title="Orders Management" description="Manage and track all customer orders" className="mb-0" />
                    <div className="flex items-center gap-4">
                        <Button variant="theme" onClick={() => exportOrders('csv')} className="flex items-center gap-2">
                            <Download className="h-4 w-4" />
                            Export CSV
                        </Button>
                        <Button variant="outline-theme" onClick={() => router.reload()} className="flex items-center gap-2">
                            <RefreshCw className="h-4 w-4" />
                            Refresh
                        </Button>
                    </div>
                </div>

                {/* Summary Cards */}
                <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                            <Package className="text-muted-foreground h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{orders.total}</div>
                            <p className="text-muted-foreground text-xs">{orders.data.length} on this page</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                            <DollarSign className="text-muted-foreground h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{formatCurrency(totalRevenue)}</div>
                            <p className="text-muted-foreground text-xs">Excluding cancelled orders</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Average Order</CardTitle>
                            <TrendingUp className="text-muted-foreground h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{formatCurrency(averageOrderValue)}</div>
                            <p className="text-muted-foreground text-xs">Per completed order</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Customers</CardTitle>
                            <Users className="text-muted-foreground h-4 w-4" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{new Set(orders.data.map((o) => o.user_id)).size}</div>
                            <p className="text-muted-foreground text-xs">Unique customers</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Filters */}
                <Card className="mb-6">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Filter className="h-5 w-5" />
                            Filters
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                            <div className="relative">
                                <Search className="absolute top-3 left-3 h-4 w-4 text-gray-400" />
                                <Input
                                    placeholder="Search orders..."
                                    value={localFilters.search || ''}
                                    onChange={(e) => handleFilterChange('search', e.target.value)}
                                    className="pl-10"
                                />
                            </div>

                            <Select value={localFilters.status || ''} onValueChange={(value) => handleFilterChange('status', value)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="All Statuses" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="none">All Statuses</SelectItem>
                                    {Object.entries(orderStatuses).map(([key, label]) => (
                                        <SelectItem key={key} value={key} className="capitalize">
                                            {label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Popover open={openStartDate} onOpenChange={setOpenStartDate}>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" id="date" className="min-w-48 justify-between font-normal">
                                        {localFilters.date_from || 'Select date'}
                                        <CalendarIcon />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={localFilters.date_from ? new Date(localFilters.date_from) : undefined}
                                        captionLayout="dropdown"
                                        onSelect={(date) => {
                                            handleFilterChange('date_from', date ? date.toISOString().split('T')[0] : '');
                                            setOpenStartDate(false);
                                        }}
                                    />
                                </PopoverContent>
                            </Popover>

                            <Popover open={openEndDate} onOpenChange={setOpenEndDate}>
                                <PopoverTrigger asChild>
                                    <Button variant="outline" id="date" className="min-w-48 justify-between font-normal">
                                        {localFilters.date_to || 'Select date'}
                                        <CalendarIcon />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={localFilters.date_to ? new Date(localFilters.date_to) : undefined}
                                        captionLayout="dropdown"
                                        onSelect={(date) => {
                                            handleFilterChange('date_to', date ? date.toISOString().split('T')[0] : '');
                                            setOpenStartDate(false);
                                        }}
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </CardContent>
                </Card>

                {/* Bulk Actions */}
                {selectedOrders.length > 0 && (
                    <Card className="mb-6">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-medium">{selectedOrders.length} order(s) selected</span>
                                <Select value={bulkAction} onValueChange={setBulkAction}>
                                    <SelectTrigger className="w-48">
                                        <SelectValue placeholder="Bulk Action" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Object.entries(orderStatuses).map(([key, label]) => (
                                            <SelectItem key={key} value={key}>
                                                Mark as {label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                <Button onClick={handleBulkAction} disabled={!bulkAction}>
                                    Apply
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Orders Table */}
                <Card>
                    <CardHeader>
                        <CardTitle>Orders ({orders.total})</CardTitle>
                        <CardDescription>
                            Showing {orders.data.length} of {orders.total} orders
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-12">
                                        <Checkbox checked={selectedOrders.length === orders.data.length} onCheckedChange={handleSelectAll} />
                                    </TableHead>
                                    <TableHead>Order</TableHead>
                                    <TableHead>Customer</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Items</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {orders.data.map((order) => (
                                    <TableRow key={order.id}>
                                        <TableCell>
                                            <Checkbox
                                                checked={selectedOrders.includes(order.id)}
                                                onCheckedChange={(checked) => handleSelectOrder(order.id, checked as boolean)}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <div>
                                                <div className="font-medium">#{order.number}</div>
                                                <div className="text-sm text-gray-500">{order.tracking_number}</div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div>
                                                <div className="font-medium">{order.user.name}</div>
                                                <div className="text-sm text-gray-500">{order.user.email}</div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {/* @ts-expect-error error-handled */}
                                            <Badge className={statusConfig[order.status]?.color}>{statusConfig[order.status]?.label}</Badge>
                                        </TableCell>
                                        <TableCell>
                                            <span className="font-medium">{order.products_count}</span>
                                            <span className="ml-1 text-sm text-gray-500">items</span>
                                        </TableCell>
                                        <TableCell className="font-medium">{formatCurrency(order.total_price)}</TableCell>
                                        <TableCell className="text-sm text-gray-500">{formatDate(order.created_at)}</TableCell>
                                        <TableCell>
                                            <Link href={`/admin/orders/${order.id}`}>
                                                <Button variant="outline" size="sm">
                                                    <Eye className="mr-2 h-4 w-4" />
                                                    View
                                                </Button>
                                            </Link>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>

                        {/* Pagination */}
                        {orders.last_page > 1 && (
                            <div className="border-t p-6">
                                <div className="flex items-center justify-between">
                                    <div className="text-sm text-gray-500">
                                        Showing {(orders.current_page - 1) * orders.per_page + 1} to{' '}
                                        {Math.min(orders.current_page * orders.per_page, orders.total)} of {orders.total} results
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {orders.links.map((link, index) => (
                                            <Button
                                                key={index}
                                                variant={link.active ? 'default' : 'outline'}
                                                size="sm"
                                                disabled={!link.url}
                                                onClick={() => link.url && router.get(link.url)}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
};

export default OrdersIndex;
