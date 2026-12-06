export class AppError extends Error {
    constructor(
        message: string,
        public readonly statusCode = 500,
        public readonly code = 'INTERNAL_ERROR',
    ) {
        super(message);
        this.name = new.target.name;
    }
}

export class NotFoundError extends AppError {
    constructor(message = 'Recurso no encontrado') {
        super(message, 404, 'NOT_FOUND');
    }
}

export class ConflictError extends AppError {
    constructor(message: string) {
        super(message, 409, 'CONFLICT');
    }
}

export class UnauthorizedError extends AppError {
    constructor(message = 'No autenticado') {
        super(message, 401, 'UNAUTHORIZED');
    }
}

export class ForbiddenError extends AppError {
    constructor(message = 'Sin permisos') {
        super(message, 403, 'FORBIDDEN');
    }
}