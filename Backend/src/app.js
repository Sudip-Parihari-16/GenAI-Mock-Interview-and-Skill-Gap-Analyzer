<<<<<<< HEAD
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

// Required on Render/Heroku etc. so secure cookies work behind the proxy
app.set("trust proxy", 1);

const allowedOrigins = [
    "https://gen-ai-mock-interview-and-skill-gap.vercel.app",
    "http://localhost:5173",
    ...(process.env.FRONTEND_URL
        ? process.env.FRONTEND_URL.split(",").map((s) => s.trim().replace(/\/$/, ""))
        : []),
];

app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        origin: (origin, cb) => {
            // allow non-browser tools (no origin) and whitelisted origins
            if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
            return cb(new Error(`CORS blocked: ${origin}`));
        },
        credentials: true,
    })
);

const authRouter = require("./routes/auth.routes");
const interviewRouter = require("./routes/interview.routes");
=======
const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    
    origin: ["https://gen-ai-mock-interview-and-skill-gap.vercel.app",
    "http://localhost:5173"
],
credentials: true
}))

/* require all the routes here */
const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")


/* using all the routes here */
app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)
>>>>>>> upstream/main

app.get("/", (req, res) => res.json({ status: "ok", message: "API is running" }));
app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);

<<<<<<< HEAD
// JSON 404 for unknown routes
app.use((req, res) => {
    res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
});

module.exports = app;
=======
module.exports = app
>>>>>>> upstream/main
