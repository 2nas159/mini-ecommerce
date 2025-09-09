import { Link, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
    label: string;
    path?: string;
}

interface BreadcrumbProps {
    items?: BreadcrumbItem[];
    className?: string;
}

const Breadcrumb = ({ items, className = "" }: BreadcrumbProps) => {
    const location = useLocation();
    
    // Generate breadcrumbs from current path if no items provided
    const generateBreadcrumbs = (): BreadcrumbItem[] => {
        const pathSegments = location.pathname.split('/').filter(segment => segment !== '');
        const breadcrumbs: BreadcrumbItem[] = [
            { label: 'Home', path: '/' }
        ];

        let currentPath = '';
        
        pathSegments.forEach((segment, index) => {
            currentPath += `/${segment}`;
            
            // Convert segment to readable label
            let label = segment;
            
            // Handle specific route mappings
            switch (segment) {
                case 'products':
                    label = 'Products';
                    break;
                case 'men':
                    label = 'Men';
                    break;
                case 'women':
                    label = 'Women';
                    break;
                case 'kids':
                    label = 'Kids';
                    break;
                case 't-shirts':
                    label = 'T-Shirts';
                    break;
                case 'shirts':
                    label = 'Shirts';
                    break;
                case 'jeans':
                    label = 'Jeans';
                    break;
                case 'shoes':
                    label = 'Shoes';
                    break;
                case 'dresses':
                    label = 'Dresses';
                    break;
                case 'tops':
                    label = 'Tops';
                    break;
                case 'skirts':
                    label = 'Skirts';
                    break;
                case 'admin':
                    label = 'Admin';
                    break;
                case 'login':
                    label = 'Login';
                    break;
                case 'register':
                    label = 'Register';
                    break;
                default:
                    // Handle product IDs (MongoDB ObjectId pattern)
                    if (/^[0-9a-fA-F]{24}$/.test(segment)) {
                        label = 'Product Details';
                    } else {
                        // Capitalize first letter and replace hyphens with spaces
                        label = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
                    }
            }
            
            // Don't add path for the last segment (current page)
            const isLast = index === pathSegments.length - 1;
            breadcrumbs.push({
                label,
                path: isLast ? undefined : currentPath
            });
        });

        return breadcrumbs;
    };

    const breadcrumbItems = items || generateBreadcrumbs();

    return (
        <nav className={`flex items-center space-x-2 text-sm text-gray-600 ${className}`} aria-label="Breadcrumb">
            {breadcrumbItems.map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                    {index === 0 && (
                        <Home className="h-4 w-4" />
                    )}
                    
                    {item.path ? (
                        <Link 
                            to={item.path}
                            className="hover:text-black transition-colors duration-200 font-medium"
                        >
                            {item.label}
                        </Link>
                    ) : (
                        <span className="text-black font-medium" aria-current="page">
                            {item.label}
                        </span>
                    )}
                    
                    {index < breadcrumbItems.length - 1 && (
                        <ChevronRight className="h-4 w-4 text-gray-400" />
                    )}
                </div>
            ))}
        </nav>
    );
};

export default Breadcrumb;
