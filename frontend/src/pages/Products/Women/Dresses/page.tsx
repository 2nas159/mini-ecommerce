import { useState, useMemo, useEffect } from "react";
import { Button } from "../../../../components/ui/button";
import { Input } from "../../../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../components/ui/select";
import ProductCard from "../../../../components/ProductCard";
import Breadcrumb from "../../../../components/Breadcrumb";
import { Search, Grid, List, Sparkles } from "lucide-react";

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

const WomenDresses = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("featured");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [loading, setLoading] = useState(true);

    const BASE_URL = (import.meta as any).env.VITE_API_URL;

    useEffect(() => {
        setLoading(true);
        fetch(`${BASE_URL}/products`)
            .then(res => res.json())
            .then(data => {
                // Filter for women's dresses only
                const womensDresses = data.filter((product: Product) => 
                    product.category.toLowerCase() === "women" && 
                    product.subCategory.toLowerCase().includes("dress")
                );
                setProducts(womensDresses);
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
    }, [products, searchTerm, sortBy]);

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading dresses...</p>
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
                    <div className="flex items-center justify-center mb-4">
                        <Sparkles className="h-12 w-12 text-pink-600 mr-4" />
                        <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Women's Dresses</h1>
                    </div>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                        Elegant and stylish dresses for every occasion
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="text-center p-6 bg-pink-50 rounded-2xl border border-pink-100">
                        <div className="text-2xl font-bold text-gray-900 mb-2">{products.length}</div>
                        <div className="text-gray-600">Dresses Available</div>
                    </div>
                    <div className="text-center p-6 bg-pink-50 rounded-2xl border border-pink-100">
                        <div className="text-2xl font-bold text-gray-900 mb-2">
                            ${Math.round(products.reduce((sum, p) => sum + p.price, 0) / products.length) || 0}
                        </div>
                        <div className="text-gray-600">Average Price</div>
                    </div>
                    <div className="text-center p-6 bg-pink-50 rounded-2xl border border-pink-100">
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
                                placeholder="Search dresses..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-12 h-12 border-gray-200 rounded-xl focus:border-gray-400 focus:ring-0"
                            />
                        </div>

                        {/* Filters Row */}
                        <div className="flex items-center gap-4">
                            {/* Sort */}
                            <Select value={sortBy} onValueChange={setSortBy}>
                                <SelectTrigger className="w-40 h-12 border-gray-200 rounded-xl">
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

                            {/* View Mode */}
                            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                                <Button
                                    variant={viewMode === "grid" ? "primary" : "ghost"}
                                    size="sm"
                                    onClick={() => setViewMode("grid")}
                                    className="rounded-none border-0"
                                >
                                    <Grid className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant={viewMode === "list" ? "primary" : "ghost"}
                                    size="sm"
                                    onClick={() => setViewMode("list")}
                                    className="rounded-none border-0"
                                >
                                    <List className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Results Count */}
                <div className="mb-8">
                    <p className="text-gray-600">
                        Showing {filteredAndSortedProducts.length} of {products.length} dresses
                    </p>
                </div>

                {/* Products Grid */}
                <div className={`grid gap-8 ${
                    viewMode === "grid" 
                        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
                        : "grid-cols-1"
                }`}>
                    {filteredAndSortedProducts.map((product) => (
                        <ProductCard
                            key={product._id}
                            {...product}
                        />
                    ))}
                </div>

                {/* Empty State */}
                {filteredAndSortedProducts.length === 0 && (
                    <div className="text-center py-16">
                        <Sparkles className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No dresses found</h3>
                        <p className="text-gray-600 mb-6">
                            Try adjusting your search criteria
                        </p>
                        <Button 
                            onClick={() => {
                                setSearchTerm("");
                                setSortBy("featured");
                            }}
                            variant="outline"
                        >
                            Clear Filters
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WomenDresses;
