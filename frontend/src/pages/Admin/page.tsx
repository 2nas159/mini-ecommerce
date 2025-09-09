import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import Breadcrumb from '../../components/Breadcrumb';
import { LogOut, Plus, Package } from 'lucide-react';

const Admin = () => {
    const { user, logout } = useAuth();
    const [isCreating, setIsCreating] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        images: '',
        price: '',
        category: '',
        subCategory: '',
        stock: ''
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSelectChange = (name: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        try {
            const response = await fetch(`${(import.meta as any).env.VITE_API_URL}/products/create`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...formData,
                    images: formData.images.split(',').map(img => img.trim()).filter(img => img),
                    price: Number(formData.price),
                    stock: Number(formData.stock)
                }),
            });

            if (response.ok) {
                alert('Product created successfully!');
                setFormData({
                    title: '',
                    description: '',
                    images: '',
                    price: '',
                    category: '',
                    subCategory: '',
                    stock: ''
                });
                setIsCreating(false);
            } else {
                const error = await response.json();
                alert(`Error: ${error.error || 'Failed to create product'}`);
            }
        } catch (error) {
            console.error('Error creating product:', error);
            alert('Failed to create product');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-6 py-12">
                {/* Breadcrumb */}
                <Breadcrumb className="mb-8" />
                
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
                        <p className="text-gray-600">Welcome back, {user?.firstName}!</p>
                    </div>
                    <Button onClick={logout} variant="outline" className="flex items-center gap-2">
                        <LogOut className="h-4 w-4" />
                        Logout
                    </Button>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-lg shadow-sm border">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <Package className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Products</h3>
                                <p className="text-sm text-gray-600">Manage inventory</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg shadow-sm border">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-100 rounded-lg">
                                <Plus className="h-6 w-6 text-green-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Add Product</h3>
                                <p className="text-sm text-gray-600">Create new items</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white p-6 rounded-lg shadow-sm border">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <Package className="h-6 w-6 text-purple-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Orders</h3>
                                <p className="text-sm text-gray-600">View orders</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Create Product Form */}
                {isCreating && (
                    <div className="bg-white p-6 rounded-lg shadow-sm border">
                        <h2 className="text-xl font-semibold mb-4">Create New Product</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Product Title
                                    </label>
                                    <Input
                                        name="title"
                                        value={formData.title}
                                        onChange={handleInputChange}
                                        placeholder="Enter product title"
                                        required
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Price
                                    </label>
                                    <Input
                                        name="price"
                                        type="number"
                                        value={formData.price}
                                        onChange={handleInputChange}
                                        placeholder="0.00"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Description
                                </label>
                                <Input
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="Enter product description"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Images (comma-separated URLs)
                                </label>
                                <Input
                                    name="images"
                                    value={formData.images}
                                    onChange={handleInputChange}
                                    placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Category
                                    </label>
                                    <Select value={formData.category} onValueChange={(value) => handleSelectChange('category', value)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Men">Men</SelectItem>
                                            <SelectItem value="Women">Women</SelectItem>
                                            <SelectItem value="Kids">Kids</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Sub Category
                                    </label>
                                    <Select value={formData.subCategory} onValueChange={(value) => handleSelectChange('subCategory', value)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select sub category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="T-Shirts">T-Shirts</SelectItem>
                                            <SelectItem value="Shirts">Shirts</SelectItem>
                                            <SelectItem value="Jeans">Jeans</SelectItem>
                                            <SelectItem value="Shoes">Shoes</SelectItem>
                                            <SelectItem value="Accessories">Accessories</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Stock
                                    </label>
                                    <Input
                                        name="stock"
                                        type="number"
                                        value={formData.stock}
                                        onChange={handleInputChange}
                                        placeholder="0"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <Button type="submit" className="flex-1">
                                    Create Product
                                </Button>
                                <Button 
                                    type="button" 
                                    variant="outline" 
                                    onClick={() => setIsCreating(false)}
                                >
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Toggle Create Form */}
                {!isCreating && (
                    <div className="text-center">
                        <Button onClick={() => setIsCreating(true)} className="flex items-center gap-2">
                            <Plus className="h-4 w-4" />
                            Create New Product
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Admin;
