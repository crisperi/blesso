import express from "express" ;
import {env} from "./app/config/env"
import {api} from "./modules"
import { notFound } from "./app/middleware/notFound";
import { errorHandler } from "./app/middleware/errorHandler";

const app = express()

app.use(express.json())

app.get("/health", (_req, res) => res.json({ status: "ok" }))


app.get('/',(req,res)=>{
    res.send('Welcome to Backend API')
})

app.get('/search',(req,res)=>{

    const {q,category} =req.query ;
    res.send(`search query :${q}, Category: ${category || 'none'}`)
})

app.use("/api", api)

app.use(notFound)

app.use(errorHandler)

app.listen(env.PORT, () => console.log(`Server listening on port ${env.PORT}`))
