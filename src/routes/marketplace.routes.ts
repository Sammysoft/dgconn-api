import Express from "express";
import { userMiddleware } from "../services/user.middleware.service";
import { AddProductController, AddProductRequiredController, GetProductByIdController, GetProductByIdRequiredController, GetProductsByAccountController, GetProductsController, UpdateProductController } from "../controller/marketplace.controller.post";

const MarketPlaceRouter = Express.Router();

MarketPlaceRouter.post('/product/upload',
    userMiddleware,
    AddProductRequiredController,
    AddProductController
);

MarketPlaceRouter.get('/product/get/:productId',
    userMiddleware,
    GetProductByIdRequiredController, GetProductByIdController
)

MarketPlaceRouter.get('/product/all', GetProductsController)

MarketPlaceRouter.get('/product/shop',
    userMiddleware,
    GetProductsByAccountController
)

MarketPlaceRouter.put('/product/update/:productId', userMiddleware, UpdateProductController)

export default MarketPlaceRouter;