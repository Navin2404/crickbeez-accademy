import jwt from "jsonwebtoken";

const generateToken = (user: Partial<any>): string =>
  jwt.sign(user, process.env.JWT_SECRET || "cmsSecret", { expiresIn: "365d" });

export default generateToken;
