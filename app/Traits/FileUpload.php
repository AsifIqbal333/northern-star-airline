<?php

namespace App\Traits;

use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;

trait FileUpload
{
    /**
     * Upload a file to storage
     *
     * @param UploadedFile $file
     * @param string $folderName
     * @return array
     */
    public function fileUpload(UploadedFile $file, string $folderName = 'files'): ?array
    {
        $filename = Str::uuid() . '.' . $file->getClientOriginalExtension();
        $filePath = $file->storeAs($folderName, $filename, 'public');

        $fileType = str_starts_with($file->getMimeType(), 'image/') ? 'image' : 'video';

        return [
            'filename' => $filename,
            'original_name' => $file->getClientOriginalName(),
            'file_path' => Storage::url($filePath),
            'file_type' => $fileType,
            'mime_type' => $file->getMimeType(),
            'file_size' => $file->getSize(),
        ];
    }

    /**
     * Upload a file to storage
     *
     * @param UploadedFile $file
     * @param string $folderName
     * @param string|null $oldFile
     * @param string $disk
     * @return string|null
     */
    public function uploadFile(UploadedFile $file, string $folderName = 'files', ?string $oldFile = null, string $disk = 'public'): ?string
    {
        try {
            // Store the new file
            $path = $file->store($folderName, $disk);

            if (!$path) {
                Log::error('Failed to store file', ['folder' => $folderName, 'disk' => $disk]);
                return null;
            }

            // Delete old file if provided
            if ($oldFile) {
                $this->deleteFile($oldFile, $disk);
            }

            // Return the full path for web access
            return $disk === 'public' ? "storage/$path" : $path;

        } catch (\Exception $e) {
            Log::error('File upload failed', [
                'error' => $e->getMessage(),
                'folder' => $folderName,
                'disk' => $disk
            ]);
            return null;
        }
    }

    /**
     * Upload multiple files to storage
     *
     * @param array $files
     * @param string $folderName
     * @param array $oldFiles
     * @param string $disk
     * @return array
     */
    public function multipleFileUpload(array $files, string $folderName = 'files', array $oldFiles = [], string $disk = 'public'): array
    {
        $uploadedFiles = [];

        foreach ($files as $index => $file) {
            if ($file instanceof UploadedFile) {
                $oldFile = $oldFiles[$index] ?? null;
                $uploadedPath = $this->uploadFile($file, $folderName, $oldFile, $disk);

                if ($uploadedPath) {
                    $uploadedFiles[] = $uploadedPath;
                }
            }
        }

        return $uploadedFiles;
    }

    /**
     * Delete a file from storage
     *
     * @param string|null $filePath
     * @param string $disk
     * @return bool
     */
    public function deleteFile(?string $filePath, string $disk = 'public'): bool
    {
        if (!$filePath) {
            return false;
        }

        try {
            // Convert web path to storage path
            $storagePath = $this->convertToStoragePath($filePath, $disk);
            // Check if file exists before attempting deletion
            if (Storage::disk($disk)->exists($storagePath)) {
                $deleted = Storage::disk($disk)->delete($storagePath);

                if ($deleted) {
                    Log::info('File deleted successfully', ['path' => $storagePath, 'disk' => $disk]);
                } else {
                    Log::warning('File deletion failed', ['path' => $storagePath, 'disk' => $disk]);
                }

                return $deleted;
            } else {
                Log::warning('File not found for deletion', ['path' => $storagePath, 'disk' => $disk]);
                return false;
            }

        } catch (\Exception $e) {
            Log::error('File deletion error', [
                'error' => $e->getMessage(),
                'path' => $filePath,
                'disk' => $disk
            ]);
            return false;
        }
    }

    /**
     * Delete multiple files from storage
     *
     * @param array $filePaths
     * @param string $disk
     * @return array Returns array with 'success' and 'failed' counts
     */
    public function deleteMultipleFiles(array $filePaths, string $disk = 'public'): array
    {
        $results = ['success' => 0, 'failed' => 0];

        foreach ($filePaths as $filePath) {
            if ($this->deleteFile($filePath, $disk)) {
                $results['success']++;
            } else {
                $results['failed']++;
            }
        }

        return $results;
    }

