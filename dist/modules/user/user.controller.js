"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const common_1 = require("../../common");
const user_service_1 = __importDefault(require("./user.service"));
const mongoose_1 = require("mongoose");
const router = (0, express_1.Router)();
router.post("/profile-pic", (0, common_1.multerUplasdFile)().single("profile-pic"), async (req, res, next) => {
    const data = await user_service_1.default.uploadProfilePic(req.file, new mongoose_1.Types.ObjectId("69e3e2bb04c0cc6a22359bc2"));
    return res.status(200).json({ message: "Success", data });
});
exports.default = router;
