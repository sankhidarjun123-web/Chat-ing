import express from "express";
import cors from "cors";


// Routes
import systemRoutes from "./routes/system.route.js";

const app = express();
const PORT = 5671;

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));


app.use("/api/health", systemRoutes);


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});


