import { createApp } from './app';
import { env } from './config/env';
import { prisma } from './shared/infrastructure/prisma';

const server = createApp().listen(env.PORT, () => {
    console.log(`🚀 API escuchando en http://localhost:${env.PORT}`);
});

function shutdown(signal: string) {
    console.log(`${signal} recibido, cerrando...`);
    server.close(() => {
        void prisma.$disconnect().finally(() => process.exit(0));
    });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));