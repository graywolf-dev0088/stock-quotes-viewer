import express from 'express';
import cors from 'cors'
import bodyParser from 'body-parser';
import routes from './routes'

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api', routes);

// Health check
app.get('/', (req, res) => res.send('Backend is running!'));

const port: number = parseInt(process.env.PORT || "3001", 10);
app.listen(port, '0.0.0.0', () => {
  console.log(`Server is running on http://0.0.0.0:${port}`);
});
