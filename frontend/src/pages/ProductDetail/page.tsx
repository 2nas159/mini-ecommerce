import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import Breadcrumb from "../../components/Breadcrumb";
import { Star, Heart, Share2, ShoppingCart, ArrowLeft, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react";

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

const ProductDetail = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [product, setProduct] = useState<Product | null>(null);
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState<string>("");
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const [isWishlisted, setIsWishlisted] = useState(false);

    const BASE_URL = (import.meta as any).env.VITE_API_URL;

    // Sample sizes for different categories
    const getSizes = (category: string, subCategory: string) => {
        if (subCategory.toLowerCase().includes('shoes')) {
            return ['6', '7', '8', '9', '10', '11', '12'];
        }
        if (category === 'Kids') {
            return ['XS', 'S', 'M', 'L', 'XL'];
        }
        return ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
    };

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                const response = await fetch(`${BASE_URL}/products/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    setProduct(data);
                } else {
                    navigate('/products');
                }
            } catch (error) {
                console.error("Error fetching product:", error);
                navigate('/products');
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProduct();
        }
    }, [id, navigate, BASE_URL]);

    const handleAddToCart = () => {
        if (!selectedSize) {
            alert("Please select a size");
            return;
        }
        // TODO: Implement add to cart functionality
        console.log("Adding to cart:", { product, size: selectedSize, quantity });
    };

    const handleWishlist = () => {
        setIsWishlisted(!isWishlisted);
        // TODO: Implement wishlist functionality
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="spinner"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
                    <Button onClick={() => navigate('/products')} variant="primary">
                        Back to Products
                    </Button>
                </div>
            </div>
        );
    }

    const sizes = getSizes(product.category, product.subCategory);

    return (
        <div className="min-h-screen bg-white">
            <div className="container mx-auto px-6 py-8">
                {/* Breadcrumb */}
                <Breadcrumb className="mb-8" />

                {/* Back Button */}
                <Button
                    variant="ghost"
                    onClick={() => navigate(-1)}
                    className="mb-8 hover:bg-gray-100"
                >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back
                </Button>

                {/* Product Gallery and Info */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    {/* Product Gallery */}
                    <div className="product-detail-gallery space-y-4">
                        {/* Main Image */}
                        <div className="main-image aspect-square overflow-hidden bg-gray-100">
                            <img
                                src={product.images[selectedImage] || '/placeholder-image.jpg'}
                                alt={product.title}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </div>

                        {/* Thumbnail Grid */}
                        {product.images.length > 1 && (
                            <div className="grid grid-cols-4 gap-3">
                                {product.images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        className={`thumbnail aspect-square overflow-hidden border-2 transition-all ${
                                            selectedImage === index
                                                ? 'border-black'
                                                : 'border-gray-200 hover:border-gray-400'
                                        }`}
                                    >
                                        <img
                                            src={image}
                                            alt={`${product.title} ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Information */}
                    <div className="space-y-8">
                        {/* Category Badge */}
                        <div className="flex items-center gap-3">
                            <Badge variant="secondary" className="text-xs">
                                {product.subCategory}
                            </Badge>
                            <span className="text-sm text-gray-500">{product.category}</span>
                        </div>

                        {/* Product Title */}
                        <h1 className="text-4xl font-bold text-gray-900 font-playfair leading-tight">
                            {product.title}
                        </h1>

                        {/* Rating */}
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-5 w-5 ${
                                            i < Math.floor(product.rating)
                                                ? 'fill-amber-400 text-amber-400'
                                                : 'text-gray-300'
                                        }`}
                                    />
                                ))}
                            </div>
                            <span className="text-sm text-gray-600">
                                {product.rating} ({product.reviews} reviews)
                            </span>
                        </div>

                        {/* Price */}
                        <div className="text-3xl font-bold text-gray-900">
                            ${product.price}
                        </div>

                        {/* Description */}
                        <p className="text-lg text-gray-600 leading-relaxed">
                            {product.description}
                        </p>

                        {/* Size Selector */}
                        <div className="size-selector space-y-4">
                            <h3 className="text-lg font-semibold text-gray-900">Size</h3>
                            <div className="flex flex-wrap gap-3">
                                {sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`w-12 h-12 border-2 rounded-lg flex items-center justify-center font-medium transition-all ${
                                            selectedSize === size
                                                ? 'border-black bg-black text-white'
                                                : 'border-gray-300 hover:border-gray-400'
                                        }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity Selector */}
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold text-gray-900">Quantity</h3>
                            <div className="flex items-center gap-4">
                                <div className="quantity-selector flex items-center">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="p-3 hover:bg-gray-100 transition-colors"
                                    >
                                        <Minus className="h-4 w-4" />
                                    </button>
                                    <span className="px-4 py-3 font-medium">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                        className="p-3 hover:bg-gray-100 transition-colors"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>
                                <span className="text-sm text-gray-600">
                                    {product.stock} available
                                </span>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-4">
                            <Button
                                variant="primary"
                                size="lg"
                                onClick={handleAddToCart}
                                className="w-full"
                                disabled={!selectedSize || product.stock === 0}
                            >
                                <ShoppingCart className="h-5 w-5 mr-2" />
                                {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                            </Button>

                            <div className="flex gap-3">
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    onClick={handleWishlist}
                                    className="flex-1"
                                >
                                    <Heart className={`h-5 w-5 mr-2 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                                    {isWishlisted ? 'Wishlisted' : 'Wishlist'}
                                </Button>
                                <Button
                                    variant="secondary"
                                    size="lg"
                                    className="flex-1"
                                >
                                    <Share2 className="h-5 w-5 mr-2" />
                                    Share
                                </Button>
                            </div>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-1 gap-4 pt-8 border-t border-gray-200">
                            <div className="flex items-center gap-3">
                                <Truck className="h-5 w-5 text-gray-600" />
                                <span className="text-sm text-gray-600">Free shipping on orders over $50</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <RotateCcw className="h-5 w-5 text-gray-600" />
                                <span className="text-sm text-gray-600">30-day return policy</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Shield className="h-5 w-5 text-gray-600" />
                                <span className="text-sm text-gray-600">2-year warranty</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Details Tabs */}
                <div className="border-t border-gray-200 pt-16">
                    <div className="max-w-4xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Product Details</h3>
                                <ul className="space-y-2 text-gray-600">
                                    <li>• Premium quality materials</li>
                                    <li>• Machine washable</li>
                                    <li>• Comfortable fit</li>
                                    <li>• Durable construction</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Size Guide</h3>
                                <div className="text-sm text-gray-600 space-y-1">
                                    <p>XS: 32-34" chest</p>
                                    <p>S: 34-36" chest</p>
                                    <p>M: 36-38" chest</p>
                                    <p>L: 38-40" chest</p>
                                    <p>XL: 40-42" chest</p>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Care Instructions</h3>
                                <ul className="space-y-2 text-gray-600">
                                    <li>• Machine wash cold</li>
                                    <li>• Tumble dry low</li>
                                    <li>• Do not bleach</li>
                                    <li>• Iron on low heat</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
