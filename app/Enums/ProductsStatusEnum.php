<?php

namespace App\Enums;

enum ProductsStatusEnum : string
{
    case DRAFT = 'draft';
    case PUBLISHED = 'published';

    public static function lables(): array {
        return [
            self::DRAFT->value => __('Draft'),
            self::PUBLISHED->value => __('Published'),
        ];
    }

    public static function colors() : array {
        return [
            self::DRAFT->value => 'bg-gray-100 text-gray-800',
            self::PUBLISHED->value => 'bg-green-100 text-green-800',
        ];
    }
}
