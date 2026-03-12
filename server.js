const express = require("express")

const connectDB = require("./src/config/db")
const userRoutes = require("./src/routes/userRoutes")

const app = express()

app.use(express.json())

// Test route
app.get("/test", (req, res) => {
  res.json("Server is running successfully 🚀")
})

app.use("/api/users", userRoutes)

async function startServer(){
  try {

    await connectDB()

    app.listen(5000, () => {
      console.log("Server running on port 5000")
    })

  } catch (error) {
    console.log("Database connection failed")
    console.log(error)
  }
}

startServer()