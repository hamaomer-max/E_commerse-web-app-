import UserLayout from "@/layouts/user-layout";
import { CreditCardIcon, User } from "lucide-react";


export default function OrderShow() {
    const { order } = usePage().props as any;

    const GetStatusIcon = (status: string) => {
        switch (status) {
            case 'pending':
                return (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-6 h-6 text-yellow-500"
                    >
                        <path >M12 6v6l4 2</path>
                    </svg>
                )
                case 'completed':
                    return (
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-6 h-6 text-green-500"
                        >
                            <path d="M4.5 12.75l6 6 9-13.5" />
                            <path d="M12 6v6l4 2" />
                        </svg>
                    )
                    case 'cancelled':
                        return (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="w-6 h-6 text-red-500"
                            >
                                <path d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        )
            default:
                return (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-6 h-6 text-gray-500"
                    >
                        <path d="M12 6v6l4 2" />
                        <path d="M12 6v6l-4 2" />
                    </svg>
                )
        }
    }

    const getStatusBadgeClass = (status: string) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'completed':
                return 'bg-green-100 text-green-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    }

    const getPaymentStatusBadgeClass = (status: string) => {
        switch (status) {
            case 'paid':
                return 'bg-green-100 text-green-800';
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'failed':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    }

    return (
        <UserLayout>
            <div className="bg-white shadow rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                        <div>
                            <h1 className="text-2xl font-bold">Order #{order.order_number}</h1>
                            <p className="text-sm text-gray-600">Placed on {order.created_at}</p>
                        </div>
                        <div className= 'flex items-center space-x-2'>
                            <div className='flex items-center space-x-1'>
                                {GetStatusIcon(order.status)}
                                <span
                                className={`rounded-full px-2 py-1 text-xs font-semibold ${getStatusBadgeClass(order.status)}`}
                                >
                                 {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                </span>
                            </div>
                            <div className='flex items-center space-x-1'>
                                <CreditCardIcon className="w-4 h-4 text-gray-500" />
                                <span 
                                className={`rounded-full px-2 py-1 text-xs font-semibold ${getPaymentStatusBadgeClass(order.payment_status)}`}
                                >
                                {order.payment_status.charAt(0).toUpperCase() + order.payment_status.slice(1)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-lg bg-white shadow-sm p-6">
                    <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                        <User className="w-5 h-5 text-gray-500" />
                        Billing Address
                    </h3>
                <div className="space-y-2 text-sm">
                    <p className="font-medium">{order.billing_full_name}</p>
                    <p>{order.billing_email}</p>
                    {order.billing_phone && <p>{order.billing_phone}</p>}
                    <p>{order.billing_address}</p>
                    <p>{order.billing_city}, {order.billing_state} {order.billing_zip}</p>
                    <p>{order.billing_country}</p>
                </div>
                </div>

                <div className="rounded-lg bg-white shadow-sm p-6">
                    <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                        <User className="w-5 h-5 text-gray-500" />
                        Shipping Address
                    </h3>
                    <div className="space-y-2 text-sm">
                        {order.is_shipping_same_as_billing ? (
                            <span className="inline-block rounded bg-gray-100 px-2 py-1 text-xs text-gray-700">
                                Same as billing address
                            </span>
                        ) : (
                            <>
                             <p className="font-medium">{order.shipping_full_name}</p>
                             <p>{order.shipping_address}</p>
                             <p>
                                {order.shipping_city}, {order.shipping_state} {order.shipping_zip}
                             </p>
                             <p>{order.shipping_country}</p>
                            </>
                        )
                    }
                    </div>
                </div>

            </div>
        </UserLayout>
    )
}