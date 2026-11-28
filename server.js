import express from 'express';

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.static('public'));

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Running on port ${PORT}`);
});