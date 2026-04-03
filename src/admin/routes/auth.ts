import { Router } from "express";
import { adminLogin } from "../controllers/login/login";
const router = Router();

router.post("/auth/admin/login", adminLogin);

export default router;
