import EcomLayout from "./ecom-layout";
import { Link } from "@inertiajs/react";
import UserSidebar from "./user-sidebar";



interface UserLayoutProps {
    children: React.ReactNode;
    title?: string;
}

export default function UserLayout({ children, title = 'My Account - ShopMart'}: UserLayoutProps) {
    return (
        <EcomLayout>
            <div className="bg-gray-100 py-3">
                <div className="container mx-auto px-4">
                    <div className="flex items-center text-sm text-gray-600">
                        <Link href="/" className="hover:text-indigo-600">Home</Link>
                    <span className="mx-2">/</span>
                    <span className="text-gray-800">My Account</span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-6">
               <h1 className="mb-6 text-2xl font-bold">My Account</h1>

               <div className="flex flex-col lg:flex-row gap-8">
                    <div className="lg:w-1/4">
                        <UserSidebar />
                    </div>

                    <div className="lg:w-3/4">{children}</div>
               </div>
            </div>
        </EcomLayout>
    )
}