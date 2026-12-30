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
        <head>
            <title>Natsuki Key</title>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <style>
                body {
                    margin: 0;
                    height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    background: #121216;
                    font-family: 'Arial', sans-serif;
                    color: white;
                    overflow: hidden;
                }
                .bg {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: url("https://files.catbox.moe/5tv98b.png") no-repeat center center/cover;
                    opacity: 0.35;
                    z-index: -1;
                }
                .card {
                    background: rgba(20, 20, 25, 0.85);
                    padding: 30px 40px;
                    border-radius: 16px;
                    border: 1px solid #2a2a35;
                    box-shadow: 0 0 30px rgba(0, 255, 100, 0.15);
                    text-align: center;
                    max-width: 90%;
                }
                h1 {
                    font-size: 20px;
                    margin-bottom: 10px;
                    color: #e0e0e0;
                }
                .key {
                    font-size: 28px;
                    font-weight: bold;
                    color: #00ff88;
                    letter-spacing: 2px;
                    margin: 15px 0;
                    text-shadow: 0 0 10px rgba(0, 255, 136, 0.6);
                }
                p {
                    font-size: 13px;
                    color: #aaa;
                    margin-bottom: 20px;
                }
                button {
                    background: #2d8c41;
                    border: none;
                    padding: 12px 24px;
                    border-radius: 8px;
                    color: white;
                    font-weight: bold;
                    font-size: 14px;
                    cursor: pointer;
                    transition: 0.2s;
                }
                button:hover {
                    background: #37b353;
                }
            </style>
        </head>
        <body>
            <div class="bg"></div>
            <div class="card">
                <h1>Sua Key é:</h1>
                <div class="key" id="key">${key}</div>
                <p>Copie e cole no script. Vale por 24 horas.</p>
                <button onclick="copiar()">Copiar Key</button>
            </div>
            <script>
                function copiar() {
                    const key = document.getElementById("key").innerText;
                    navigator.clipboard.writeText(key);
                    alert("Key copiada!");
                }
            </script>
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
