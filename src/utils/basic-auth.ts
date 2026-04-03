import { NextFunction } from "express";
import { WebAuthRequest } from "./web-auth";

const jwt = require("jsonwebtoken");

export const webAuthentication = async (
  req: WebAuthRequest,
  res,
  next: NextFunction
) => {
  let token = "";
  if (
    (req.headers["authorization"] &&
      req.headers["authorization"].split(" ")[0] === "Token") ||
    (req.headers["authorization"] &&
      req.headers["authorization"].split(" ")[0] === "Bearer")
  ) {
    token = req.headers["authorization"].split(" ")[1];
  }

  if (!token || token == "") {
    return res.status(401).json({
      message: "Invalid credential",
    });
  }

  try {
    const decoded: any = await verifyJWTToken(token, process.env.JWT_SECRET);
    if (!decoded || decoded.id == undefined) {
      return res.status(401).json({
        message: "Invalid credential",
      });
    }

    req.user_id = decoded?.id;
    req.type = decoded?.type;
    next();
  } catch (error: any) {
    console.error("Authentication Error:", error.message);
    return res.status(401).json({
      message: "Invalid credential",
    });
  }
};


async function verifyJWTToken(token: string, secret: string) {
  return new Promise((resolve, reject) => {
    jwt.verify(token, secret, (err: any, decoded: any) => {
      if (err) {
        reject(new Error(err.name));
      } else {
        resolve(decoded);
      }
    });
  });
}
