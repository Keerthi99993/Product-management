import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useDropzone } from "react-dropzone";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertCircle, DollarSign, Package, Image as ImageIcon, Upload, X, Plus, Trash2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const categories = [
  { value: "electronics", label: "Electronics" },
  { value: "clothing", label: "Clothing" },
  { value: "home", label: "Home & Garden" },
  { value: "books", label: "Books" },
  { value: "sports", label: "Sports" },
  { value: "beauty", label: "Beauty" },
  { value: "toys", label: "Toys" },
  { value: "food", label: "Food & Beverage" },
  { value: "automotive", label: "Automotive" },
  { value: "other", label: "Other" }
];

export default function ProductForm({
  product = null,
  onSubmit,
  isSubmitting = false,
  submitButtonText = "Save Product",
  submitButtonIcon: SubmitIcon = Package
}) {
  const [formData, setFormData] = useState({
    name: product?.name || "",
    price: product?.price || "",
    description: product?.description || "",
    category: product?.category || "other",
    image_url: product?.image_url || "",
    in_stock: product?.in_stock ?? true,
  });

  const [errors, setErrors] = useState({});
  const [uploadedImages, setUploadedImages] = useState([]);
  const [existingImages, setExistingImages] = useState(product?.images || []);
  const [isUploading, setIsUploading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = "Please enter a valid price";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Product description is required";
    }

    if (formData.description.trim().length < 10) {
      newErrors.description = "Description should be at least 10 characters long";
    }

    if (!formData.category) {
      newErrors.category = "Please select a category";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36).substr(2, 9)
    }));
    setUploadedImages(prev => [...prev, ...newFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    maxFiles: 10,
    maxSize: 5 * 1024 * 1024 // 5MB
  });

  const removeUploadedImage = (id) => {
    setUploadedImages(prev => {
      const updated = prev.filter(img => img.id !== id);
      // Revoke object URL to prevent memory leaks
      const imageToRemove = prev.find(img => img.id === id);
      if (imageToRemove) {
        URL.revokeObjectURL(imageToRemove.preview);
      }
      return updated;
    });
  };

  const removeExistingImage = async (publicId) => {
    try {
      // If this is an edit operation, delete from Cloudinary
      if (product && product.id) {
        await Product.deleteImage(product.id, publicId);
      }
      // Remove from local state
      setExistingImages(prev => prev.filter(img => img.public_id !== publicId));
    } catch (error) {
      console.error('Error deleting image:', error);
      // Still remove from local state even if Cloudinary deletion fails
      setExistingImages(prev => prev.filter(img => img.public_id !== publicId));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const formDataToSubmit = new FormData();
      
      // Add form fields
      formDataToSubmit.append('name', formData.name);
      formDataToSubmit.append('price', parseFloat(formData.price));
      formDataToSubmit.append('description', formData.description);
      formDataToSubmit.append('category', formData.category);
      formDataToSubmit.append('in_stock', formData.in_stock);
      
      // Add existing images (always send the current state, even if empty)
      formDataToSubmit.append('existingImages', JSON.stringify(existingImages));
      
      // Add new uploaded images
      uploadedImages.forEach((imageData, index) => {
        formDataToSubmit.append('images', imageData.file);
      });

      onSubmit(formDataToSubmit);
    }
  };

  return (
    <Card className="bg-white/70 backdrop-blur-sm border-0 shadow-xl">
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Product Name */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="space-y-2"
          >
            <Label htmlFor="name">Product Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="Enter product name"
              className={`text-lg py-3 bg-white border-gray-200 focus:border-blue-300 focus:ring-blue-200 ${
                errors.name ? "border-red-300 focus:border-red-300 focus:ring-red-200" : ""
              }`}
            />
            {errors.name && (
              <Alert variant="destructive" className="py-2">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{errors.name}</AlertDescription>
              </Alert>
            )}
          </motion.div>

          {/* Price and Category Row */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Price */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="space-y-2"
            >
              <Label htmlFor="price">Price *</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => handleInputChange("price", e.target.value)}
                  placeholder="0.00"
                  className={`text-lg py-3 pl-12 bg-white border-gray-200 focus:border-blue-300 focus:ring-blue-200 ${
                    errors.price ? "border-red-300 focus:border-red-300 focus:ring-red-200" : ""
                  }`}
                />
              </div>
              {errors.price && (
                <Alert variant="destructive" className="py-2">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{errors.price}</AlertDescription>
                </Alert>
              )}
            </motion.div>

            {/* Category */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="space-y-2"
            >
              <Label>Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => handleInputChange("category", value)}
              >
                <SelectTrigger className={`text-lg py-3 bg-white border-gray-200 focus:border-blue-300 focus:ring-blue-200 ${
                  errors.category ? "border-red-300 focus:border-red-300 focus:ring-red-200" : ""
                }`}>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.category && (
                <Alert variant="destructive" className="py-2">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{errors.category}</AlertDescription>
                </Alert>
              )}
            </motion.div>
          </div>

          {/* Image Upload */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="space-y-4"
          >
            <Label>Product Images</Label>
            
            {/* Upload Area */}
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                isDragActive
                  ? 'border-blue-400 bg-blue-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <input {...getInputProps()} />
              <div className="flex flex-col items-center gap-2">
                <Upload className="w-8 h-8 text-gray-400" />
                <div className="text-sm text-gray-600">
                  {isDragActive ? (
                    <p>Drop the images here...</p>
                  ) : (
                    <div>
                      <p>Drag & drop images here, or click to select</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Supports: JPG, PNG, GIF, WebP (Max 5MB each, up to 10 images)
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Existing Images */}
            {existingImages.length > 0 && (
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Current Images</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {existingImages.map((image) => (
                    <div key={image.public_id} className="relative group">
                      <img
                        src={image.url}
                        alt={image.alt || 'Product image'}
                        className="w-full h-24 object-cover rounded-lg border"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute -top-1 -right-1 h-6 w-6 text-red-500 hover:text-red-700 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-0"
                        onClick={() => removeExistingImage(image.public_id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* New Uploaded Images Preview */}
            {uploadedImages.length > 0 && (
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">New Images</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {uploadedImages.map((imageData) => (
                    <div key={imageData.id} className="relative group">
                      <img
                        src={imageData.preview}
                        alt="Preview"
                        className="w-full h-24 object-cover rounded-lg border"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute -top-1 -right-1 h-6 w-6 text-red-500 hover:text-red-700 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-0"
                        onClick={() => removeUploadedImage(imageData.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Image URL fallback (for backward compatibility) */}
            <div className="space-y-2">
              <Label htmlFor="image_url" className="text-sm text-gray-600">
                Or add image URL (Optional)
              </Label>
            <div className="relative">
                <ImageIcon className="absolute left-3 top-3 text-gray-400 w-4 h-4" />
              <Input
                id="image_url"
                value={formData.image_url}
                onChange={(e) => handleInputChange("image_url", e.target.value)}
                placeholder="https://example.com/image.jpg"
                  className="text-sm py-2 pl-10 bg-white border-gray-200 focus:border-blue-300 focus:ring-blue-200"
              />
              </div>
            </div>
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="space-y-2"
          >
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              placeholder="Describe your product..."
              rows={4}
              className={`text-lg resize-none bg-white border-gray-200 focus:border-blue-300 focus:ring-blue-200 ${
                errors.description ? "border-red-300 focus:border-red-300 focus:ring-red-200" : ""
              }`}
            />
            <div className="flex justify-between items-center">
              {errors.description ? (
                <Alert variant="destructive" className="py-2 flex-1 mr-4">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{errors.description}</AlertDescription>
                </Alert>
              ) : (
                <div />
              )}
              <span className="text-sm text-gray-500">
                {formData.description.length}/500
              </span>
            </div>
          </motion.div>

          {/* In Stock Checkbox */}
          <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="flex items-center gap-2 h-11"
            >
              <Checkbox
                id="in_stock"
                checked={formData.in_stock}
                onCheckedChange={(checked) => handleInputChange("in_stock", checked)}
                className="h-5 w-5 align-middle"
              />
              <Label
                htmlFor="in_stock"
                className="mb-0 text-lg font-medium text-gray-900 cursor-pointer leading-none select-none"
              >
                Product in stock
              </Label>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="pt-6"
          >
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white text-base md:text-lg rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center gap-3"
            >
              {isSubmitting ? (
                <>
                  <Package className="w-5 h-5 mr-2 animate-spin" />
                  {product ? "Updating..." : "Creating..."}
                </>
              ) : (
                <>
                  <SubmitIcon className="w-5 h-5" />
                  {submitButtonText}
                </>
              )}
            </Button>
          </motion.div>
        </form>
      </CardContent>
    </Card>
  );
}
