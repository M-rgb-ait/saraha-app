"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const middleware_1 = require("../../middleware");
const post_dto_1 = require("./post.dto");
const mongoose_1 = require("mongoose");
const post_service_1 = __importDefault(require("./post.service"));
const comment_controller_1 = __importDefault(require("../comment/comment.controller"));
const router = (0, express_1.Router)(); //sub app
router.use("/:postId/comment", comment_controller_1.default);
router.post("/", (0, middleware_1.isValid)(post_dto_1.createPostSchema), async (req, res, next) => {
    const createPost = await post_service_1.default.create(req.body, new mongoose_1.Types.ObjectId("69e3e2bb04c0cc6a22359bc2"));
    return res.status(201).json({
        message: "post create successfully",
        success: true,
        data: { createPost },
    });
});
router.post("/reaction", async (req, res, next) => {
    await post_service_1.default.addReaction(req.body, new mongoose_1.Types.ObjectId("69e3e2bb04c0cc6a22359bc2"));
    return res.sendStatus(204);
});
exports.default = router;
