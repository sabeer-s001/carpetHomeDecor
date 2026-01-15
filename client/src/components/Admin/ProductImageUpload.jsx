import React, { useEffect, useRef } from "react";
import { CloudUpload, FileCheck, X } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

function ProductImageUpload({
    imageFiles,
    setImageFiles,
    imageLoadingState,
    uploadedImageUrls,
    setUploadedImageUrls,
    setImageLoadingState,
    isEditMode,
}) {
    const inputRef = useRef(null);

    function handleImageFileChange(event) {
        const selectedFiles = event.target.files;
        if (selectedFiles && selectedFiles.length > 0) {
            // Check for max 5 images total
            if (uploadedImageUrls.length + selectedFiles.length > 5) {
                toast.error("You can upload a maximum of 5 images.");
                return;
            }
            setImageFiles(prev => [...(prev || []), ...Array.from(selectedFiles)]);
        }
    }

    function handleDragOver(event) {
        event.preventDefault();
    }

    function handleDrop(event) {
        event.preventDefault();
        const droppedFiles = event.dataTransfer.files;
        if (droppedFiles && droppedFiles.length > 0) {
            if (uploadedImageUrls.length + droppedFiles.length > 5) {
                toast.error("You can upload a maximum of 5 images.");
                return;
            }
            setImageFiles(prev => [...(prev || []), ...Array.from(droppedFiles)]);
        }
    }

    function handleRemoveImage(index) {
        // Remove from uploaded URLs
        const newUrls = [...uploadedImageUrls];
        newUrls.splice(index, 1);
        setUploadedImageUrls(newUrls);

        // Try to sync with files if possible, though files state is less critical after upload
        // Ideally we'd remove the file too but index might not match if some failed or were pre-existing
    }

    async function uploadImagesToCloudinary() {
        if (!imageFiles || imageFiles.length === 0) return;

        setImageLoadingState(true);
        console.log("Uploading files...", imageFiles);

        // Create a new array to store ALL results (existing + new)
        // Actually, we should just append new successful uploads
        const newUploadedUrls = [];

        for (const file of imageFiles) {
            const data = new FormData();
            data.append("my_file", file);

            try {
                const response = await axios.post(
                    "http://localhost:3000/api/admin/products/upload-image",
                    data,
                    { withCredentials: true }
                );

                if (response?.data?.success) {
                    newUploadedUrls.push(response.data.result.url);
                } else {
                    toast.error(`Failed to upload ${file.name}: ${response.data.message}`);
                }
            } catch (error) {
                console.error("Upload error:", error);
                toast.error(`Error uploading ${file.name}`);
            }
        }

        if (newUploadedUrls.length > 0) {
            setUploadedImageUrls(prev => [...prev, ...newUploadedUrls]);
            toast.success(`${newUploadedUrls.length} images uploaded successfully`);
        }

        // Clear pending files queue after processing
        setImageFiles([]);
        setImageLoadingState(false);
    }

    useEffect(() => {
        if (imageFiles && imageFiles.length > 0) uploadImagesToCloudinary();
    }, [imageFiles]);

    return (
        <div className="w-full max-w-md mx-auto mt-4">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-4">
                Product Images (Max 5)
            </label>
            <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className={`${isEditMode ? "" : ""
                    } border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${imageFiles && imageFiles.length > 0 ? "border-primary/50 bg-primary/[0.02]" : "border-gray-100 hover:border-primary/30"
                    }`}
            >
                <input
                    type="file"
                    id="image-upload"
                    className="hidden"
                    ref={inputRef}
                    onChange={handleImageFileChange}
                    multiple
                    disabled={imageLoadingState}
                />
                {!imageLoadingState ? (
                    <label
                        htmlFor="image-upload"
                        className="cursor-pointer flex flex-col items-center justify-center space-y-3"
                    >
                        <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center text-primary">
                            <CloudUpload size={24} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-900">Click or drag to upload</p>
                            <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">PNG, JPG up to 10MB</p>
                        </div>
                    </label>
                ) : (
                    <div className="flex flex-col items-center justify-center space-y-3 py-4">
                        <div className="w-10 h-10 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
                        <p className="text-xs font-bold text-primary uppercase tracking-widest">Uploading...</p>
                    </div>
                )}
            </div>

            {uploadedImageUrls && uploadedImageUrls.length > 0 && (
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {uploadedImageUrls.map((url, index) => (
                        <div key={index} className="relative aspect-square rounded-xl overflow-hidden border border-gray-100 shadow-sm group">
                            <img
                                src={url}
                                alt={`Product ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                            <button
                                type="button" // Prevent form submission
                                onClick={() => handleRemoveImage(index)}
                                className="absolute top-2 right-2 p-1.5 bg-white/90 text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50 shadow-sm"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ProductImageUpload;
