import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

import itemRoutes from './routes/itemRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/items', itemRoutes);

mongoose.connect(process.env.MONGO_URI)
  .then(
    () => { 
      console.log('MongoDB connected');
    }
)
  .catch((error) => {
    console.error('Database connection error:', error.message);
    process.exit(1);
  });

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});

