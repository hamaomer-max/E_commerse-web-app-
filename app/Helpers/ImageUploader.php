<?php

namespace App\Helpers;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Intervention\Image\Drivers\Gd\Driver;
use Intervention\Image\ImageManager;

class ImageUploader
{
    public static function uploadImage(UploadedFile $image, string $folder, int $maxWidth = 1200): string
    {
        $folder = trim($folder, '/');
        $Path = $image->store("admins/{$folder}", 'public');
        return $Path;
    }

    public static function deleteImage($path): bool
    {
        try {
            if ($path && Storage::disk('public')->exists($path)) {
                Storage::disk('public')->delete($path);
            }

            return true;
        } catch (\Exception $e) {
            report($e);
            return false;
        }
    }
}