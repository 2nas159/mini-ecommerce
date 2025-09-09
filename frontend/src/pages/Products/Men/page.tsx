import { useState, useMemo, useEffect } from "react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select";
import { Badge } from "../../../components/ui/badge";
import ProductCard from "../../../components/ProductCard";
import Breadcrumb from "../../../components/Breadcrumb";
import { Search, Grid, List, Shirt } from "lucide-react";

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

const Men = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("featured");
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
    const [priceRange, setPriceRange] = useState("all");
    const [loading, setLoading] = useState(true);
    const [videoError, setVideoError] = useState(false);

    const priceRanges = [
        { value: "all", label: "All Prices" },
        { value: "0-50", label: "Under $50" },
        { value: "50-100", label: "$50 - $100" },
        { value: "100-200", label: "$100 - $200" },
        { value: "200+", label: "Over $200" }
    ];

    const BASE_URL = (import.meta as any).env.VITE_API_URL;

    useEffect(() => {
        setLoading(true);
        fetch(`${BASE_URL}/products`)
            .then(res => res.json())
            .then(data => {
                // Filter for men's products only
                // const mensProducts = data.filter((product: Product) => 
                //     product.category.toLowerCase() === "men"
                // );
                // setProducts(mensProducts);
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
                    case "0-50":
                        return product.price < 50;
                    case "50-100":
                        return product.price >= 50 && product.price <= 100;
                    case "100-200":
                        return product.price > 100 && product.price <= 200;
                    case "200+":
                        return product.price > 200;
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
                    <div className="w-16 h-16 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading men's collection...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white">

            {/* Hero Video Section */}
            <div className="relative w-full h-screen bg-gray-900">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    width="100%"
                    height="100%"
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                    onError={() => {
                        setVideoError(true);
                    }}
                >
                    <source src="/videos/man.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>


                {/* Fallback background when video fails */}
                {videoError && (
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-gray-800 via-gray-900 to-black flex items-center justify-center">
                        <div className="text-center text-white">
                            <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Shirt className="h-8 w-8 text-gray-300" />
                            </div>
                            <h3 className="text-2xl font-semibold mb-4">Video unavailable</h3>
                            <p className="text-gray-300 mb-6 max-w-md">
                                We're having trouble loading the video. You can still explore our men's collection below.
                            </p>
                            <Button
                                onClick={() => {
                                    setVideoError(false);
                                }}
                                variant="outline"
                                className="px-8 py-3 rounded-xl border-white text-white hover:bg-white hover:text-gray-900"
                            >
                                Try Again
                            </Button>
                        </div>
                    </div>
                )}

                {/* Overlay Text */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white px-4 bg-opacity-50 rounded-lg p-8">
                        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-bold tracking-wider leading-tight">
                            NEW NOW
                        </h1>
                        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light tracking-wider mb-2 md:mb-4 opacity-90">
                            EXPLORE MORE
                        </h2>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Breadcrumb */}
                <Breadcrumb className="mb-8" />

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center mb-6">
                        <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center">
                            <Shirt className="h-8 w-8 text-white" />
                        </div>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">Men's Collection</h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                        Discover our curated selection of men's clothing, from casual essentials to premium pieces
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="text-center p-6 bg-gray-50 rounded-2xl">
                        <div className="text-2xl font-bold text-gray-900 mb-2">{products.length}</div>
                        <div className="text-gray-600">Total Products</div>
                    </div>
                    <div className="text-center p-6 bg-gray-50 rounded-2xl">
                        <div className="text-2xl font-bold text-gray-900 mb-2">
                            {products.filter(p => p.category === 'Men').length}
                        </div>
                        <div className="text-gray-600">Men's Products</div>
                    </div>
                    <div className="text-center p-6 bg-gray-50 rounded-2xl">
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
                                placeholder="Search men's products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-12 h-12 border-gray-200 rounded-xl focus:border-gray-400 focus:ring-0"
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
                                <Badge variant="secondary" className="flex items-center gap-2 px-3 py-2 bg-gray-100 text-gray-700 rounded-full">
                                    {priceRanges.find(r => r.value === priceRange)?.label}
                                    <button
                                        onClick={() => setPriceRange("all")}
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
                        {filteredAndSortedProducts.length} of {products.length} men's products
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
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Shirt className="h-8 w-8 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">No products found</h3>
                        <p className="text-gray-500 mb-8 max-w-md mx-auto">
                            We couldn't find any men's products matching your criteria. Try adjusting your search or filters.
                        </p>
                        <Button
                            onClick={() => {
                                setSearchTerm("");
                                setPriceRange("all");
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

export default Men;