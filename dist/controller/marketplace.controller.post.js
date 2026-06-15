"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetProductsController = exports.UpdateProductController = exports.GetProductsByAccountController = exports.GetProductByIdController = exports.GetProductByIdRequiredController = exports.AddProductController = exports.AddProductRequiredController = void 0;
const isRequired_1 = require("../utils/isRequired");
const marketplace_service_1 = require("../services/marketplace.service");
const marketplace_service_2 = require("../services/marketplace.service");
const helpers_1 = require("../helpers");
const AddProductRequiredController = async (req, res, next) => {
    const data = {
        name: req?.body?.name,
        category: req?.body.category,
        description: req?.body.description,
        images: req?.body?.images,
        price: req?.body?.price,
    };
    if (!(0, isRequired_1.isRequired)(data, res))
        return;
    return next();
};
exports.AddProductRequiredController = AddProductRequiredController;
const AddProductController = async (req, res) => {
    const data = {
        ...req.body
    };
    const product = await (0, marketplace_service_1.addProductService)(data, req);
    if (!product)
        return (0, helpers_1.errorMessage)(400, "Could not add product", null)(res);
    if (product)
        return (0, helpers_1.successMessage)(200, "Product Added", product)(res);
};
exports.AddProductController = AddProductController;
const GetProductByIdRequiredController = async (req, res, next) => {
    const data = {
        productId: req.params.productId
    };
    if (!(0, isRequired_1.isRequired)(data, res))
        return;
    return next();
};
exports.GetProductByIdRequiredController = GetProductByIdRequiredController;
const GetProductByIdController = async (req, res) => {
    const productId = req.params.productId;
    const product = await (0, marketplace_service_2.getProductByIdService)(productId);
    if (product)
        return (0, helpers_1.successMessage)(200, "Product", product)(res);
    if (!product)
        return (0, helpers_1.errorMessage)(400, "Could not get product", null)(res);
};
exports.GetProductByIdController = GetProductByIdController;
const GetProductsByAccountController = async (req, res) => {
    const products = await (0, marketplace_service_1.getProductsByAccountService)(req);
    if (products)
        return (0, helpers_1.successMessage)(200, "My Products", products)(res);
    if (!products)
        return (0, helpers_1.errorMessage)(400, "Could not fetch products", null)(res);
};
exports.GetProductsByAccountController = GetProductsByAccountController;
const UpdateProductController = async (req, res) => {
    const data = {
        ...req.body
    };
    const editProduct = await (0, marketplace_service_1.updateProductService)(req, data);
    if (editProduct)
        return (0, helpers_1.successMessage)(200, "Updated Succesfully", editProduct)(res);
    if (!editProduct)
        return (0, helpers_1.errorMessage)(400, "Could not update product", null)(res);
};
exports.UpdateProductController = UpdateProductController;
const GetProductsController = async (req, res) => {
    const products = await (0, marketplace_service_1.getProductsService)();
    if (products)
        return (0, helpers_1.successMessage)(200, 'Products', products)(res);
    if (!products)
        return (0, helpers_1.errorMessage)(400, "Could not fetch products", null)(res);
};
exports.GetProductsController = GetProductsController;
