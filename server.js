const app = require("./src/app")
require("dotenv").config()
const connectDB = require("./src/db/db")

connectDB()

app.listen(3000, (req, res) => {
    console.log("server was running ")
})

