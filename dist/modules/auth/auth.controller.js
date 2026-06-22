"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_service_1 = __importDefault(require("./auth.service"));
const middleware_1 = require("../../middleware");
const auth_validation_1 = require("./auth.validation");
const router = (0, express_1.Router)();
//sugnup
router.post("/signup", (0, middleware_1.isValid)(auth_validation_1.signupSchema), async (req, res, next) => {
    //call service
    await auth_service_1.default.signup(req.body);
    //send response
    return res.status(201).json({
        message: "User created successfully",
        success: true,
        // data: { createdUser },
    });
});
router.post("/verify-account", async (req, res, next) => {
    await auth_service_1.default.VerifyAccount(req.body);
    return res
        .status(200)
        .json({ message: "user verified successfully", success: true });
});
router.post("/send-otp", async (req, res, next) => {
    await auth_service_1.default.sendOtpDTO(req.body);
    return res
        .status(200)
        .json({ message: "resend otp successfully", success: true });
});
router.post("/reset-password", async (req, res, next) => {
    await auth_service_1.default.resetPassword(req.body);
    return res
        .status(200)
        .json({ message: "resend password successfully", success: true });
});
router.post("/login", async (req, res, next) => {
    const data = await auth_service_1.default.login(req.body);
    return res
        .status(200)
        .json({ message: "login is successfully", success: true, data });
});
exports.default = router;
