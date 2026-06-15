import { IProduct, ProductModel } from "../models/productModel";



export const addProductService = async (data: IProduct, req: any) => {
    try {
        const product = new ProductModel({ ...data });
        product.account = req.user;
        await product.save();
        return product;
    } catch (error) {
        console.log(error);
        return false
    }
}

export const getProductsService = async (query = {}) => {
    try {
        const product = await ProductModel.find();
        return product;
    } catch (error) {
        return false
        console.log(error)
    }
}

export const getProductByIdService = async (productId: string) => {
    try {
        const product = await ProductModel.findById(productId);
        return product;
    } catch (error) {
        console.log(error);
        return false
    }
}

export const getProductsByAccountService = async (req: any) => {
    try {
        const products = await ProductModel.find({ account: req.user });

        return products
    } catch (error) {
        console.log(error);
        return false
    }
}

export const updateProductService = async (req: any, data: any) => {
    try {
        const editProduct = ProductModel.findByIdAndUpdate(req.params.productId, { ...data }, { new: true });

        return editProduct;
    } catch (error) {
        console.log(error);
        return false
    }
}