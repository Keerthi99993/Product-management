import React from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, SortAsc, SortDesc, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const categories = [
  { value: "all", label: "All Categories" },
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

export default function SearchFilters({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  sortBy,
  setSortBy,
  sortOrder,
  setSortOrder,
  totalProducts
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg border border-white/20"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-white border-gray-200 focus:border-blue-300 focus:ring-blue-200"
          />
        </div>

        {/* Category Filter */}
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="bg-white border-gray-200 focus:border-blue-300 focus:ring-blue-200">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <SelectValue />
            </div>
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Sort Field */}
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="bg-white border-gray-200 focus:border-blue-300 focus:ring-blue-200">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Sort by Name</SelectItem>
            <SelectItem value="price">Sort by Price</SelectItem>
            <SelectItem value="category">Sort by Category</SelectItem>
            <SelectItem value="created_date">Sort by Date</SelectItem>
          </SelectContent>
        </Select>

        {/* Sort Order */}
        <Button
          variant="outline"
          className="h-11 w-full bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 hover:border-gray-300 inline-flex items-center justify-start px-3"
          onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
          aria-pressed={sortOrder === "desc"}
        >
          {sortOrder === "asc" ? (
            <>
              <SortAsc className="w-4 h-4 mr-2" />
              Ascending
            </>
          ) : (
            <>
              <SortDesc className="w-4 h-4 mr-2" />
              Descending
            </>
          )}
        </Button>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Package className="w-5 h-5 text-blue-500" />
          <span className="text-gray-700">
            <span className="font-semibold">{totalProducts}</span> products found
          </span>
          {selectedCategory !== "all" && (
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200">
              {categories.find(c => c.value === selectedCategory)?.label}
            </Badge>
          )}
        </div>

        {(searchTerm || selectedCategory !== "all" || sortBy !== "name" || sortOrder !== "asc") && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("all");
              setSortBy("name");
              setSortOrder("asc");
            }}
            className="text-gray-500 hover:text-gray-700"
          >
            Clear all filters
          </Button>
        )}
      </div>
    </motion.div>
  );
}
