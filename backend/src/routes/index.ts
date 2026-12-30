import { Router } from "express";
import { healthRouter } from "./health.routes.js";
import { inventoryRouter } from "./inventory.routes.js";

export const apiRouter = Router();

apiRouter.use(healthRouter);
apiRouter.use(inventoryRouter);
