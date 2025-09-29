import express from "express";
import cors from "cors";
import routes from "./routes/index.routes.js";
import { globalError, NotFoundError } from "./middlewares/errorMiddleware/error.js";
import { morganLogger } from "./utils/logger.js";

const app = express()


app.use(morganLogger)
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(`/api`, routes)

app.get(`/`, (req, res) => {
    console.log('Server is active!')
    res.send(`Server is active`)
})


// Unmatched error route
app.use((req, res, next) => {
    const error = new NotFoundError(`Api route not found ${req.originalUrl}`)
    next(error)
})

app.use(globalError)



export default app