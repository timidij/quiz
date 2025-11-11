import express from "express"
import {handlequestion, getquestion, getcategory} from "../controllers/questionController.js"
import { get } from "mongoose"



const router = express.Router()

router.post("/", handlequestion)
router.get("/que",getquestion)
router.get("/cate", getcategory)

export default router