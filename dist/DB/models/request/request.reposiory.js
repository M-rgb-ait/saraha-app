"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestRepo = exports.RequestRepository = void 0;
const abstract_reository_1 = require("../../abstract.reository");
const request_model_1 = require("./request.model");
class RequestRepository extends abstract_reository_1.AbstractRepository {
    constructor() {
        super(request_model_1.RequestModel);
    }
}
exports.RequestRepository = RequestRepository;
exports.requestRepo = new RequestRepository();
