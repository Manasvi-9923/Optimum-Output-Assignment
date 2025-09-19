import express from "express";
import { createOrderHandler, listOrders, getOrder } from "../controllers/orderController";

const router = express.Router();

router.post("/", createOrderHandler);
router.get("/", listOrders);
router.get("/:id", getOrder);

export default router;
