import 'dotenv';
import express from "express";
import cors from "cors";


// Routes
import systemRoutes from "./routes/system.route.js";


// Middlewares
import globalErrorHandler from "./middlewares/error.middleware.js";

const app = express();
const PORT = process.env.PORT || 5671;

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));


app.use("/api/health", systemRoutes);

app.use(globalErrorHandler);


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});


