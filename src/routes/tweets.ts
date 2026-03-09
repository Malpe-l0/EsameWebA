import { Router, Request, Response } from 'express';
import Tweet from '../models/Tweet';

const tweetsRouter = Router();

const tweets: Tweet[] = [
  { id: 1, user: "mario", content: "Oggi bella giornata di sole" },
  { id: 2, user: "luigi", content: "Ho appena finito di studiare TypeScript" },
  { id: 3, user: "mario", content: "Express è davvero comodo per creare API" },
  { id: 4, user: "peach", content: "Il sole splende anche oggi" },
];

tweetsRouter.get('/', (req: Request, res: Response) => {
  res.status(200).json(tweets);
});

tweetsRouter.get('/search', (req: Request, res: Response) => {
  const query = req.query.q as string;

  if (!query) {
    return res.status(400).json({ message: "Missing search parameter" });
  }

  const results = tweets.filter(t =>
    t.content.toLowerCase().includes(query.toLowerCase())
  );

  if (results.length === 0) {
    return res.status(404).json({ message: "No tweets found with this word" });
  }

  res.json(results);
});

tweetsRouter.get('/user/:username', (req: Request, res: Response) => {
  const username = req.params.username;
  const userTweets = tweets.filter(t => t.user === username);

  if (userTweets.length === 0) {
    return res.status(404).json({ message: "No tweets found for this user" });
  }

  res.json(userTweets);
});

tweetsRouter.get('/:id', (req: Request, res: Response) => {
  const tweetId = parseInt(req.params.id as string);
  const tweet = tweets.find(t => t.id === tweetId);

  if (!tweet) {
    return res.status(404).json({ message: "Tweet not found" });
  }

  res.json(tweet);
});

tweetsRouter.delete('/:id', (req: Request, res: Response) => {
  const tweetId = parseInt(req.params.id as string);
  const index = tweets.findIndex(t => t.id === tweetId);

  if (index === -1) {
    return res.status(404).json({ message: "Tweet not found" });
  }

  const deleted = tweets.splice(index, 1);
  res.status(200).json({ message: "Tweet deleted", tweet: deleted[0] });
});

tweetsRouter.post('/', (req: Request, res: Response) => {
  const newTweet: Tweet = req.body;
  tweets.push(newTweet);
  res.status(201).json({ message: "Tweet created", tweet: newTweet });
});


export default tweetsRouter;
