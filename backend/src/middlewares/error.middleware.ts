import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error(err);

  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      errors: err.issues,
    });
  }

  if (err.code === "23503") {
    return res.status(400).json({
      success: false,
      message: "Cannot delete category because it has expenses.",
    });
  }

  if (err.code === "23505") {
    return res.status(409).json({
      success: false,
      message: "Duplicate value.",
    });
  }

  return res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};
