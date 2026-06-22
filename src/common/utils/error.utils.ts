export class NotFoundExcption extends Error {
  constructor(message: string) {
    super(message, { cause: 404 });
  }
}
export class UnAuthrizedExcption extends Error {
  constructor(message: string) {
    super(message, { cause: 401 });
  }
}
export class ConflictExcption extends Error {
  constructor(message: string) {
    super(message, { cause: 409 });
  }
}
export class BadRequestExcption extends Error {
  constructor(
    message: string,
    public details?: Record<string, string>[],
  ) {
    super(message, { cause: 404 });
  }
}
