"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const cors_1 = __importDefault(require("cors"));
const winston_1 = __importDefault(require("winston"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const dbConfig_1 = __importDefault(require("./utils/dbConfig"));
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const employer_routes_1 = __importDefault(require("./routes/employer.routes"));
const employee_routes_1 = __importDefault(require("./routes/employee.routes"));
const marketplace_routes_1 = __importDefault(require("./routes/marketplace.routes"));
const app = (0, express_1.default)();
const port = process.env.PORT || 1000;
const corsOptions = {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
};
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cors_1.default)(corsOptions));
app.use(body_parser_1.default.urlencoded({ extended: true }));
app.use((0, helmet_1.default)());
app.use(helmet_1.default.crossOriginEmbedderPolicy({ policy: "credentialless" }));
app.use((0, helmet_1.default)({
    crossOriginEmbedderPolicy: false,
    originAgentCluster: true
}));
app.use(helmet_1.default.contentSecurityPolicy({
    useDefaults: true,
    directives: {
        "img-src": ["'self'", "https:", "data:", "blob:"]
    }
}));
const logger = winston_1.default.createLogger({
    level: "info",
    format: winston_1.default.format.json(),
    transports: [
        new winston_1.default.transports.Console(),
        new winston_1.default.transports.File({ filename: "error.log", level: "error" }),
        new winston_1.default.transports.File({ filename: "combined.log" }),
    ],
});
app.use((0, morgan_1.default)("combined", {
    stream: {
        write: (message) => {
            logger.info(message.trim());
        },
    },
}));
app.use('/api/v1/auth', auth_routes_1.default);
app.use('/api/v1/user', user_routes_1.default);
app.use('/api/v1/employer', employer_routes_1.default);
app.use('/api/v1/employee', employee_routes_1.default);
app.use('/api/v1/marketplace', marketplace_routes_1.default);
app.listen(port, () => {
    (0, dbConfig_1.default)().catch((error) => {
        logger.error(`Database connection failed: ${error.message}`);
        process.exit(1);
    });
    console.log(`Server running on https://localhost:${port}`);
});
