import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { errorHandler } from './shared/http/error-handler';

export function createApp() {
    const app = express();

    app.use(helmet());
    app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
    app.use(express.json());

    app.get('/health', (_req, res) => {
        res.json({ status: 'ok' });
    });

    // Acá se montarán los routers de cada módulo, por ejemplo:
    // app.use('/api/members', membersRouter);

    app.use(errorHandler); // siempre al final

    return app;
}