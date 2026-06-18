<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    use HasFactory;

    protected $guarded = [];

    protected $appends = ['billing_full_name', 'shipping_full_name'];


    protected $casts = [
        'subtotal' => 'decimal:2',
        'tax_amount' => 'decimal:2',
        'shipping_amount' => 'decimal:2',
        'discount_amount' => 'decimal:2',
        'total_price' => 'decimal:2',
        'estimated_delivery' => 'date',
        'shipped_at' => 'date',
        'delivered_at' => 'date',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    public static function generateOrderNumber(): string
    {
        $prefix = 'ORD';
        $date = now()->format('Ymd');
        $random = strtoupper(substr(uniqid(), -6));

        return "{$prefix}{$date}{$random}";
    }

    public function getBillingFullNameAttribute(): string
    {
        return $this->billing_first_name . ' ' . $this->billing_last_name;
    }

    public function getShippingFullNameAttribute(): string
    {
        return $this->shipping_first_name . ' ' . $this->shipping_last_name;
    }

    public function isShippingSameAsBilling(): bool
    {
        return $this->shipping_first_name === $this->billing_first_name &&
            $this->shipping_last_name === $this->billing_last_name &&
            $this->shipping_address === $this->billing_address &&
            $this->shipping_city === $this->billing_city &&
            $this->shipping_state === $this->billing_state &&
            $this->shipping_zip === $this->billing_zip &&
            $this->shipping_country === $this->billing_country;
    }

}
