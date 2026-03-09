Progetto API Tweet

Comando di setup: npx ts-node src/app.ts

Ecco le rotte che ho implementato:

1. GET `/tweets`

Restituisce tutti i tweet che ci sono nell'array.

2. GET `/tweets/:id`

Cerca un tweet specifico usando il suo ID passato nell'URL.
Se lo trova, torna il JSON del tweet. Se non esiste, torna errore `404 Not Found`.

3. GET `/tweets/user/:username`

Filtra i tweet e restituisce solo quelli scritti dall'utente richiesto.  
_(Es. andando su `/tweets/user/mario` usciranno solo i post di Mario)_.

4. DELETE `/tweets/:id`

Cancella il tweet con quell'ID. Se va a buon fine torna lo status `200`, altrimenti `404` se l'ID non esiste.

5. POST `/tweets`

Crea un nuovo tweet. Basta passargli un JSON nel body (con `id`, `user` e `content`) e lui lo aggiunge all'array. Risponde con status `201 Created`.

es.
{
"id": 5,
"user": "yoshi",
"content": "Evviva, sto testando l'API!"
}

6. GET `/tweets/search?q=parola`

Serve per cercare i tweet che contengono una certa parola nel testo.
La parola va messa nel query param `q` _(es: `/tweets/search?q=sole`)_. Se non trova nulla restituisce errore `404`.
