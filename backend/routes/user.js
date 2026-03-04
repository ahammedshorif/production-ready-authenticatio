import express from "express";
import { resisterUser } from "../controllers/user.js";

const router = express.Router();



router.post("/register", resisterUser);

export default router;