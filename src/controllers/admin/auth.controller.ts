import { NextFunction, Request, Response, Router } from "express";
import asyncHandler from "express-async-handler";
import { signOutAdmin } from "../../services/admin/auth.service";
import auth from "../../utils/auth";
const router = Router();

router.post(
  "/auth/admin/signout",
  auth.required,
  asyncHandler(async (req: Request, res: Response, next: NextFunction) => {
    const user = await signOutAdmin(req.body);
    res.status(res.statusCode).json({
      statusCode: res.statusCode,
      status: "Success",
      method: req.method,
      message: "Admin Signed Out Successfully",
      data: user,
    });
  })
);

export default router;
