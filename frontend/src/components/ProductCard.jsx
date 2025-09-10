import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Trash2, 
  Edit, 
  Eye, 
  Package, 
  DollarSign,
  MoreVertical,
  ExternalLink
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const categoryColors = {
  electronics: "bg-blue-100 text-blue-800 border-blue-200",
  clothing: "bg-purple-100 text-purple-800 border-purple-200",
  home: "bg-green-100 text-green-800 border-green-200",
  books: "bg-yellow-100 text-yellow-800 border-yellow-200",
  sports: "bg-red-100 text-red-800 border-red-200",
  beauty: "bg-pink-100 text-pink-800 border-pink-200",
  toys: "bg-indigo-100 text-indigo-800 border-indigo-200",
  food: "bg-orange-100 text-orange-800 border-orange-200",
  automotive: "bg-gray-100 text-gray-800 border-gray-200",
  other: "bg-slate-100 text-slate-800 border-slate-200"
};

export default function ProductCard({ product, onDelete, index }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onDelete(product.id);
    } catch (error) {
      console.error("Error deleting product:", error);
    }
    setIsDeleting(false);
  };

  const getImageUrl = (category) => {
    // First try to get from images array (new format)
    if (product.images && product.images.length > 0) {
      return product.images[currentImageIndex]?.url || product.images[0].url;
    }
    
    // Fallback to image_url (backward compatibility)
    if (product.image_url) {
      return product.image_url;
    }
    
    // Default category images
    const imageMap = {
      electronics: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop",
      clothing: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&h=300&fit=crop",
      home: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      books: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
      sports: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      beauty: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop",
      toys: "https://images.unsplash.com/photo-1558877385-bab8fc131e4d?w=400&h=300&fit=crop",
      food: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop",
      automotive: "https://images.unsplash.com/photo-1493238792000-8113da705763?w=400&h=300&fit=crop",
      other: "https://images.unsplash.com/photo-1586880244406-556ebe35f282?w=400&h=300&fit=crop"
    };
    return imageMap[category] || imageMap.other;
  };

  const getImageAlt = () => {
    if (product.images && product.images.length > 0) {
      return product.images[currentImageIndex]?.alt || product.name;
    }
    return product.name;
  };

  // Auto-rotate images every 3 seconds if there are multiple images
  useEffect(() => {
    if (product.images && product.images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => 
          (prevIndex + 1) % product.images.length
        );
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [product.images]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        whileHover={{ y: -4 }}
        className="group"
      >
        <Card className="overflow-hidden bg-white border border-gray-100 shadow-md hover:shadow-lg transition-all duration-300 h-full flex flex-col rounded-2xl w-full min-h-[360px]">
          <Link to={`${createPageUrl("Products")}/${product.id}`} className="block focus:outline-none" aria-label={`View ${product.name}`}>
          {/* Product Image */}
          <div className="relative overflow-hidden">
            <motion.img
              key={currentImageIndex}
              src={getImageUrl(product.category)}
              alt={getImageAlt()}
              className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Image Dots Indicator */}
            {product.images && product.images.length > 1 && (
              <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1">
                {product.images.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentImageIndex 
                        ? 'bg-white shadow-lg' 
                        : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            )}
            
            {/* Actions Dropdown */}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg rounded-md h-8 px-2 py-0 flex items-center justify-center"
                    onClick={(e)=>{ e.preventDefault(); e.stopPropagation(); }}
                  >
                    <MoreVertical className="w-4 h-4 text-gray-600" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link to={`${createPageUrl("EditProduct")}?id=${product.id}`} className="flex items-center gap-2">
                      <Edit className="w-4 h-4" />
                      Edit Product
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to={`${createPageUrl("Products")}/${product.id}`} className="flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      View Details
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="flex items-center gap-2 text-red-600 focus:text-red-600"
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleDelete(); }}
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Category & Stock Badges */}
            <div className="absolute bottom-3 left-3 flex gap-2">
              <Badge 
                variant="secondary" 
                className={`${categoryColors[product.category]} border capitalize font-medium px-2 py-0.5 rounded-full shadow-sm`}
              >
                {product.category}
              </Badge>
              {product.in_stock ? (
                 <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200 px-2 py-0.5 rounded-full">In Stock</Badge>
              ) : (
                 <Badge variant="destructive" className="bg-red-100 text-red-800 border-red-200 px-2 py-0.5 rounded-full">Out of Stock</Badge>
              )}
            </div>
          </div>

          <CardContent className="p-5 flex-grow flex flex-col justify-between">
            <div className="space-y-3">
              <h3 className="font-semibold text-lg text-blue-700 hover:text-blue-800 line-clamp-1 transition-colors">
                {product.name}
              </h3>
              
              <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                {product.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-green-600" />
                <span className="text-2xl font-bold text-green-600">
                  {product.price != null ? Number(product.price).toFixed(2) : '0.00'}
                </span>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                className="text-red-500 hover:text-red-700 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleDelete(); }}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <Package className="w-4 h-4 animate-spin" />
                ) : (
                  <Trash2 className="w-4 h-4" />
                )}
              </Button>
            </div>
          </CardContent>
          </Link>
        </Card>
      </motion.div>

    </>
  );
}
