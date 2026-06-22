"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AbstractRepository = void 0;
class AbstractRepository {
    _model;
    constructor(_model) {
        this._model = _model;
    }
    get model() {
        return this._model;
    }
    async create(item) {
        /**
         *
         * @param itme is a generic data which passed ti DB
         */
        const doc = new this._model(item);
        return doc.save();
    }
    async getOne(filter, projection, options) {
        return this._model.findOne(filter, projection, options); // sort, skip, limit, populate
    }
    async getAll(filter, projection, options) {
        return this._model.find(filter, projection, options); // sort, skip, limit, populate
    }
    async updateOne(filter, update, options = {}) {
        // options.returnDocument = "after";
        return this._model.findOneAndUpdate(filter, update, options); // sort, skip, limit, populate
    }
    async deleteOne(filter) {
        return this._model.deleteOne(filter); // sort, skip, limit, populate
    }
}
exports.AbstractRepository = AbstractRepository;
