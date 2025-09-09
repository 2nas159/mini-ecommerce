import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "./ui/navigation-menu";
import { Search, ShoppingBag, User, Menu, X, Heart } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const { user, isAuthenticated, logout } = useAuth();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const toggleSearch = () => {
        setIsSearchOpen(!isSearchOpen);
        if (!isSearchOpen) {
            setTimeout(() => {
                const searchInput = document.getElementById('search-input');
                if (searchInput) searchInput.focus();
            }, 100);
        }
    };

    const handleLogout = () => {
        logout();
        setIsMenuOpen(false);
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            console.log('Searching for:', searchQuery);
            setIsSearchOpen(false);
            setSearchQuery("");
        }
    };

    // Handle Escape key to close search modal
    useEffect(() => {
        const handleEscapeKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && isSearchOpen) {
                setIsSearchOpen(false);
            }
        };

        if (isSearchOpen) {
            document.addEventListener('keydown', handleEscapeKey);
            // Prevent body scroll when search is open
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.removeEventListener('keydown', handleEscapeKey);
            document.body.style.overflow = 'unset';
        };
    }, [isSearchOpen]);

    return (
        <>
            {/* Main Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        
                        {/* Left Section - Logo */}
                        <div className="flex items-center">
                            <Link to="/" className="flex items-center">
                                <h1 className="text-2xl font-light tracking-widest text-gray-900 hover:text-gray-700 transition-colors duration-200">
                                    STORYEL
                                </h1>
                            </Link>
                        </div>

                        {/* Center Section - Navigation with Dropdowns */}
                        <div className="hidden lg:flex items-center">
                            <NavigationMenu>
                                <NavigationMenuList className="flex space-x-8">
                                    {/* Women Dropdown */}
                                    <NavigationMenuItem>
                                        <NavigationMenuTrigger className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200 bg-transparent hover:bg-transparent data-[state=open]:bg-transparent">
                                            WOMEN
                                        </NavigationMenuTrigger>
                                        <NavigationMenuContent>
                                            <div className="grid w-[500px] gap-3 p-6">
                                                <div className="row-span-3">
                                                    <NavigationMenuLink asChild>
                                                        <Link
                                                            to="/products/women"
                                                            className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md hover:bg-gray-50"
                                                        >
                                                            <div className="mb-2 mt-4 text-lg font-medium">
                                                                Women's Collection
                                                            </div>
                                                            <p className="text-sm leading-tight text-muted-foreground">
                                                                Discover elegant and trendy women's fashion
                                                            </p>
                                                        </Link>
                                                    </NavigationMenuLink>
                                                </div>
                                                <div className="grid grid-cols-2 gap-3">
                                                    <Link
                                                        to="/products/women/dresses"
                                                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                    >
                                                        <div className="text-sm font-medium leading-none">Dresses</div>
                                                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                            Elegant and casual dresses
                                                        </p>
                                                    </Link>
                                                    <Link
                                                        to="/products/women/tops"
                                                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                    >
                                                        <div className="text-sm font-medium leading-none">Tops</div>
                                                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                            Stylish blouses and tops
                                                        </p>
                                                    </Link>
                                                    <Link
                                                        to="/products/women/skirts"
                                                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                    >
                                                        <div className="text-sm font-medium leading-none">Skirts</div>
                                                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                            A-line, pencil, and mini skirts
                                                        </p>
                                                    </Link>
                                                    <Link
                                                        to="/products/women/shoes"
                                                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                    >
                                                        <div className="text-sm font-medium leading-none">Shoes</div>
                                                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                            Heels, flats, and boots
                                                        </p>
                                                    </Link>
                                                </div>
                                            </div>
                                        </NavigationMenuContent>
                                    </NavigationMenuItem>

                                    {/* Men Dropdown */}
                                    <NavigationMenuItem>
                                        <NavigationMenuTrigger className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200 bg-transparent hover:bg-transparent data-[state=open]:bg-transparent">
                                            MEN
                                        </NavigationMenuTrigger>
                                        <NavigationMenuContent>
                                            <div className="grid w-[500px] gap-3 p-6">
                                                <div className="row-span-3">
                                                    <NavigationMenuLink asChild>
                                                        <Link
                                                            to="/products/men"
                                                            className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md hover:bg-gray-50"
                                                        >
                                                            <div className="mb-2 mt-4 text-lg font-medium">
                                                                Men's Collection
                                                            </div>
                                                            <p className="text-sm leading-tight text-muted-foreground">
                                                                Explore our complete men's fashion collection
                                                            </p>
                                                        </Link>
                                                    </NavigationMenuLink>
                                                </div>
                                                <div className="grid grid-cols-2 gap-3">
                                                    <Link
                                                        to="/products/men/t-shirts"
                                                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                    >
                                                        <div className="text-sm font-medium leading-none">T-Shirts</div>
                                                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                            Comfortable and stylish t-shirts
                                                        </p>
                                                    </Link>
                                                    <Link
                                                        to="/products/men/shirts"
                                                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                    >
                                                        <div className="text-sm font-medium leading-none">Shirts</div>
                                                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                            Formal and casual shirts
                                                        </p>
                                                    </Link>
                                                    <Link
                                                        to="/products/men/jeans"
                                                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                    >
                                                        <div className="text-sm font-medium leading-none">Jeans</div>
                                                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                            Classic and modern denim
                                                        </p>
                                                    </Link>
                                                    <Link
                                                        to="/products/men/shoes"
                                                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                    >
                                                        <div className="text-sm font-medium leading-none">Shoes</div>
                                                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                            Sneakers, boots, and more
                                                        </p>
                                                    </Link>
                                                </div>
                                            </div>
                                        </NavigationMenuContent>
                                    </NavigationMenuItem>

                                    {/* Kids Dropdown */}
                                    <NavigationMenuItem>
                                        <NavigationMenuTrigger className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200 bg-transparent hover:bg-transparent data-[state=open]:bg-transparent">
                                            KIDS
                                        </NavigationMenuTrigger>
                                        <NavigationMenuContent>
                                            <div className="grid w-[500px] gap-3 p-6">
                                                <div className="row-span-3">
                                                    <NavigationMenuLink asChild>
                                                        <Link
                                                            to="/products/kids"
                                                            className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md hover:bg-gray-50"
                                                        >
                                                            <div className="mb-2 mt-4 text-lg font-medium">
                                                                Kids Collection
                                                            </div>
                                                            <p className="text-sm leading-tight text-muted-foreground">
                                                                Fun and comfortable kids' clothing
                                                            </p>
                                                        </Link>
                                                    </NavigationMenuLink>
                                                </div>
                                                <div className="grid grid-cols-2 gap-3">
                                                    <Link
                                                        to="/products/kids/t-shirts"
                                                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                    >
                                                        <div className="text-sm font-medium leading-none">T-Shirts</div>
                                                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                            Colorful and fun t-shirts
                                                        </p>
                                                    </Link>
                                                    <Link
                                                        to="/products/kids/dresses"
                                                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                    >
                                                        <div className="text-sm font-medium leading-none">Dresses</div>
                                                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                            Cute and comfortable dresses
                                                        </p>
                                                    </Link>
                                                    <Link
                                                        to="/products/kids/jeans"
                                                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                    >
                                                        <div className="text-sm font-medium leading-none">Jeans</div>
                                                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                            Durable and stylish jeans
                                                        </p>
                                                    </Link>
                                                    <Link
                                                        to="/products/kids/shoes"
                                                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                                    >
                                                        <div className="text-sm font-medium leading-none">Shoes</div>
                                                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                                            Sneakers and casual shoes
                                                        </p>
                                                    </Link>
                                                </div>
                                            </div>
                                        </NavigationMenuContent>
                                    </NavigationMenuItem>

                                    {/* Contact Link */}
                                    <NavigationMenuItem>
                                        <NavigationMenuLink className="hover:bg-transparent">
                                            <Link to="/contact" className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200">
                                                CONTACT
                                            </Link>
                                        </NavigationMenuLink>
                                    </NavigationMenuItem>
                                </NavigationMenuList>
                            </NavigationMenu>
                        </div>

                        {/* Right Section - Actions */}
                        <div className="flex items-center space-x-2">
                            {/* Search */}
                            <button 
                                onClick={toggleSearch}
                                className="p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                                aria-label="Search"
                            >
                                <Search className="w-5 h-5" />
                            </button>

                            {/* User Account */}
                            {isAuthenticated ? (
                                <div className="flex items-center space-x-2">
                                    <span className="hidden sm:block text-sm text-gray-600">
                                        Hi, {user?.firstName}
                                    </span>
                                    <Link
                                        to="/admin"
                                        className="p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                                        aria-label="Admin"
                                    >
                                        <User className="w-5 h-5" />
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                                        aria-label="Logout"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                            ) : (
                                <Link
                                    to="/login"
                                    className="p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                                    aria-label="Sign In"
                                >
                                    <User className="w-5 h-5" />
                                </Link>
                            )}

                            {/* Wishlist */}
                            <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200" aria-label="Wishlist">
                                <Heart className="w-5 h-5" />
                            </button>

                            {/* Shopping Cart */}
                            <Link
                                to="/cart"
                                className="p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 relative"
                                aria-label="Shopping Cart"
                            >
                                <ShoppingBag className="w-5 h-5" />
                                <span className="absolute -top-1 -right-1 bg-gray-900 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-medium">
                                    3
                                </span>
                            </Link>

                            {/* Mobile Menu Button */}
                            <button
                                onClick={toggleMenu}
                                className="lg:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors duration-200"
                                aria-label="Menu"
                            >
                                {isMenuOpen ? (
                                    <X className="w-5 h-5" />
                                ) : (
                                    <Menu className="w-5 h-5" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`lg:hidden transition-all duration-300 ease-in-out ${
                    isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                } overflow-hidden`}>
                    <div className="bg-white border-t border-gray-100">
                        <div className="px-4 py-6 space-y-4">
                            <Link
                                to="/products/women"
                                className="block text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                WOMEN
                            </Link>
                            <Link
                                to="/products/men"
                                className="block text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                MEN
                            </Link>
                            <Link
                                to="/products/kids"
                                className="block text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                KIDS
                            </Link>
                            <Link
                                to="/contact"
                                className="block text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                CONTACT
                            </Link>
                            
                            {/* Mobile User Section */}
                            <div className="pt-4 border-t border-gray-100">
                                {isAuthenticated ? (
                                    <div className="space-y-3">
                                        <div className="text-sm text-gray-600">
                                            Welcome, {user?.firstName} {user?.lastName}
                                        </div>
                                        <Link
                                            to="/admin"
                                            className="block text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            Admin Panel
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="block text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
                                        >
                                            Sign Out
                                        </button>
                                    </div>
                                ) : (
                                    <Link
                                        to="/login"
                                        className="block text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        Sign In
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Floating Search Overlay */}
            <div className={`fixed inset-0 z-50 transition-all duration-300 ease-in-out ${
                isSearchOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
            }`}>
                {/* Beautiful Backdrop */}
                <div 
                    className="absolute inset-0 bg-black/20 backdrop-blur-sm cursor-pointer"
                    onClick={toggleSearch}
                />
                
                {/* Search Container */}
                <div className="relative flex items-center justify-center min-h-screen px-4 pointer-events-none">
                    <div 
                        className="w-full max-w-2xl pointer-events-auto"
                        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on search content
                    >
                        <form onSubmit={handleSearchSubmit} className="relative">
                            <div className="relative">
                                <input
                                    id="search-input"
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search for products, brands, and more..."
                                    className="w-full px-6 py-4 text-lg bg-white rounded-full shadow-lg border-0 focus:ring-0 focus:outline-none placeholder-gray-400"
                                />
                                <button
                                    type="submit"
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                                >
                                    <Search className="w-5 h-5" />
                                </button>
                            </div>
                        </form>
                        
                        {/* Search Suggestions */}
                        <div className="mt-4 bg-white rounded-2xl shadow-lg p-6">
                            <div className="text-sm text-gray-500 mb-3">Popular searches</div>
                            <div className="space-y-2">
                                <button 
                                    className="block w-full text-left text-gray-700 hover:text-gray-900 transition-colors duration-200"
                                    onClick={() => {
                                        setSearchQuery("New arrivals");
                                        setIsSearchOpen(false);
                                    }}
                                >
                                    New arrivals
                                </button>
                                <button 
                                    className="block w-full text-left text-gray-700 hover:text-gray-900 transition-colors duration-200"
                                    onClick={() => {
                                        setSearchQuery("Summer collection");
                                        setIsSearchOpen(false);
                                    }}
                                >
                                    Summer collection
                                </button>
                                <button 
                                    className="block w-full text-left text-gray-700 hover:text-gray-900 transition-colors duration-200"
                                    onClick={() => {
                                        setSearchQuery("Sale items");
                                        setIsSearchOpen(false);
                                    }}
                                >
                                    Sale items
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Spacer for fixed navbar */}
            <div className="h-16" />
        </>
    );
}

export default Navbar;