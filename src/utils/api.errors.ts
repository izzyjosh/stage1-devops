export default class ApiError extends Error {
  status: string;

  constructor(
    public message: string,
    public statusCode: number,
  ) {
    super(message);
    this.status = "error";

    Error.captureStackTrace(this, this.constructor);
  }
}
