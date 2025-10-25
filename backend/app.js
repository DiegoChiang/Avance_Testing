// app.js
import 'dotenv/config';
import _express from 'express';
import _bodyParser from 'body-parser';
import _cors from './config/cors.js';
import helmet from 'helmet';

import PUERTO from './utils/constantes.js';
import api from './routes.js';
import { configSocket } from './utils/socket.js';
import { connectMongo } from './config/db.js';

const app = _express();
app.use(helmet());
app.disable('x-powered-by');
app.use(_bodyParser.json());
app.use(_bodyParser.urlencoded({ extended: true, type: 'application/x-www-form-urlencoded' }));
app.use(_cors);

// Rutas
app.use('/api/v1', api);

// Arranque único
async function start() {
  await connectMongo(); // <-- conecta 1 sola vez usando MONGO_URL
  const server = app.listen(PUERTO, () => {
    console.log('Listening on ' + PUERTO);
  });
  configSocket(server);
}

start();

