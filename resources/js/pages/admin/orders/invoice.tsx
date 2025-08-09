import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { usePromotion } from '@/hooks/use-promotion';
import AppLayout from '@/layouts/app-layout';
import { calculateDiscount, calculateShipping, formatCurrency, formatDate, formattedPromotionDiscount, getTranslatedText } from '@/lib/utils';
import { Order } from '@/types/order';
import { Head, router } from '@inertiajs/react';
import { ArrowLeft, Download, Mail, MapPin, Phone, Printer } from 'lucide-react';
import React, { useRef } from 'react';

interface InvoiceProps {
    order: Order;
    locale: 'en' | 'ti';
}

const Invoice: React.FC<InvoiceProps> = ({ order, locale }) => {
    const { coupon } = usePromotion(order);
    const invoiceRef = useRef<HTMLDivElement>(null);

    const handlePrint = () => {
        const printContent = invoiceRef.current;
        if (!printContent) return;

        const printWindow = window.open('', '_blank');
        if (!printWindow) return;

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Invoice #${order.number}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 0; padding: 20px; color: #333; }
                    .invoice-header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #e5e7eb; padding-bottom: 20px; }
                    .invoice-title { font-size: 32px; font-weight: bold; color: #1f2937; margin-bottom: 10px; }
                    .invoice-subtitle { color: #6b7280; font-size: 16px; }
                    .invoice-details { display: flex; justify-content: space-between; margin-bottom: 30px; }
                    .invoice-section { flex: 1; margin-right: 20px; }
                    .invoice-section:last-child { margin-right: 0; }
                    .section-title { font-weight: bold; font-size: 14px; color: #374151; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px; }
                    .section-content { font-size: 14px; line-height: 1.6; }
                    .items-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    .items-table th, .items-table td { padding: 12px; text-align: left; border-bottom: 1px solid #e5e7eb; }
                    .items-table th { background-color: #f9fafb; font-weight: 600; }
                    .items-table .text-right { text-align: right; }
                    .invoice-total { text-align: right; margin-top: 20px; padding-top: 20px; border-top: 2px solid #e5e7eb; }
                    .total-row { display: flex; justify-content: flex-end; margin-bottom: 8px; }
                    .total-label { margin-right: 40px; font-weight: 600; }
                    .total-amount { font-weight: bold; min-width: 100px; }
                    .grand-total { font-size: 18px; font-weight: bold; color: #059669; }
                    .status-badge { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 500; text-transform: uppercase; }
                    .status-pending { background-color: #fef3c7; color: #92400e; }
                    .status-processing { background-color: #dbeafe; color: #1e40af; }
                    .status-dispatched { background-color: #e9d5ff; color: #7c3aed; }
                    .status-shipped { background-color: #c7d2fe; color: #4338ca; }
                    .status-delivered { background-color: #d1fae5; color: #065f46; }
                    .status-cancelled { background-color: #fee2e2; color: #dc2626; }
                    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; color: #6b7280; font-size: 12px; }
                    @media print {
                        body { margin: 0; }
                        .no-print { display: none !important; }
                    }
                </style>
            </head>
            <body>
                ${printContent.innerHTML}
            </body>
            </html>
        `);

        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        printWindow.close();
    };

    const handleDownload = () => {
        handlePrint(); // For now, uses print dialog. In production, you might want to generate a PDF
    };

    const calculateSubtotal = (): number => {
        return order.products.reduce((sum, item) => {
            return sum + Number(item.price) * item.quantity;
        }, 0);
    };

    const calculateTax = (): number => {
        // Assuming 10% tax rate - adjust as needed
        return calculateSubtotal() * 0.1;
    };

    const subtotal = calculateSubtotal();
    const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

    return (
        <AppLayout>
            <Head title={`Invoice #${order.number}`} />

            <div className="container mx-auto max-w-4xl px-4 py-6">
                {/* Action Buttons */}
                <div className="no-print mb-6 flex items-center justify-between">
                    <Button variant="outline" onClick={() => router.get(route('admin.orders.show', order.id))} className="flex items-center gap-2">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Order
                    </Button>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={handlePrint} className="flex items-center gap-2">
                            <Printer className="h-4 w-4" />
                            Print
                        </Button>
                        <Button onClick={handleDownload} className="flex items-center gap-2">
                            <Download className="h-4 w-4" />
                            Download PDF
                        </Button>
                    </div>
                </div>

                {/* Invoice Content */}
                <Card className="shadow-lg">
                    <CardContent className="p-8" ref={invoiceRef}>
                        {/* Invoice Header */}
                        <div className="mb-8 text-center">
                            <h1 className="mb-2 text-4xl font-bold text-gray-900">INVOICE</h1>
                            <p className="text-lg text-gray-600">{appName}</p>
                            <p className="text-sm text-gray-500">
                                123 Business Street, Suite 100
                                <br />
                                City, State 12345
                                <br />
                                Phone: (555) 123-4567 | Email: info@company.com
                            </p>
                        </div>

                        <Separator className="mb-8" />

                        {/* Invoice Details */}
                        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                            {/* Invoice Info */}
                            <div>
                                <h3 className="mb-3 text-sm font-semibold tracking-wide text-gray-700 uppercase">Invoice Details</h3>
                                <div className="space-y-2 text-sm">
                                    <p>
                                        <span className="font-medium">Invoice #:</span> {order.number}
                                    </p>
                                    <p>
                                        <span className="font-medium">Date:</span> {formatDate(order.created_at)}
                                    </p>
                                    <p>
                                        <span className="font-medium">Due Date:</span> {formatDate(order.created_at)}
                                    </p>
                                    <p>
                                        <span className="font-medium">Status:</span>{' '}
                                        <Badge
                                            className={` ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : ''} ${order.status === 'processing' ? 'bg-blue-100 text-blue-800' : ''} ${order.status === 'dispatched' ? 'bg-purple-100 text-purple-800' : ''} ${order.status === 'shipped' ? 'bg-indigo-100 text-indigo-800' : ''} ${order.status === 'delivered' ? 'bg-green-100 text-green-800' : ''} ${order.status === 'cancelled' ? 'bg-red-100 text-red-800' : ''} `}
                                        >
                                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                        </Badge>
                                    </p>
                                </div>
                            </div>

                            {/* Bill To */}
                            <div>
                                <h3 className="mb-3 text-sm font-semibold tracking-wide text-gray-700 uppercase">Bill To</h3>
                                <div className="space-y-1 text-sm">
                                    <p className="font-medium">{order.user.name}</p>
                                    <div className="flex items-center gap-2">
                                        <Mail className="h-3 w-3 text-gray-400" />
                                        <span>{order.user.email}</span>
                                    </div>
                                    {order.user.phone && (
                                        <div className="flex items-center gap-2">
                                            <Phone className="h-3 w-3 text-gray-400" />
                                            <span>{order.user.phone}</span>
                                        </div>
                                    )}
                                    {order.billing && (
                                        <div className="mt-2">
                                            <div className="flex items-start gap-2">
                                                <MapPin className="mt-0.5 h-3 w-3 text-gray-400" />
                                                <div>
                                                    <p>{order.billing.address}</p>
                                                    <p>
                                                        {order.billing.city}, {order.billing.state} {order.billing.zip_code}
                                                    </p>
                                                    <p>{order.billing.country}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Ship To */}
                            <div>
                                <h3 className="mb-3 text-sm font-semibold tracking-wide text-gray-700 uppercase">Ship To</h3>
                                <div className="space-y-1 text-sm">
                                    <p className="font-medium">{order.user.name}</p>
                                    <div className="flex items-start gap-2">
                                        <MapPin className="mt-0.5 h-3 w-3 text-gray-400" />
                                        <div>
                                            <p>{order.shipping.address}</p>
                                            <p>
                                                {order.shipping.city}, {order.shipping.state} {order.shipping.zip_code}
                                            </p>
                                            <p>{order.shipping.country}</p>
                                        </div>
                                    </div>
                                    <p className="mt-2">
                                        <span className="font-medium">Tracking #:</span> {order.tracking_number}
                                    </p>
                                    <p>
                                        <span className="font-medium">Shipping Method:</span>{' '}
                                        {order.shipping_method.charAt(0).toUpperCase() + order.shipping_method.slice(1)}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Items Table */}
                        <div className="mb-8">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-gray-200 bg-gray-50">
                                        <th className="px-4 py-3 text-left text-xs font-medium tracking-wide text-gray-500 uppercase">Description</th>
                                        <th className="px-4 py-3 text-center text-xs font-medium tracking-wide text-gray-500 uppercase">Qty</th>
                                        <th className="px-4 py-3 text-right text-xs font-medium tracking-wide text-gray-500 uppercase">Unit Price</th>
                                        <th className="px-4 py-3 text-right text-xs font-medium tracking-wide text-gray-500 uppercase">Total</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {order.products.map((item) => (
                                        <tr key={item.id}>
                                            <td className="px-4 py-4">
                                                <div>
                                                    <p className="font-medium text-gray-900">{getTranslatedText(item.product.name, locale)}</p>
                                                    <p className="text-sm text-gray-500">{getTranslatedText(item.product.excerpt, locale)}</p>
                                                    <div className="mt-1 flex gap-4 text-xs text-gray-500">
                                                        <span>Color: {getTranslatedText(item.color.name, locale)}</span>
                                                        <span>SKU: {item.color.sku}</span>
                                                        {item.product.measurement && <span>Size: {item.product.measurement}</span>}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-4 text-center text-sm text-gray-900">{item.quantity}</td>
                                            <td className="px-4 py-4 text-right text-sm text-gray-900">{formatCurrency(Number(item.price))}</td>
                                            <td className="px-4 py-4 text-right text-sm font-medium text-gray-900">
                                                {formatCurrency(Number(item.price) * item.quantity)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Totals */}
                        <div className="flex justify-end">
                            <div className="w-64 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span>Subtotal:</span>
                                    <span>{formatCurrency(subtotal)}</span>
                                </div>
                                {/* <div className="flex justify-between text-sm">
                                    <span>Tax (10%):</span>
                                    <span>{formatCurrency(calculateTax())}</span>
                                </div> */}
                                {/* <div className="flex justify-between text-sm">
                                    <span>Shipping:</span>
                                    <span>{formatCurrency(calculateShipping())}</span>
                                </div> */}
                                <div className="flex justify-between text-sm">
                                    <span>Shipping:</span>
                                    <span>{formatCurrency(calculateShipping(order.shipping_method))}</span>
                                </div>
                                {coupon && (
                                    <div className="flex justify-between text-sm">
                                        <span>Coupon {formattedPromotionDiscount(coupon)}:</span>
                                        <span>-{formatCurrency(calculateDiscount(coupon, subtotal))}</span>
                                    </div>
                                )}
                                <Separator />
                                <div className="flex justify-between text-lg font-bold">
                                    <span>Total:</span>
                                    <span className="text-green-600">{formatCurrency(order.total_price)}</span>
                                </div>
                            </div>
                        </div>

                        {/* Payment Information */}
                        <div className="mt-8 rounded-lg bg-gray-50 p-4">
                            <h3 className="mb-2 text-sm font-semibold text-gray-700">Payment Information</h3>
                            <div className="text-sm text-gray-600">
                                <p>
                                    <span className="font-medium">Payment Method:</span> {order.payment_method.replace('-', ' ').toUpperCase()}
                                </p>
                                {order.payment_identifier && (
                                    <p>
                                        <span className="font-medium">Transaction ID:</span>{' '}
                                        <span className="font-mono">{order.payment_identifier}</span>
                                    </p>
                                )}
                                <p>
                                    <span className="font-medium">Payment Date:</span> {formatDate(order.created_at)}
                                </p>
                                <p className="mt-2 font-medium text-green-600">✓ Payment Received</p>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="mt-8 border-t pt-6 text-center text-xs text-gray-500">
                            <p>Thank you for your business!</p>
                            <p className="mt-2">
                                If you have any questions about this invoice, please contact us at{' '}
                                <span className="font-medium">support@company.com</span> or <span className="font-medium">(555) 123-4567</span>
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
};

export default Invoice;
