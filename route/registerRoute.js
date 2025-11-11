import UserRegister from "../controllers/registerUserController.js";
import express from "express";

const router = express.Router()

router.post("/", UserRegister)

export default router
