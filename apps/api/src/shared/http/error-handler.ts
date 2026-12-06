import type { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { AppError } from '../errors/app-error';

export const errorHandler: ErrorRequestHandler = (
    err,
    _req,
    res,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _next,
) => {
    if (err instanceof ZodError) {
        res.status(400).json({ code: 'VALIDATION_ERROR', issues: err.issues });
        return;
    }

    if (err instanceof AppError) {
        res.status(err.statusCode).json({ code: err.code, message: err.message });
        return;
    }

    console.error(err);
    res.status(500).json({ code: 'INTERNAL_ERROR', message: 'Error interno del servidor' });
};