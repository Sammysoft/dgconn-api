"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProductService = exports.getProductsByAccountService = exports.getProductByIdService = exports.getProductsService = exports.addProductService = void 0;
const productModel_1 = require("../models/productModel");
const addProductService = async (data, req) => {
    try {
        const product = new productModel_1.ProductModel({ ...data });
        product.account = req.user;
        await product.save();
        return product;
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.addProductService = addProductService;
const getProductsService = async (query = {}) => {
    try {
        const product = await productModel_1.ProductModel.find();
        return product;
    }
    catch (error) {
        return false;
        console.log(error);
    }
};
exports.getProductsService = getProductsService;
const getProductByIdService = async (productId) => {
    try {
        const product = await productModel_1.ProductModel.findById(productId);
        return product;
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.getProductByIdService = getProductByIdService;
const getProductsByAccountService = async (req) => {
    try {
        const products = await productModel_1.ProductModel.find({ account: req.user });
        return products;
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.getProductsByAccountService = getProductsByAccountService;
const updateProductService = async (req, data) => {
    try {
        const editProduct = productModel_1.ProductModel.findByIdAndUpdate(req.params.productId, { ...data }, { new: true });
        return editProduct;
    }
    catch (error) {
        console.log(error);
        return false;
    }
};
exports.updateProductService = updateProductService;
