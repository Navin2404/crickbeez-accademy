import { Router } from "express";
import { createCaptain, updateCaptain, deleteCaptain, getCaptainList, getCaptainDetail } from "../controllers/captains/captain-management";
import { captainCreateSchema, captainUpdateSchema } from "../validators/captain";
import { validateParams } from "../../utils/validate-params";
import { webAuthentication } from "../../utils/basic-auth";

const router = Router();

router.get("/admin/captain", webAuthentication, getCaptainList);
router.get("/admin/captain/:id", webAuthentication, getCaptainDetail);
router.post("/admin/captain", validateParams(captainCreateSchema), createCaptain);
router.patch("/admin/captain/:id", validateParams(captainUpdateSchema), updateCaptain);
router.delete("/admin/captain/:id", deleteCaptain);

export default router;
