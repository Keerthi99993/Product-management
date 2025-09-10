import React, { useState, useEffect, useCallback } from "react";
import { Product } from "@/entities/Product";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, Package, Save, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import ProductForm from "../components/ProductForm";

export default function EditProduct() {
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  const loadProduct = useCallback(async () => {
    try {
      const products = await Product.list();
      const foundProduct = products.find(p => p.id === productId);
      if (foundProduct) {
        setProduct(foundProduct);
      } else {
        navigate(createPageUrl("Products"));
      }
    } catch (error) {
      console.error("Error loading product:", error);
      navigate(createPageUrl("Products"));
    }
    setLoading(false);
  }, [productId, navigate, setProduct, setLoading]);

  useEffect(() => {
    if (productId) {
      loadProduct();
    } else {
      navigate(createPageUrl("Products"));
    }
  }, [productId, loadProduct, navigate]);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      await Product.update(productId, formData);
      navigate(createPageUrl("Products"));
    } catch (error) {
      console.error("Error updating product:", error);
    }
    setIsSubmitting(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
          <span className="text-lg text-gray-600">Loading product...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-16 -left-32 w-96 h-96 bg-blue-300 rounded-full opacity-20 blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-16 -right-32 w-72 h-72 bg-cyan-300 rounded-full opacity-20 blur-3xl animate-pulse delay-1000"></div>
        </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-8"
        >
          <Link
            to={createPageUrl("Products")}
            className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Products
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center mb-12"
        >
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-6">
            <Package className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Edit Product
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Update the details of "{product?.name}"
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <ProductForm
            product={product}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            submitButtonText="Update Product"
            submitButtonIcon={Save}
          />
        </motion.div>
      </div>
    </div>
  );
}
