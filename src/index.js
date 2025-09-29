import app from "./app.js";
import { PORT } from "./config/index.js";


app.listen(PORT,() => {
    console.log(`Application is running on http://localhost:${PORT}`)
})