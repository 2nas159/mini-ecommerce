import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import Breadcrumb from "../../components/Breadcrumb";

const Register = () => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: ""
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ""
            }));
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = "First name is required";
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = "Last name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setIsLoading(true);
        
        try {
            const response = await fetch(`${(import.meta as any).env.VITE_API_URL}/user/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                    password: formData.password,
                }),
            });

            if (response.ok) {
                // The backend returns the JWT token directly as a string
                const token = await response.text();
                
                // Use auth hook to store user data
                const user = {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email
                };
                
                login(token, user);
                
                console.log("Registration successful");
                // Navigate to home page after successful registration
                navigate("/", { replace: true });
            } else {
                // Handle registration error - get error message from response
                try {
                    const errorData = await response.json();
                    setErrors({ email: errorData.error || errorData.message || "Registration failed" });
                } catch {
                    // If response is not JSON, get as text
                    const errorText = await response.text();
                    setErrors({ email: errorText || "Registration failed" });
                }
            }
        } catch (error) {
            console.error("Registration failed:", error);
            setErrors({ email: "Network error. Please try again." });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                {/* Breadcrumb */}
                <Breadcrumb className="mb-8" />
                
                {/* Back to Home Link */}
                <div className="mb-8">
                    <Link
                        to="/"
                        className="inline-flex items-center text-gray-500 hover:text-gray-700 transition-colors text-sm"
                    >
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Home
                    </Link>
                </div>

                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-2xl font-semibold text-gray-900 mb-2">Create Account</h1>
                    <p className="text-gray-500 text-sm">
                        Join STORYEL for a better shopping experience
                    </p>
                </div>

                {/* Registration Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name Fields */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Input
                                type="text"
                                name="firstName"
                                placeholder="First Name"
                                value={formData.firstName}
                                onChange={handleInputChange}
                                className={`h-12 border-gray-200 rounded-xl focus:border-gray-400 focus:ring-0 ${
                                    errors.firstName ? 'border-red-300' : ''
                                }`}
                            />
                            {errors.firstName && (
                                <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
                            )}
                        </div>

                        <div>
                            <Input
                                type="text"
                                name="lastName"
                                placeholder="Last Name"
                                value={formData.lastName}
                                onChange={handleInputChange}
                                className={`h-12 border-gray-200 rounded-xl focus:border-gray-400 focus:ring-0 ${
                                    errors.lastName ? 'border-red-300' : ''
                                }`}
                            />
                            {errors.lastName && (
                                <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                            )}
                        </div>
                    </div>

                    {/* Email Field */}
                    <div>
                        <Input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleInputChange}
                            className={`h-12 border-gray-200 rounded-xl focus:border-gray-400 focus:ring-0 ${
                                errors.email ? 'border-red-300' : ''
                            }`}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                        )}
                    </div>

                    {/* Password Field */}
                    <div>
                        <div className="relative">
                            <Input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleInputChange}
                                className={`h-12 pr-12 border-gray-200 rounded-xl focus:border-gray-400 focus:ring-0 ${
                                    errors.password ? 'border-red-300' : ''
                                }`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                        )}
                    </div>

                    {/* Terms */}
                    <div className="flex items-start space-x-3">
                        <input
                            type="checkbox"
                            id="terms"
                            className="mt-1 h-4 w-4 text-gray-600 border-gray-300 rounded focus:ring-gray-500"
                        />
                        <label htmlFor="terms" className="text-xs text-gray-500 leading-relaxed">
                            I agree to the{" "}
                            <a href="#" className="text-gray-700 hover:text-gray-900 underline">
                                Terms of Service
                            </a>{" "}
                            and{" "}
                            <a href="#" className="text-gray-700 hover:text-gray-900 underline">
                                Privacy Policy
                            </a>
                        </label>
                    </div>

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-xl transition-colors duration-200"
                    >
                        {isLoading ? (
                            <div className="flex items-center">
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                                Creating Account...
                            </div>
                        ) : (
                            "Create Account"
                        )}
                    </Button>
                </form>

                {/* Login Link */}
                <div className="mt-6 text-center">
                    <p className="text-sm text-gray-500">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
                        >
                            Sign In
                        </Link>
                    </p>
                </div>

                {/* Benefits */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                    <p className="text-xs text-gray-400 text-center leading-relaxed">
                        Get access to exclusive deals, order tracking, and personalized recommendations
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;