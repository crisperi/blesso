import {Router} from "express"

export const api = Router()

api.get("/ping",(_req,res)=> res.json({ok:true}))

