import { Request, Response } from "express";
import checkPassword from "../../../utils/check-pwd";

import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
const jwt = require("jsonwebtoken");

export const adminLogin = async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    const loginInfo: any = await prisma.admin_user.findFirst({
      where: {
        email: username,
      },
      select: {
        id: true,
        password: true,
        status: true,
        name: true,
        superuser: true,
        delete_master: true,
      },
    });
    if (loginInfo) {
      if (loginInfo.status == true) {
        const check_password = await checkPassword(
          password,
          loginInfo.password
        );

        if (check_password) {
          const token = jwt.sign(
            { id: loginInfo.id, type: "admin" },
            process.env.JWT_SECRET || "cmsSecret"
          );

          let permissions = loginInfo?.adminPermissionMappings?.map(
            (v: any) => {
              return v.permission?.slug;
            }
          );

          delete loginInfo?.adminPermissionMappings;

          const {
            password,
            status,
            superuser = false,
            delete_master = false,
            ...rest
          } = loginInfo;

          const encodedPermissions = jwt.sign(
            { permissions: permissions ?? [], superuser, delete_master },
            process.env.JWT_SECRET || "cmsSecret",
            {
              expiresIn: process.env.ADMIN_TOKEN_EXPIRY_DAYS + "d",
            }
          );

          return res.status(200).json({
            message: "Login success",
            data: { ...rest, role: "admin" },
            token,
            permissionToken: encodedPermissions,
          });
        }

        return res.status(400).json({ message: "Invalid Email/Password" });
      }
      return res.status(400).json({
        message: "Your account is blocked. Kindly check with your admin.",
      });
    } else {
      return res.status(404).json({ message: "User not found" });
    }
  } catch (e: any) {
    return res.status(500).json({ message: e?.message });
  }
};
