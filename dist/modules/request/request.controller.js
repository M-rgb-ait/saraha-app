"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const request_service_1 = __importDefault(require("./request.service"));
const mongoose_1 = require("mongoose");
const router = (0, express_1.Router)();
router.post("/:receiverId", async (req, res, next) => {
    await request_service_1.default.sendRequest(new mongoose_1.Types.ObjectId("69e3e2bb04c0cc6a22359bc2"), new mongoose_1.Types.ObjectId(req.params.receiverId));
    return res.sendStatus(204);
});
router.post("/accept/:id", async (req, res, next) => {
    await request_service_1.default.acceptRequest(new mongoose_1.Types.ObjectId("69e3e2bb04c0cc6a22359bc2"), new mongoose_1.Types.ObjectId(req.params.id));
    return res.sendStatus(204);
});
router.delete("/decline/:id", async (req, res, next) => {
    await request_service_1.default.declineRequest2(new mongoose_1.Types.ObjectId("69e3e2bb04c0cc6a22359bc2"), new mongoose_1.Types.ObjectId(req.params.id));
    return res.sendStatus(204);
});
router.delete("/remove/:friendId", async (req, res, next) => {
    await request_service_1.default.removeFriend(new mongoose_1.Types.ObjectId("69e3e2bb04c0cc6a22359bc2"), new mongoose_1.Types.ObjectId(req.params.friendId));
    return res.sendStatus(204);
});
exports.default = router;
