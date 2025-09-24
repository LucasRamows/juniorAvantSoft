import express from "express";
import rotas from "./src/routes/rotas";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", rotas)

app.listen(3000, () => {
  console.log(`Servidor: http://localhost:3000`);
});