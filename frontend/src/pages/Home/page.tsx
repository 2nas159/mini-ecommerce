
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const Home = () => {
    return (
        <>
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <div className="flex items-center justify-center mb-6">
                        <Sparkles className="h-8 w-8 text-black mr-3" />
                        <span className="text-sm font-medium text-gray-600 uppercase tracking-wider">
                            New Collection
                        </span>
                    </div>
                    
                    <h1 className="hero-title">
                        Discover Your Style
                    </h1>
                    
                    <p className="hero-subtitle">
                        Curated fashion pieces that define your unique personality. 
                        From timeless classics to contemporary trends.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button 
                            variant="primary" 
                            size="lg"
                            className="group"
                        >
                            Shop Now
                            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        
                        <Button 
                            variant="secondary" 
                            size="lg"
                            asChild
                        >
                            <Link to="/products">
                                View Collection
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Category Showcase */}
            <section className="category-showcase">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4 font-playfair">
                            Shop by Category
                        </h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Explore our carefully curated collections designed for every style and occasion
                        </p>
                    </div>

                    <div className="category-grid">
                        {/* Men's Category */}
                        <Link to="/products/men" className="category-card group">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100"></div>
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                            <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2 font-playfair">
                                    Men's Collection
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    Sophisticated styles for the modern gentleman
                                </p>
                                <span className="text-sm font-medium text-gray-700 group-hover:text-black transition-colors">
                                    Shop Men →
                                </span>
                            </div>
                        </Link>

                        {/* Women's Category */}
                        <Link to="/products/women" className="category-card group">
                            <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-pink-100"></div>
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                            <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2 font-playfair">
                                    Women's Collection
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    Elegant pieces that celebrate your femininity
                                </p>
                                <span className="text-sm font-medium text-gray-700 group-hover:text-black transition-colors">
                                    Shop Women →
                                </span>
                            </div>
                        </Link>

                        {/* Kids' Category */}
                        <Link to="/products/kids" className="category-card group">
                            <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-green-100"></div>
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
                            <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                                <h3 className="text-2xl font-bold text-gray-900 mb-2 font-playfair">
                                    Kids' Collection
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    Fun and comfortable styles for little ones
                                </p>
                                <span className="text-sm font-medium text-gray-700 group-hover:text-black transition-colors">
                                    Shop Kids →
                                </span>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-white text-2xl">🚚</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Free Shipping</h3>
                            <p className="text-gray-600">Free shipping on orders over $50</p>
                        </div>
                        
                        <div className="text-center">
                            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-white text-2xl">↩️</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Easy Returns</h3>
                            <p className="text-gray-600">30-day return policy for your peace of mind</p>
                        </div>
                        
                        <div className="text-center">
                            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-white text-2xl">💎</span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Premium Quality</h3>
                            <p className="text-gray-600">Carefully selected materials and craftsmanship</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Home