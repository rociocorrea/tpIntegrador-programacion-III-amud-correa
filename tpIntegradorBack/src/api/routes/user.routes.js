import { Router } from "express";
import { postUser, createUserView } from "../controllers/user.controllers.js"
import { requireLogin } from "../middlewares/middlewares.js";

const router = Router();

router.get("/", requireLogin, createUserView);
router.post("/", postUser);

export default router; //Se exportan en archivo particular index.js