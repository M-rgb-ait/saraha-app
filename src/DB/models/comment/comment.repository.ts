import { injectable } from "tsyringe";
import { IComment } from "../../../common";
import { AbstractRepository } from "../../abstract.reository";
import { Comment } from "./comment.models";
@injectable()
export class CommentRepository extends AbstractRepository<IComment> {
  constructor() {
    super(Comment);
  }
}
