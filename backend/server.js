const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

require("dotenv").config();

const app = express()

app.use(cors())
app.use(express.json())
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("mongodb is conected"))
    .catch(error => console.log(error))

const feedbackRoutes = require("./routes/feedbackroutes")
app.use("/api", feedbackRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000")

})
