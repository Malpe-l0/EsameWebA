"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const tweets_1 = __importDefault(require("./routes/tweets"));
const app = (0, express_1.default)();
// Middleware per il parsing del JSON (serve per leggere il body nelle POST)
app.use(express_1.default.json());
// Monto il router dei tweet sul percorso '/tweets'
// Cosi tutte le rotte definite in tweetsRouter saranno accessibili tramite /tweets
app.use('/tweets', tweets_1.default);
// Rotta base
app.get('/', (req, res) => {
    res.send('API dei Tweet');
});
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server avviato su http://localhost:${PORT}`);
});
//# sourceMappingURL=app.js.map