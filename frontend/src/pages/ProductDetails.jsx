import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Product } from "@/entities/Product";
import { createPageUrl } from "@/utils";
import { ArrowLeft, DollarSign, Package, ChevronLeft, ChevronRight, Star, Truck, Shield, RotateCcw, Edit } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    (async () => {
      try {
        const data = await Product.get(id);
        setProduct(data);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const getImages = () => {
    if (product?.images && product.images.length > 0) {
      return product.images;
    }
    
    // Fallback to image_url or default category image
    const fallbackImage = product?.image_url || getDefaultImage(product?.category);
    return [{ url: fallbackImage, alt: product?.name || 'Product image' }];
  };

  const getDefaultImage = (category) => {
    const imageMap = {
      electronics: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&h=800&fit=crop",
      clothing: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&h=800&fit=crop",
      home: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=800&fit=crop",
      books: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&h=800&fit=crop",
      sports: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200&h=800&fit=crop",
      beauty: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200&h=800&fit=crop",
      toys: "https://images.unsplash.com/photo-1558877385-bab8fc131e4d?w=1200&h=800&fit=crop",
      food: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200&h=800&fit=crop",
      automotive: "https://images.unsplash.com/photo-1493238792000-8113da705763?w=1200&h=800&fit=crop",
      other: "https://images.unsplash.com/photo-1586880244406-556ebe35f282?w=1200&h=800&fit=crop",
    };
    return imageMap[category] || imageMap.other;
  };

  const nextImage = () => {
    const images = getImages();
    setSelectedImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    const images = getImages();
    setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Package className="w-6 h-6 animate-spin text-blue-500" />
          <span className="text-lg text-gray-600">Loading product details...</span>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-600 mb-2">Product not found</h2>
          <Link to={createPageUrl("Products")} className="text-blue-600 hover:text-blue-700">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const images = getImages();
  const currentImage = images[selectedImageIndex];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link 
              to={createPageUrl("Products")} 
              className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> 
              Back to Products
            </Link>
            
            <Link
              to={`${createPageUrl("EditProduct")}?id=${product.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <Edit className="w-4 h-4" />
              Edit Product
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Image Gallery */}
          <div className="space-y-6">
            {/* Main Image */}
            <div className="relative bg-white rounded-2xl shadow-sm border overflow-hidden">
              <div className="aspect-square relative group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={selectedImageIndex}
                    src={currentImage?.url}
                    alt={currentImage?.alt || product.name}
                    className="w-full h-full object-cover"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </AnimatePresence>
                
                {/* Navigation Arrows - Clean Design */}
                {images.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute left-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full w-10 h-10 text-white hover:text-gray-300"
                      onClick={prevImage}
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-full w-10 h-10 text-white hover:text-gray-300"
                      onClick={nextImage}
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Thumbnail Gallery - Clean Design */}
            {images.length > 1 && (
              <div className="flex justify-center gap-3">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      index === selectedImageIndex 
                        ? 'border-blue-500 shadow-md scale-105' 
                        : 'border-gray-200 hover:border-gray-400 hover:scale-105'
                    }`}
                  >
                    <img
                      src={image.url}
                      alt={image.alt || `${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-8 flex flex-col justify-center">
            {/* Product Title */}
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200 capitalize px-3 py-1">
                  {product.category}
                </Badge>
                {product.in_stock ? (
                  <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200 px-3 py-1">
                    In Stock
                  </Badge>
                ) : (
                  <Badge variant="destructive" className="bg-red-100 text-red-800 border-red-200 px-3 py-1">
                    Out of Stock
                  </Badge>
                )}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <DollarSign className="w-7 h-7 text-green-600" />
              <span className="text-5xl font-bold text-green-600">
                {product.price?.toFixed(2)}
              </span>
            </div>

            {/* Description */}
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Description</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                {product.description}
              </p>
            </div>

            {/* Features */}
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-gray-900">Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Truck className="w-5 h-5 text-blue-600" />
                  </div>
                  <span className="text-gray-700 font-medium">Free Delivery</span>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Shield className="w-5 h-5 text-green-600" />
                  </div>
                  <span className="text-gray-700 font-medium">Secure Payment</span>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <RotateCcw className="w-5 h-5 text-orange-600" />
                  </div>
                  <span className="text-gray-700 font-medium">Easy Returns</span>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Star className="w-5 h-5 text-yellow-600" />
                  </div>
                  <span className="text-gray-700 font-medium">Quality Assured</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


