import express from "express"
import { getLatestStatus, getLogs } from "../controllers/statusController.js"

const router = express.Router();

router.get("/latest",getLatestStatus);

router.get("/logs",getLogs);

export default router;