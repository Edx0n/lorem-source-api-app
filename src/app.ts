import express from 'express';
import flavorRoutes from './routes/flavors.js';

const app = express();
app.use(express.json());
app.use('/flavors', flavorRoutes);

export default app;