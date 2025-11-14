"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isRequired = void 0;
const index_1 = require("../helpers/index");
const isRequired = (data, res) => {
    const error = {};
    for (const key of Object.keys(data)) {
        if (data[key] === "" || typeof data[key] === "undefined") {
            error[key] = "Is Required";
        }
    }
    if (Object.keys(error).length > 0) {
        return (0, index_1.errorMessage)(400, "Invalid Body Parameters", error)(res);
    }
    return true;
};
exports.isRequired = isRequired;
