"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_middleware_service_1 = require("../services/user.middleware.service");
const marketplace_controller_post_1 = require("../controller/marketplace.controller.post");
const MarketPlaceRouter = express_1.default.Router();
MarketPlaceRouter.post('/product/upload', user_middleware_service_1.userMiddleware, marketplace_controller_post_1.AddProductRequiredController, marketplace_controller_post_1.AddProductController);
MarketPlaceRouter.get('/product/get/:productId', user_middleware_service_1.userMiddleware, marketplace_controller_post_1.GetProductByIdRequiredController, marketplace_controller_post_1.GetProductByIdController);
MarketPlaceRouter.get('/product/all', marketplace_controller_post_1.GetProductsController);
MarketPlaceRouter.get('/product/shop', user_middleware_service_1.userMiddleware, marketplace_controller_post_1.GetProductsByAccountController);
MarketPlaceRouter.put('/product/update/:productId', user_middleware_service_1.userMiddleware, marketplace_controller_post_1.UpdateProductController);
exports.default = MarketPlaceRouter;
