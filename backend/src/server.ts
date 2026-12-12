import express from "express";
import cors from "cors";


const app = express();
const PORT = 5671;

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});


