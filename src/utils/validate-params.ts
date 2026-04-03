import { NextFunction, Request, Response } from "express";
import { AnyZodObject } from "zod";

export const validateParams =
  (schema: AnyZodObject) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
        image: req.file,
      });
      return next();
    } catch (error: any) {
      let errorMessage = "";

      const processIssues = (issues: any[]) => {
        issues.map((issue: any, i: number) => {
          if (issue.unionErrors) {
            issue.unionErrors.forEach((unionError: any) => {
              processIssues(unionError.issues);
            });
          } else {
            let fieldName = issue.path[1]
              ? issue.path[1].replace(/_/g, " ")
              : "";
            errorMessage +=
              capitalizeFirstLetter(fieldName) +
              //fieldName +
              " " +
              issue.message.toLowerCase() +
              //issue.message +
              (error["issues"].length - 1 == i ? " " : " | ");
          }
        });
      };
      processIssues(error.issues);
      return res.status(422).json({ message: errorMessage });
    }
  };

function capitalizeFirstLetter(str) {
  if (typeof str !== "string" || str.length === 0) {
    return str;
  }
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
