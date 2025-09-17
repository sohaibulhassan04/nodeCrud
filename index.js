import express from "express";
import bodyParser from "body-parser";
import userRoutes from "./src/routes/user.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(bodyParser.json());
app.use(express.json());
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
app.use('/api/users', userRoutes);