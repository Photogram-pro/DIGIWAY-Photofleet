import { PhHttpException } from "@novitas/ph-core-server";
import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

/**
 * Handles all throw errors in a single place and ensure error consistency
 * PhHttpExceptions format their own message, instead a general error message is sent to the client for general errors instead of the internal error message
 *
 * To catch asynchronous throw errors, the global error handler express-async-error must be installed, but this can be removed with the Express 5 release: https://expressjs.com/en/guide/error-handling.html
 * Inspiration for global error handler: https://medium.com/@xiaominghu19922/proper-error-handling-in-express-server-with-typescript-8cd4ffb67188
 *
 * @param error
 * @param req
 * @param res
 * @param next
 */
export function httpErrorHandler(
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error(`Error occurred`, error);

  if (error instanceof PhHttpException) {
    res.status(error.statusCode).send(error.getMessage());
    return;
  }

  if (error instanceof ZodError || error.name === "ZodError") {
    res.status(422).send({
      key: "internalError",
      message: JSON.parse(error.message)[0].message,
    });
    return;
  }

  // Do not show internal errors to the user
  res.status(500).send({ key: "internalError", message: "Something went wrong." });
}
