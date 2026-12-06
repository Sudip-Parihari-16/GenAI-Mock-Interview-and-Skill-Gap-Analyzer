require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./src/config/database")

<<<<<<< HEAD
const app = require("./src/app");
const connectDB = require("./src/config/database");

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.log("Startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
=======
connectToDB()


app.listen(3000, () => {
    console.log("Server is running on port 3000")
})
>>>>>>> upstream/main
