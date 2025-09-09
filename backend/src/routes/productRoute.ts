import express from "express";
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from "../services/ProductService";
import { Product } from "../models/Product";

const router = express.Router();

// Get all products
router.get("/", async (req, res) => {
    try {
        const products = await getAllProducts();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch products" });
    }
});

// Get single product by ID
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const product = await getProductById(id);
        
        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }
        
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch product" });
    }
});

// Create new product
router.post("/create", async (req, res) => {
    try {
        const { 
            title, 
            description, 
            images, 
            price, 
            category, 
            subCategory, 
            stock 
        } = req.body;

        // Validate required fields
        if (!title || !description || !images || !price || !category || !subCategory) {
            return res.status(400).json({ 
                error: "Missing required fields: title, description, images, price, category, subCategory" 
            });
        }

        // Validate images array
        if (!Array.isArray(images) || images.length === 0) {
            return res.status(400).json({ 
                error: "Images must be a non-empty array" 
            });
        }

        const productData: Partial<Product> = {
            title,
            description,
            images,
            price: Number(price),
            category,
            subCategory,
            stock: Number(stock) || 0,
            rating: 0,
            reviews: 0
        };

        const result = await createProduct(productData as Product);
        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ error: "Failed to create product" });
    }
});

// Update product
router.put("/update/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        // Remove undefined values
        const filteredData = Object.fromEntries(
            Object.entries(updateData).filter(([_, value]) => value !== undefined)
        );

        const result = await updateProduct({ id, ...filteredData } as Product);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: "Failed to update product" });
    }
});

// Delete product
router.delete("/delete/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const result = await deleteProduct(id);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ error: "Failed to delete product" });
    }
});

export default router;