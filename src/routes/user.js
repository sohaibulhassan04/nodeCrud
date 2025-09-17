
import express from "express";
const router = express.Router();
import { addUser } from "../controller/user.js";

router.post('/', addUser)

export default router;