    /**
     * Convert web accessible path to storage path
     *
     * @param string $filePath
     * @param string $disk
     * @return string
     */
    private function convertToStoragePath(string $filePath, string $disk = 'public'): string
    {
        // Remove leading slash if present
        $filePath = ltrim($filePath, '/');

        if ($disk === 'public') {
            // Handle different path formats
            if (str_starts_with($filePath, 'storage/')) {
                // Convert 'storage/folder/file.jpg' to 'folder/file.jpg'
                return substr($filePath, 8); // Remove 'storage/' prefix
            } elseif (str_starts_with($filePath, 'public/')) {
                // Already in correct format 'public/folder/file.jpg'
                return substr($filePath, 7); // Remove 'public/' prefix
            }
        }

        // Return as-is for other disks or if already in correct format
        return $filePath;
    }

    /**
     * Get file size in human readable format
     *
     * @param string $filePath
     * @param string $disk
     * @return string|null
     */
    public function getFileSize(string $filePath, string $disk = 'public'): ?string
    {
        try {
            $storagePath = $this->convertToStoragePath($filePath, $disk);

            if (Storage::disk($disk)->exists($storagePath)) {
                $bytes = Storage::disk($disk)->size($storagePath);
                return $this->formatBytes($bytes);
            }

            return null;
        } catch (\Exception $e) {
            Log::error('Error getting file size', ['error' => $e->getMessage(), 'path' => $filePath]);
            return null;
        }
    }

    /**
     * Check if file exists in storage
     *
     * @param string $filePath
     * @param string $disk
     * @return bool
     */
    public function fileExists(string $filePath, string $disk = 'public'): bool
    {
        try {
            $storagePath = $this->convertToStoragePath($filePath, $disk);
            return Storage::disk($disk)->exists($storagePath);
        } catch (\Exception $e) {
            Log::error('Error checking file existence', ['error' => $e->getMessage(), 'path' => $filePath]);
            return false;
        }
    }

    /**
     * Get file URL for web access
     *
     * @param string $filePath
     * @param string $disk
     * @return string|null
     */
    public function getFileUrl(string $filePath, string $disk = 'public'): ?string
    {
        try {
            $storagePath = $this->convertToStoragePath($filePath, $disk);

            if (Storage::disk($disk)->exists($storagePath)) {
                return Storage::disk($disk)->url($storagePath);
            }

            return null;
        } catch (\Exception $e) {
            Log::error('Error getting file URL', ['error' => $e->getMessage(), 'path' => $filePath]);
            return null;
        }
    }

    /**
     * Format bytes to human readable format
     *
     * @param int $bytes
     * @param int $precision
     * @return string
     */
    private function formatBytes(int $bytes, int $precision = 2): string
    {
        $units = ['B', 'KB', 'MB', 'GB', 'TB'];

        for ($i = 0; $bytes > 1024 && $i < count($units) - 1; $i++) {
            $bytes /= 1024;
        }

        return round($bytes, $precision) . ' ' . $units[$i];
    }

    /**
     * Clean up orphaned files (files that exist in storage but not in database)
     *
     * @param string $folderName
     * @param array $validFiles Array of file paths that should be kept
     * @param string $disk
     * @return array
     */
    public function cleanupOrphanedFiles(string $folderName, array $validFiles = [], string $disk = 'public'): array
    {
        try {
            $allFiles = Storage::disk($disk)->files($folderName);
            $orphanedFiles = [];

            // Convert valid files to storage paths
            $validStoragePaths = array_map(function ($file) use ($disk) {
                return $this->convertToStoragePath($file, $disk);
            }, $validFiles);

            foreach ($allFiles as $file) {
                if (!in_array($file, $validStoragePaths)) {
                    $orphanedFiles[] = $file;
                }
            }

            // Delete orphaned files
            $deletedCount = 0;
            foreach ($orphanedFiles as $orphanedFile) {
                if (Storage::disk($disk)->delete($orphanedFile)) {
                    $deletedCount++;
                }
            }

            return [
                'total_orphaned' => count($orphanedFiles),
                'deleted' => $deletedCount,
                'failed' => count($orphanedFiles) - $deletedCount
            ];

        } catch (\Exception $e) {
            Log::error('Error cleaning up orphaned files', [
                'error' => $e->getMessage(),
                'folder' => $folderName
            ]);
            return ['total_orphaned' => 0, 'deleted' => 0, 'failed' => 0];
        }
    }
}
