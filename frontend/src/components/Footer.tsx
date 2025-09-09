import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin, CreditCard, Truck, Shield, RotateCcw } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    
                    {/* Company Info */}
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-2xl font-light tracking-widest text-white mb-4">
                                STORYEL
                            </h3>
                            <p className="text-gray-300 text-sm leading-relaxed">
                                Discover our curated selection of fashion-forward pieces that blend style, comfort, and quality. 
                                Your journey to effortless elegance starts here.
                            </p>
                        </div>
                        
                        {/* Social Media */}
                        <div>
                            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Follow Us</h4>
                            <div className="flex space-x-4">
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    <Instagram className="w-5 h-5" />
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    <Facebook className="w-5 h-5" />
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    <Twitter className="w-5 h-5" />
                                </a>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                                    <Youtube className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-6">
                        <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Shop</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link to="/products/women" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Women
                                </Link>
                            </li>
                            <li>
                                <Link to="/products/men" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Men
                                </Link>
                            </li>
                            <li>
                                <Link to="/products/kids" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Kids
                                </Link>
                            </li>
                            <li>
                                <Link to="/products" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    All Products
                                </Link>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    New Arrivals
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Sale
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div className="space-y-6">
                        <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Customer Service</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Size Guide
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Shipping Info
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Returns & Exchanges
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    FAQ
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Track Your Order
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Company Info */}
                    <div className="space-y-6">
                        <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Company</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    About Us
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Careers
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Press
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Sustainability
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200 text-sm">
                                    Terms of Service
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Newsletter Signup */}
                <div className="mt-16 pt-8 border-t border-gray-800">
                    <div className="max-w-md mx-auto text-center">
                        <h4 className="text-lg font-semibold text-white mb-2">Stay in the Loop</h4>
                        <p className="text-gray-300 text-sm mb-6">
                            Subscribe to our newsletter for exclusive offers, style tips, and new arrivals.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-white transition-colors duration-200"
                            />
                            <button className="px-6 py-3 bg-white text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-colors duration-200">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Trust Badges */}
            <div className="bg-gray-800 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        <div className="flex items-center justify-center space-x-3 text-gray-300">
                            <Truck className="w-6 h-6" />
                            <div>
                                <div className="text-sm font-medium">Free Shipping</div>
                                <div className="text-xs">On orders over $100</div>
                            </div>
                        </div>
                        <div className="flex items-center justify-center space-x-3 text-gray-300">
                            <RotateCcw className="w-6 h-6" />
                            <div>
                                <div className="text-sm font-medium">Easy Returns</div>
                                <div className="text-xs">30-day return policy</div>
                            </div>
                        </div>
                        <div className="flex items-center justify-center space-x-3 text-gray-300">
                            <Shield className="w-6 h-6" />
                            <div>
                                <div className="text-sm font-medium">Secure Payment</div>
                                <div className="text-xs">100% secure checkout</div>
                            </div>
                        </div>
                        <div className="flex items-center justify-center space-x-3 text-gray-300">
                            <CreditCard className="w-6 h-6" />
                            <div>
                                <div className="text-sm font-medium">Multiple Payment</div>
                                <div className="text-xs">All major cards accepted</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Contact Info */}
            <div className="bg-gray-800 py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-gray-300">
                            <div className="flex items-center space-x-2">
                                <Mail className="w-4 h-4" />
                                <span>support@storyel.com</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Phone className="w-4 h-4" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4" />
                                <span>New York, NY</span>
                            </div>
                        </div>
                        <div className="text-sm text-gray-400">
                            © 2024 STORYEL. All rights reserved.
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
