import { Router, type IRouter } from "express";
import healthRouter from "./health";
import projectsRouter from "./projects";
import contactRouter from "./contact";
import authRouter from "./auth";
import adminRouter from "./admin";
import reviewsRouter from "./reviews";

const router: IRouter = Router();

router.use(healthRouter);
router.use(projectsRouter);
router.use(contactRouter);
router.use(authRouter);
router.use(adminRouter);
router.use(reviewsRouter);

export default router;
