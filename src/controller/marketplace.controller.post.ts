import { NextFunction } from "express";
import { isRequired } from "../utils/isRequired";
import { addProductService, getProductsByAccountService, getProductsService, updateProductService } from "../services/marketplace.service";
import { IProduct } from "../models/productModel";
import { getProductByIdService } from "../services/marketplace.service";
import { errorMessage, successMessage } from "../helpers";



export const AddProductRequiredController = async (req: any, res: any, next: NextFunction) => {
    const data = {
        name: req?.body?.name,
        category: req?.body.category,
        description: req?.body.description,
        images: req?.body?.images,
        price: req?.body?.price,
    }

    if (!isRequired(data, res)) return;
    return next()
}

export const AddProductController = async (req: Request, res: any) => {
    const data = {
        ...req.body
    }
    const product = await addProductService(data as IProduct, req);
    if (!product) return errorMessage(400, "Could not add product", null)(res);
    if (product) return successMessage(200, "Product Added", product)(res)
}


export const GetProductByIdRequiredController = async (req: any, res: any, next: NextFunction) => {
    const data = {
        productId: req.params.productId
    }

    if (!isRequired(data, res)) return;
    return next()
}

export const GetProductByIdController = async (req: any, res: any) => {
    const productId = req.params.productId
    const product = await getProductByIdService(productId);
    if (product) return successMessage(200, "Product", product)(res);
    if (!product) return errorMessage(400, "Could not get product", null)(res)
}

export const GetProductsByAccountController = async (req: any, res: any) => {
    const products = await getProductsByAccountService(req);
    if (products) return successMessage(200, "My Products", products)(res);
    if (!products) return errorMessage(400, "Could not fetch products", null)(res)
}


export const UpdateProductController = async (req: any, res: any) => {
    const data = {
        ...req.body
    }
    const editProduct = await updateProductService(req, data);
    if (editProduct) return successMessage(200, "Updated Succesfully", editProduct)(res);
    if (!editProduct) return errorMessage(400, "Could not update product", null)(res)
}

export const GetProductsController = async (req: any, res: any) => {
    const products = await getProductsService();
    if (products) return successMessage(200, 'Products', products)(res);
    if (!products) return errorMessage(400, "Could not fetch products", null)(res)
}
