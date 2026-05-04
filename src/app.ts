import express, { Application, Request, Response } from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app: Application = express();

// Middlewares
app.use(express.json()); // Parses incoming JSON payloads

// Health Check Endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ 
    status: 'success', 
    message: 'LinkNote API is running normally.' 
  });
});

export default app;
