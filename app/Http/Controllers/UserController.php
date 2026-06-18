<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {


    $user = Auth::user();

    $recentOrders = Order::where('user_id', $user->id)->
    with(['orderItems.product'])
    ->orderBy('created_at', 'desc')
    ->limit(5)
    ->get()
    ->map(function ($order) {
        return [
            'id' => $order->id,
            'order_number' => $order->order_number,
            'status' => $order->status,
            'payment_status' => $order->payment_status,
            'total_price' => $order->total_price,
            'created_at' => $order->created_at->format('M d, Y'),
            'items_count' => $order->orderItems->count(),
        ];
    });

    $orderStats = [
        'total_orders' => Order::where('user_id', $user->id)->count(),
        'completed_orders' => Order::where('user_id', $user->id)->where('status', 'completed')->count(),
        'pending_orders' => Order::where('user_id', $user->id)->where('status', 'pending')->count(),
    ];

    $wishlistCount = Cart::where('user_id', $user->id)->where('saved_for_later', true)->count();


    $userAdress = [
        'name' => $user->name,
        'email' => $user->email,
        'phone' => $user->phone,
        'address' => $user->address,
    ];

    return Inertia::render('Ecommerce/Users/Dashboard', [
        'user' => [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'phone' => $user->phone,
            'address' => $user->address,
            'avatar' => $user->avatar,
        ],
        'dashboardData' => [
            'recentOrders' => $recentOrders,
            'orderStats' => $orderStats,
            'wishlistCount' => $wishlistCount,
            'userAdress' => $userAdress,
        ],
    ]);
}

    public function orders()
    {
        $user = Auth::user();

        $orders = Order::where('user_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(function ($order) {
                return [
                    'id' => $order->id,
                    'order_number' => $order->order_number,
                    'status' => $order->status,
                    'payment_status' => $order->payment_status,
                    'total_price' => $order->total_price,
                    'created_at' => $order->created_at->format('M d, Y'),
                    'items_count' => $order->orderItems->count(),
                ];
            });

        return Inertia::render('Ecommerce/Users/Orders/Index', [
            'orders' => $orders,
        ]);
    }

    public function showOrder($id){
        $user = Auth::user();

        $order = Order::where('user_id', $user->id)
            ->with(['orderItems.product'])
            ->firstOrFail($id);

        return Inertia::render('Ecommerce/Users/Orders/Show', [
            'order' => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'status' => $order->status,
                'payment_status' => $order->payment_status,
                'total_price' => $order->total_price,
                'subtotal' => $order->subtotal,
                'tax_amount' => $order->tax_amount,
                'shipping_amount' => $order->shipping_amount,
                'discount_amount' => $order->discount_amount,
                'created_at' => $order->created_at->format('M d, Y'),
                'estimated_delivery' => $order->estimated_delivery ? $order->estimated_delivery->format('M d, Y') : null,
                'shipped_at' => $order->shipped_at ? $order->shipped_at->format('M d, Y') : null,
                'delivared_at' => $order->delivered_at ? $order->delivered_at->format('M d, Y') : null,
                'traking_number' => $order->tracking_number,
                'shiping_method' => $order->shipping_method,
                'customer_note' => $order->customer_note,

                // Biling Information
                'billing_first_name' => $order->billing_first_name,
                'billing_last_name' => $order->billing_last_name,
                'billing_email' => $order->billing_email,
                'billing_phone' => $order->billing_phone,
                'billing_address' => $order->billing_address,
                'billing_city' => $order->billing_city,
                'biling_state' => $order->billing_state,
                'billing_zip' => $order->billing_zip,
                'billing_country' => $order->billing_country,
                'billing_full_name' => $order->billing_full_name,

                // Shipping Information
                'shipping_first_name' => $order->shipping_first_name,
                'shipping_last_name' => $order->shipping_last_name,
                'shipping_adress' => $order->shipping_address,
                'shipping_city' => $order->shipping_city,
                'shipping_state' => $order->shipping_state,
                'shipping_zip' => $order->shipping_zip,
                'shipping_country' => $order->shipping_country,
                'shipping_full_name' => $order->shipping_full_name,
                'is_shipping_same_as_billing' => $order->isShippingSameAsBilling(),

                // Order Items
                'items' => $order->orderItems->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'product_id' => $item->product_id,
                        'product_name' => $item->product_name,
                        'product_sku' => $item->product_sku,
                        'product_image' => $item->product_image,
                        'unit_price' => $item->unit_price,
                        'total_price' => $item->total_price,
                        'quantity' => $item->quantity,
                        'variation_date' => $item->variation_date,
                        'notes' => $item->notes,
                        'product' => $item->product ? [
                            'id' => $item->product->id,
                            'name' => $item->product->name,
                            'slug' => $item->product->slug,
                            'image' => $item->product->getFirstMediaUrl('images'),
                        ] : null,
                    ];
                }),
            ],
        ]);
    }

    public function accountDetails(){
        $user = Auth::user();

        return Inertia::render('Ecommerce/Users/AccountDetails', [
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'phone' => $user->phone,
                'address' => $user->address,
                'avatar' => $user->avatar,
                'username' => $user->username,
                'email_verified_at' => $user->email_verified_at,
                'created_at' => $user->created_at,
                'updated_at' => $user->updated_at,
                'newsletter_subscription' => $user->newsletter_subscription ?? true,
                'marketing_emails' => $user->marketing_emails ?? false,
                'order_notifications' => $user->order_notifications ?? true,
                'security_notifications' => $user->security_notifications ?? true,
            ],
        ]);
    }


    public function updateProfile(Request $request)
    {
        $user = Auth::user();

        $validated = $request->validated([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'lowercase', 'email', 'max:255'],
            Rule::unique('users')->ignore($user->id),
        ],
        [
        'phone' => ['nullable', 'string', 'max:20'],
        'adress' => ['nullable', 'string', 'max:255'],
        'username' => [
            'nullable', 'string', 'max:255',
             Rule::unique('users')->ignore($user->id),
        ],
        ],
        [
        'avatar' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif', 'max:2048'],
        ]);

        if ($request->hasFile('avatar')) {
            if ($user->avatar && Storage::disk('public')->exists($user->avatar)) {
                Storage::disk('public')->delete($user->avatar);
            }

            $avatarPath = $request->file('avatar')->store('avatars', 'public');
            $validated['avatar'] = $avatarPath;
        }

        $user->update($validated);

        return back()->with('success', 'Profile updated successfully.');
    }

    public function updatePassword(Request $request){
        $validated = $request->validate([
            'current_password' => ['requierd', 'current_password'],
            'password' => ['requerd','string', 'min:8', 'confirmed'],
            'password_confirmation' => ['requierd'],
        ]);

        $user = Auth::user();
        $user->update([
            'password' => Hash::make($validated['password']),
        ]); 

        return redirect()->back()->with('success', 'Password updated successfully.');
    }
}
    