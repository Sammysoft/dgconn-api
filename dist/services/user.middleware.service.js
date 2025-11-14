"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userMiddleware = void 0;
const middleware_service_1 = require("./middleware.service");
const userMiddleware = async (req, res, next) => {
    let header = req.headers.authorization;
    let jwtVerifier = await (0, middleware_service_1.authMiddlewareService)(header, res);
    if (!jwtVerifier)
        return;
    req.user = jwtVerifier.id;
    req.role = jwtVerifier.role;
    return next();
};
exports.userMiddleware = userMiddleware;
