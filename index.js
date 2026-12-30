const express = require("express");
const app = express();
app.use(express.json());

const keys = new Map();
const DURACAO_MS = 24 * 60 * 60 * 1000; // 24 horas

app.post("/gerar", (req, res) => {
    const key = "NATSUKI-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    keys.set(key, { expiraEm: Date.now() + DURACAO_MS, usada: false });
    res.json({ key });
});

app.post("/validar", (req, res) => {
    const { key } = req.body;
    const info = keys.get(key);
    if (!info) return res.json({ valida: false, motivo: "nao_existe" });
    if (Date.now() > info.expiraEm) {
        keys.delete(key);
        return res.json({ valida: false, motivo: "expirada" });
    }
    if (info.usada) return res.json({ valida: false, motivo: "usada" });
    info.usada = true;
    return res.json({ valida: true });
});

app.listen(process.env.PORT || 3000);
