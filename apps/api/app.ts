import cors from 'cors';
import helmet from 'helmet';
import express, { type Express, type Request, type Response } from 'express';
import morgan from 'morgan';
import path from 'path';  
import { errorHandler } from './middlewares/errorHandler';
import { errorResponse, status } from './helpers/response.js';



export const app: Express = express();

app.use(
  cors({
    origin: '*'
  })
)


app.use(helmet())

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.use(morgan('dev'));




app.use((req: Request, res: Response) => {
  errorResponse(res, status.notfound, 'API Routes not found');
});

app.use(errorHandler);


export default app;

