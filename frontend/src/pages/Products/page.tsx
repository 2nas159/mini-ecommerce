import { useState, useMemo, useEffect } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Badge } from "../../components/ui/badge";
import ProductCard from "../../components/ProductCard";
import Breadcrumb from "../../components/Breadcrumb";
import { Search, Grid, List } from "lucide-react";

interface Product {
    _id: string;
    title: string;
    description: string;
    price: number;
    rating: number;
    reviews: number;
    images: string[];
    category: "Men" | "Women" | "Kids";
    subCategory: string;
    stock: number;
    createdAt: Date;
    updatedAt: Date;
}

const Products = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [sortBy, setSortBy] = useState("featured");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [loading, setLoading] = useState(true);

    const categories = ["All", "Men", "Women", "Kids"];

    const BASE_URL = (import.meta as any).env.VITE_API_URL || "http://localhost:3001";
    console.log("BASE_URL:", BASE_URL);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                console.log("Fetching products from:", `${BASE_URL}/products`);
                const response = await fetch(`${BASE_URL}/products`);
                console.log("Response status:", response.status);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                console.log("Products data:", data);
                setProducts(data);
            } catch (error: any) {
                console.error("Error fetching products:", error);
                setProducts([]); // Set empty array on error
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [BASE_URL])

    const filteredAndSortedProducts = useMemo(() => {
        let filtered = products;

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(product =>
                product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by category
        if (selectedCategory !== "All") {
            filtered = filtered.filter(product => product.category === selectedCategory);
        }

        // Sort products
        switch (sortBy) {
            case "price-low":
                filtered.sort((a, b) => a.price - b.price);
                break;
            case "price-high":
                filtered.sort((a, b) => b.price - a.price);
                break;
            case "rating":
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case "newest":
                filtered.sort((a, b) => b._id.localeCompare(a._id));
                break;
            default:
                // Keep original order for "featured"
                break;
        }

        return filtered;
    }, [searchTerm, selectedCategory, sortBy]);

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading products...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Breadcrumb */}
                <Breadcrumb className="mb-8" />
                
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 mb-4 font-playfair">Our Collection</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Discover carefully curated pieces that blend style, comfort, and quality
                    </p>
                </div>

                {/* Filters and Search */}
                <div className="mb-12">
                    <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                        {/* Search */}
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                            <Input
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-12 h-12 border-gray-300 rounded-lg focus:border-black focus:ring-0 form-input"
                            />
                        </div>

                        {/* Filters Row */}
                        <div className="flex items-center gap-4">
                            {/* Category Filter */}
                            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                                <SelectTrigger className="w-48 h-12 border-gray-300 rounded-lg focus:border-black">
                                    <SelectValue placeholder="Category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((category) => (
                                        <SelectItem key={category} value={category}>
                                            {category}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Sort */}
                            <Select value={sortBy} onValueChange={setSortBy}>
                                <SelectTrigger className="w-48 h-12 border-gray-300 rounded-lg focus:border-black">
                                    <SelectValue placeholder="Sort by" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="featured">Featured</SelectItem>
                                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                                    <SelectItem value="rating">Highest Rated</SelectItem>
                                    <SelectItem value="newest">Newest</SelectItem>
                                </SelectContent>
                            </Select>

                            {/* View Mode Toggle */}
                            <div className="flex items-center bg-gray-100 rounded-xl p-1">
                                <Button
                                    variant={viewMode === "grid" ? "primary" : "ghost"}
                                    size="sm"
                                    onClick={() => setViewMode("grid")}
                                    className="h-10 px-4 rounded-lg"
                                >
                                    <Grid className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant={viewMode === "list" ? "primary" : "ghost"}
                                    size="sm"
                                    onClick={() => setViewMode("list")}
                                    className="h-10 px-4 rounded-lg"
                                >
                                    <List className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Active Filters */}
                    {(selectedCategory !== "All" || searchTerm) && (
                        <div className="flex flex-wrap gap-3 mt-6">
                            {selectedCategory !== "All" && (
                                <Badge variant="secondary" className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-full">
                                    {selectedCategory}
                                    <button
                                        onClick={() => setSelectedCategory("All")}
                                        className="ml-1 hover:text-gray-900 transition-colors"
                                    >
                                        ×
                                    </button>
                                </Badge>
                            )}
                            {searchTerm && (
                                <Badge variant="secondary" className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-full">
                                    "{searchTerm}"
                                    <button
                                        onClick={() => setSearchTerm("")}
                                        className="ml-1 hover:text-gray-900 transition-colors"
                                    >
                                        ×
                                    </button>
                                </Badge>
                            )}
                        </div>
                    )}
                </div>

                {/* Results Count */}
                <div className="flex items-center justify-between mb-8">
                    <p className="text-gray-500 font-medium">
                        {filteredAndSortedProducts.length} of {products.length} products
                    </p>
                </div>

                {/* Products Grid */}
                <div className={
                    viewMode === "grid"
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                        : "space-y-6"
                }>
                    {filteredAndSortedProducts.map((product : any) => (
                        <ProductCard key={product._id} {...product} />
                    ))}
                </div>

                {/* No Results */}
                {filteredAndSortedProducts.length === 0 && (
                    <div className="text-center py-20">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Search className="h-8 w-8 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">No products found</h3>
                        <p className="text-gray-500 mb-8 max-w-md mx-auto">
                            We couldn't find any products matching your criteria. Try adjusting your search or filters.
                        </p>
                        <Button
                            onClick={() => {
                                setSearchTerm("");
                                setSelectedCategory("All");
                            }}
                            variant="outline"
                            className="px-8 py-3 rounded-xl"
                        >
                            Clear Filters
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Products;