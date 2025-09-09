import mongoose, { Document, Schema } from "mongoose";

export interface Product extends Document {
    title: string;
    description: string;
    rating: number;
    reviews: number;
    images: string[];
    price: number;
    category: "Men" | "Women" | "Kids";
    subCategory: "T-Shirts" | "Shirts" | "Jeans" | "Trousers" | "Dresses" | "Shoes" | "Accessories" | "Skirts" | "Hats" | "Gloves" | "Scarves" | "Belts" | "Wallets" | "Sunglasses" | "Watches" | "Bags" | "Backpacks" | "Sneakers" | "Boots" | "Sandals" | "Slippers" | "Heels" | "Moccasins" | "Loafers" | "Oxfords" | "Derby Shoes" | "Espadrilles";
    stock: number;
    createdAt: Date;
    updatedAt: Date;
}

const productSchema = new Schema<Product>({
    title: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    rating: { type: Number, required: true, default: 0, min: 0, max: 5 },
    reviews: { type: Number, required: true, default: 0, min: 0 },
    images: { type: [String], required: true, validate: [(array: string[]) => array.length > 0, 'At least one image is required'] },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, enum: ["Men", "Women", "Kids"] },
    subCategory: { type: String, required: true, enum: ["T-Shirts", "Shirts", "Jeans", "Trousers", "Dresses", "Shoes", "Accessories", "Skirts", "Hats", "Gloves", "Scarves", "Belts", "Wallets", "Sunglasses", "Watches", "Bags", "Backpacks", "Sneakers", "Boots", "Sandals", "Slippers", "Heels", "Moccasins", "Loafers", "Oxfords", "Derby Shoes", "Espadrilles"] },
    stock: { type: Number, required: true, default: 0, min: 0 },
}, {
    timestamps: true
});

export const productModel = mongoose.model<Product>("Product", productSchema);