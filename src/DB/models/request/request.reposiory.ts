import { injectable } from "tsyringe";
import { IRequest } from "../../../common";
import { AbstractRepository } from "../../abstract.reository";
import { RequestModel } from "./request.model";

@injectable()
export class RequestRepository extends AbstractRepository<IRequest> {
  constructor() {
    super(RequestModel);
  }
}
