"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tweetsRouter = (0, express_1.Router)();
// Array di tweet (simula un database in memoria)
const tweets = [
    { id: 1, user: "mario", content: "Oggi bella giornata di sole" },
    { id: 2, user: "luigi", content: "Ho appena finito di studiare TypeScript" },
    { id: 3, user: "mario", content: "Express è davvero comodo per creare API" },
    { id: 4, user: "peach", content: "Il sole splende anche oggi" },
];
// 1) GET /tweets - Ritorna tutti i tweet
// Uso il metodo GET perché sto recuperando dati senza modificarli.
// Restituisco l'array completo in formato JSON con status 200 (OK).
tweetsRouter.get('/', (req, res) => {
    res.status(200).json(tweets);
});
// 6) GET /tweets/search?q=parola - Cerca tweet che contengono una parola nel contenuto
// Uso i query params (req.query.q) per ricevere la parola da cercare.
// I query params si passano nella URL dopo il simbolo ? (es: /tweets/search?q=sole).
// Filtro i tweet cercando con includes() nel campo content.
// IMPORTANTE: questa rotta va PRIMA di /:id altrimenti Express interpreta
// "search" come un params e non arriva mai qui (caso di ambiguità visto a lezione).
tweetsRouter.get('/search', (req, res) => {
    const query = req.query.q;
    if (!query) {
        return res.status(400).json({ message: "Parametro di ricerca mancante" });
    }
    const results = tweets.filter(t => t.content.toLowerCase().includes(query.toLowerCase()));
    if (results.length === 0) {
        return res.status(404).json({ message: "Nessun tweet trovato con questa parola" });
    }
    res.json(results);
});
// 3) GET /tweets/user/:username - Ritorna tutti i tweet di un determinato user
// Uso req.params.username per prendere il nome utente dalla URL.
// Filtro l'array con filter() per trovare tutti i tweet di quell'utente.
// Nota: questa rotta non ha problemi di ambiguità con /:id perché ha due
// segmenti (/user/mario), mentre /:id ne matcha solo uno (/3).
tweetsRouter.get('/user/:username', (req, res) => {
    const username = req.params.username;
    const userTweets = tweets.filter(t => t.user === username);
    if (userTweets.length === 0) {
        return res.status(404).json({ message: "Nessun tweet trovato per questo utente" });
    }
    res.json(userTweets);
});
// 2) GET /tweets/:id - Ritorna un tweet in base all'indice
// Prendo l'id dai params (req.params.id) e lo converto in numero con parseInt.
// Se il tweet non esiste rispondo con 404 (Not Found).
tweetsRouter.get('/:id', (req, res) => {
    const tweetId = parseInt(req.params.id);
    const tweet = tweets.find(t => t.id === tweetId);
    if (!tweet) {
        return res.status(404).json({ message: "Tweet non trovato" });
    }
    res.json(tweet);
});
// 4) DELETE /tweets/:id - Elimina un tweet
// Il metodo DELETE serve per eliminare una risorsa.
// Cerco il tweet per id, se esiste lo rimuovo con splice e rispondo 200.
// Se non esiste rispondo 404.
tweetsRouter.delete('/:id', (req, res) => {
    const tweetId = parseInt(req.params.id);
    const index = tweets.findIndex(t => t.id === tweetId);
    if (index === -1) {
        return res.status(404).json({ message: "Tweet non trovato" });
    }
    const deleted = tweets.splice(index, 1);
    res.status(200).json({ message: "Tweet eliminato", tweet: deleted[0] });
});
// 5) POST /tweets - Inserisce un nuovo tweet
// Il metodo POST serve per creare una nuova risorsa.
// I dati arrivano nel body (req.body), che viene parsato da express.json().
// Rispondo con 201 (Created) per indicare che la risorsa è stata creata.
tweetsRouter.post('/', (req, res) => {
    const newTweet = req.body;
    tweets.push(newTweet);
    res.status(201).json({ message: "Tweet creato", tweet: newTweet });
});
exports.default = tweetsRouter;
//# sourceMappingURL=tweets.js.map