import { Product, productModel } from "../models/Product";


export const createProduct = async (product: Product) => {
    return await productModel.create(product);
}

export const getAllProducts = async () => {
    return await productModel.find();
}

export const getProductById = async (id: string) => {
    return await productModel.findById(id);
}

export const updateProduct = async (product: Product) => {
    const { id, ...updateData } = product;
    return await productModel.findByIdAndUpdate(id, updateData, { new: true });
}

export const deleteProduct = async (id: string) => {
    return await productModel.findByIdAndDelete(id);
}