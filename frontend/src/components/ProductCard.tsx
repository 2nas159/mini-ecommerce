import { Button } from "./ui/button"
import { Heart, ShoppingCart, Star } from "lucide-react"
import { Link } from "react-router-dom"

interface ProductCardProps {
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
}

function ProductCard({
    _id,
    title,
    description,
    price,
    rating,
    reviews,
    images,
    category,
    subCategory,
    stock
}: ProductCardProps) {

    return (
        <div className="product-card group">
            {/* Image Container */}
            <Link to={`/product/${_id}`} className="block">
                <div className="product-image relative">
                    <img
                        src={images[0] || '/placeholder-image.jpg'}
                        alt={title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    />

                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />

                    {/* Category Badge */}
                    <div className="absolute top-3 left-3">
                        <span className="bg-black text-white text-xs px-3 py-1 rounded-full font-medium tracking-wide">
                            {subCategory}
                        </span>
                    </div>

                    {/* Wishlist Button */}
                    <Button
                        variant="ghost"
                        size="sm"
                        className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm hover:bg-white opacity-0 group-hover:opacity-100 transition-all duration-300 p-2.5 rounded-full shadow-sm"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            // TODO: Handle wishlist
                        }}
                    >
                        <Heart className="h-4 w-4" />
                    </Button>
                </div>
            </Link>

            {/* Content */}
            <div className="product-info">
                <div className="space-y-3">
                    {/* Category & Rating */}
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500 uppercase tracking-wider font-medium">{category}</span>
                        <div className="flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                            <span className="text-sm text-gray-600 font-medium">{rating}</span>
                            <span className="text-xs text-gray-400">({reviews})</span>
                        </div>
                    </div>

                    {/* Product Name */}
                    <Link to={`/product/${_id}`}>
                        <h3 className="product-title line-clamp-2 group-hover:text-gray-700 transition-colors hover:text-black">
                            {title}
                        </h3>
                    </Link>

                    {/* Description */}
                    <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                        {description}
                    </p>

                    {/* Price */}
                    <div className="flex items-center gap-2 pt-1">
                        <span className="product-price">${price}</span>
                        <span className="text-xs text-gray-400">Stock: {stock}</span>
                    </div>
                </div>
            </div>

            {/* Add to Cart Button */}
            <div className="px-4 pb-4">
                <Button 
                    variant="primary" 
                    className="w-full"
                    size="md"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        // TODO: Handle add to cart
                    }}
                >
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                </Button>
            </div>
        </div>
    )
}

export default ProductCard