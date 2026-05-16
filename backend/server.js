const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json({ limit: "50mb" }))
app.use(express.urlencoded({ limit: "50mb", extended: true }))


// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err))

// Routes
const skillRoutes = require("./routes/skillRoutes")

app.get("/", (req, res) => {
    res.json({
        message: "Student Skill Portfolio API is running",
        endpoints: {
            skills: "/api/skills"
        }
    })
})

app.use("/api/skills", skillRoutes)

// Server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`)
    console.log(`🔗 API Base URL: http://localhost:${PORT}/api/skills`)
})