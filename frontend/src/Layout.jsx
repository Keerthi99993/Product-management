import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Store, Plus, Home, Package } from "lucide-react";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation Header */}
      <nav className="bg-white/80 backdrop-blur-lg border-b border-slate-200/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to={createPageUrl("Home")} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <Store className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-700 to-cyan-600 bg-clip-text text-transparent">
                ProductHub
              </span>
            </Link>

            <div className="flex items-center gap-4">
              <Link 
                to={createPageUrl("Home")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  location.pathname === createPageUrl("Home")
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:text-blue-700 hover:bg-blue-50"
                }`}
              >
                <Home className="w-4 h-4" />
                Home
              </Link>
              <Link 
                to={createPageUrl("Products")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  location.pathname === createPageUrl("Products")
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:text-blue-700 hover:bg-blue-50"
                }`}
              >
                <Package className="w-4 h-4" />
                Products
              </Link>
              <Link 
                to={createPageUrl("AddProduct")}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  location.pathname === createPageUrl("AddProduct")
                    ? "bg-blue-50 text-blue-700"
                    : "text-gray-600 hover:text-blue-700 hover:bg-blue-50"
                }`}
              >
                <Plus className="w-4 h-4" />
                Add Product
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-4rem)]">
        {children}
      </main>
    </div>
  );
}
