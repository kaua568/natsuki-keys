const express = require("express");
const app = express();
app.use(express.json());

const keys = new Map();
const DURACAO_MS = 24 * 60 * 60 * 1000; // 24 horas

function criarKey() {
    const key = "NATSUKI-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    keys.set(key, { expiraEm: Date.now() + DURACAO_MS });
    return key;
}

app.get("/gerar", (req, res) => {
    const key = criarKey();
    res.send(`
        <html>
        <head><title>Natsuki Key</title></head>
        <body style="background:#121216;color:white;font-family:Arial;text-align:center;padding-top:80px;">
            <h1>Sua Key é:</h1>
            <h2 style="color:#00ff88;">${key}</h2>
            <p>Copie e cole no script. Vale por 24 horas.</p>
        </body>
        </html>
    `);
});

app.post("/validar", (req, res) => {
    const { key } = req.body;
    const info = keys.get(key);
    if (!info) return res.json({ valida: false, motivo: "nao_existe" });
    if (Date.now() > info.expiraEm) {
        keys.delete(key);
        return res.json({ valida: false, motivo: "expirada" });
    }
    return res.json({ valida: true });
});

app.listen(process.env.PORT || 3000);
