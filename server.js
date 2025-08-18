import express from 'express';
import cors from 'cors'
import connectDB from './src/utils/db.js';

const app = express();

app.use(express.json());
app.use(cors());


connectDB();


const port = process.env.PORT || 8085;

import webhookRoutes from './src/routes/webhook.js';

app.use('/webhook', webhookRoutes);

// Start the server
app.listen(port, () => {
  console.log(`\nListening on port ${port}\n`);
});