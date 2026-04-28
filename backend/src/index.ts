import dotenv from 'dotenv';
import express, { Request, Response } from 'express';
import { Pool } from 'pg';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.GESTOR_USER,
  host: 'localhost',
  database: process.env.GESTOR_DB,
  password: process.env.GESTOR_PASSWORD,
  port: 5432,
});

app.get('/', (req: Request, res: Response) => {
  res.send('Backend funcionando com TypeScript!');
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(Servidor backend rodando em http://localhost:);
});
