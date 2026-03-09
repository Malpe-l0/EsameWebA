import express from 'express';
import tweetsRouter from './routes/tweets';

const app = express();

app.use(express.json());

app.use('/tweets', tweetsRouter);

app.get('/', (req, res) => {
  res.send('Tweets API');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
