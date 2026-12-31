import express from "express";
import router from "./routes/detalhesDemandaRoutes";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(router);

app.listen(PORT, () => {
    console.log(`Servidor ativo na porta ${PORT}`);
});

app.get("/", (req, res) => {
    res.send("Hello World!");
});