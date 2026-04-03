import { Router } from "express";
import adminAuthRoutes from "../admin/routes/auth";
import adminMenuRoutes from "../admin/routes/menu";
import captainRoutes from "../admin/routes/captain"

const api = Router()
.use(adminAuthRoutes)
.use(captainRoutes)
.use(adminMenuRoutes);
export default Router().use("/api", api);
