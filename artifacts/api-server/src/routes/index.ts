import { Router, type IRouter } from "express";
import healthRouter from "./health";
import diseaseRouter from "./disease";
import authRouter from "./auth";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(diseaseRouter);

export default router;
