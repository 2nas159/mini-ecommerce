import { useState, useMemo, useEffect } from "react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select";
import { Badge } from "../../../components/ui/badge";
import ProductCard from "../../../components/ProductCard";
import Breadcrumb from "../../../components/Breadcrumb";
import { Search, Grid, List, Baby } from "lucide-react";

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

const Kids = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("featured");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [priceRange, setPriceRange] = useState("all");
    const [loading, setLoading] = useState(true);

    const priceRanges = [
        { value: "all", label: "All Prices" },
        { value: "0-25", label: "Under $25" },
        { value: "25-50", label: "$25 - $50" },
        { value: "50-100", label: "$50 - $100" },
        { value: "100+", label: "Over $100" }
    ];

    const BASE_URL = (import.meta as any).env.VITE_API_URL;

    useEffect(() => {
        setLoading(true);
        fetch(`${BASE_URL}/products`)
            .then(res => res.json())
            .then(data => {
                // Filter for kids products only
                // const kidsProducts = data.filter((product: Product) => 
                //     product.category.toLowerCase() === "kids"
                // );
                // setProducts(kidsProducts);
                setProducts(data); // Show all products
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching products:", error);
                setLoading(false);
            });
    }, []);

    const filteredAndSortedProducts = useMemo(() => {
        let filtered = products;

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(product =>
                product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by price range
        if (priceRange !== "all") {
            filtered = filtered.filter(product => {
                switch (priceRange) {
                    case "0-25":
                        return product.price < 25;
                    case "25-50":
                        return product.price >= 25 && product.price <= 50;
                    case "50-100":
                        return product.price > 50 && product.price <= 100;
                    case "100+":
                        return product.price > 100;
                    default:
                        return true;
                }
            });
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
    }, [products, searchTerm, sortBy, priceRange]);

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-gray-200 border-t-pink-500 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading kids' collection...</p>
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
                    <div className="flex items-center justify-center mb-6">
                        <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full flex items-center justify-center">
                            <Baby className="h-8 w-8 text-white" />
                        </div>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Kids' Collection</h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                        Adorable and comfortable clothing for your little ones, designed for play, comfort, and style
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="text-center p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl border border-pink-100">
                        <div className="text-2xl font-bold text-gray-900 mb-2">{products.length}</div>
                        <div className="text-gray-600">Total Products</div>
                    </div>
                    <div className="text-center p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl border border-pink-100">
                        <div className="text-2xl font-bold text-gray-900 mb-2">
                            {products.filter(p => p.category === 'Kids').length}
                        </div>
                        <div className="text-gray-600">Kids' Products</div>
                    </div>
                    <div className="text-center p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl border border-pink-100">
                        <div className="text-2xl font-bold text-gray-900 mb-2">
                            {products.filter(p => p.stock > 0).length}
                        </div>
                        <div className="text-gray-600">In Stock</div>
                    </div>
                </div>

                {/* Filters and Search */}
                <div className="mb-12">
                    <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
                        {/* Search */}
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                            <Input
                                placeholder="Search kids' products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-12 h-12 border-gray-200 rounded-xl focus:border-pink-400 focus:ring-0"
                            />
                        </div>

                        {/* Filters Row */}
                        <div className="flex items-center gap-4">
                            {/* Price Range Filter */}
                            <Select value={priceRange} onValueChange={setPriceRange}>
                                <SelectTrigger className="w-48 h-12 border-gray-200 rounded-xl">
                                    <SelectValue placeholder="Price Range" />
                                </SelectTrigger>
                                <SelectContent>
                                    {priceRanges.map((range) => (
                                        <SelectItem key={range.value} value={range.value}>
                                            {range.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Sort */}
                            <Select value={sortBy} onValueChange={setSortBy}>
                                <SelectTrigger className="w-48 h-12 border-gray-200 rounded-xl">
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
                    {(searchTerm || priceRange !== "all") && (
                        <div className="flex flex-wrap gap-3 mt-6">
                            {priceRange !== "all" && (
                                <Badge variant="secondary" className="flex items-center gap-2 px-3 py-2 bg-pink-100 text-pink-700 rounded-full border border-pink-200">
                                    {priceRanges.find(r => r.value === priceRange)?.label}
                                    <button
                                        onClick={() => setPriceRange("all")}
                                        className="ml-1 hover:text-pink-900 transition-colors"
                                    >
                                        ×
                                    </button>
                                </Badge>
                            )}
                            {searchTerm && (
                                <Badge variant="secondary" className="flex items-center gap-2 px-3 py-2 bg-pink-100 text-pink-700 rounded-full border border-pink-200">
                                    "{searchTerm}"
                                    <button
                                        onClick={() => setSearchTerm("")}
                                        className="ml-1 hover:text-pink-900 transition-colors"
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
                        {filteredAndSortedProducts.length} of {products.length} kids' products
                    </p>
                </div>

                {/* Products Grid */}
                <div className={
                    viewMode === "grid"
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
                        : "space-y-6"
                }>
                    {filteredAndSortedProducts.map((product) => (
                        <ProductCard
                            key={product._id}
                            {...product}
                        />
                    ))}
                </div>

                {/* No Results */}
                {filteredAndSortedProducts.length === 0 && (
                    <div className="text-center py-20">
                        <div className="w-20 h-20 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Baby className="h-8 w-8 text-pink-500" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">No products found</h3>
                        <p className="text-gray-500 mb-8 max-w-md mx-auto">
                            We couldn't find any kids' products matching your criteria. Try adjusting your search or filters.
                        </p>
                        <Button
                            onClick={() => {
                                setSearchTerm("");
                                setPriceRange("all");
                            }}
                            variant="outline"
                            className="px-8 py-3 rounded-xl border-pink-200 hover:border-pink-300 hover:bg-pink-50"
                        >
                            Clear Filters
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Kids;