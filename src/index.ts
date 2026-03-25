import express from 'express';
import { healthRouter } from './routes/health';
import { usersRouter } from './routes/users';

const app = express();
app.use(express.json());

app.use('/health', healthRouter);
app.use('/api/users', usersRouter);

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
