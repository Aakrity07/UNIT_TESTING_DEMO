// import express from "express";
// import sum from "./sum.js";
// import cors from "cors";
// const app = express();
// app.use(cors({
//     origin: "http://localhost:8080"
// }));
// const PORT = 8000;



// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });

// app.get("/api/home", (req, res) => {
//     res.json({ message: "I am root!" });
// });

// app.get("/api/getSum/:a/:b", (req, res) => {
//     const { a, b } = req.params;
//     res.json({ ans: sum(parseInt(a), parseInt(b)) });
// });



import express from "express";
import sum from "./sum.js";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/home", (req, res) => {
    res.json({ message: "I am root!" });
});

app.get("/api/getSum/:a/:b", (req, res) => {
    const a = parseInt(req.params.a, 10);
    const b = parseInt(req.params.b, 10);

    if (Number.isNaN(a) || Number.isNaN(b)) {
        return res.status(400).json({
            error: "Please provide valid numbers."
        });
    }

    res.json({ ans: sum(a, b) });
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
    console.log("Express application started.");
});