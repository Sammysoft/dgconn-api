import express from "express";
import bodyParser from 'body-parser';
import cors from 'cors';
import winston from 'winston';
import helmet from 'helmet';
import morgan from 'morgan'
import connectDB from "./utils/dbConfig";

import AuthRouter from './routes/auth.routes';
import UserRoutes from './routes/user.routes';
import EmployerRouter from "./routes/employer.routes";
import EmployeeRouter from './routes/employee.routes';
import MarketPlaceRouter from "./routes/marketplace.routes";

const app = express();
const port = process.env.PORT || 1000;

const corsOptions = {
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOptions));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(helmet());

app.use(helmet.crossOriginEmbedderPolicy({ policy: "credentialless" }));
app.use(helmet({
    crossOriginEmbedderPolicy: false,
    originAgentCluster: true
}));
app.use(helmet.contentSecurityPolicy({
    useDefaults: true,
    directives: {
        "img-src": ["'self'", "https:", "data:", "blob:"]
    }
}));

const logger = winston.createLogger({
    level: "info",
    format: winston.format.json(),
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: "error.log", level: "error" }),
        new winston.transports.File({ filename: "combined.log" }),
    ],
});

app.use(morgan("combined", {
    stream: {
        write: (message) => {
            logger.info(message.trim());
        },
    },
}));



app.use('/api/v1/auth', AuthRouter);
app.use('/api/v1/user', UserRoutes);
app.use('/api/v1/employer', EmployerRouter);
app.use('/api/v1/employee', EmployeeRouter);
app.use('/api/v1/marketplace', MarketPlaceRouter);


app.listen(port, () => {
    connectDB().catch((error) => {
        logger.error(`Database connection failed: ${error.message}`);
        process.exit(1);
    });
    console.log(`Server running on https://localhost:${port}`);
});