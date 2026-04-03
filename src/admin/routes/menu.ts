import { Router } from "express";
import{ createMenu , updateMenu , deleteMenu , getMenuList , getMenuDetail, statusUpdate } from "../controllers/menus/menu-management";
import { menuCreateSchema, menuUpdateSchema} from "../validators/menu"
import { validateParams } from "../../utils/validate-params";
import { webAuthentication } from "../../utils/basic-auth";

const router = Router();
router.get("/admin/menu", webAuthentication, getMenuList);
router.get("/admin/menu/:id", getMenuDetail);
router.post("/admin/menu", validateParams(menuCreateSchema),createMenu)
router.patch("/admin/menu/:id", validateParams(menuUpdateSchema), updateMenu)
router.delete("/admin/menu/:id", deleteMenu)
router.post("/admin/menu/:id/:status", statusUpdate)
export default router;