// Custom error class to handle operational errors

export class AppError extends Error {
    public readonly statusCode: number;
    public readonly isOperational: boolean;
    public readonly status: string;

    constructor(message: string, statusCode: number) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';

        // Capture the stack trace and exclude the constructor call from it
        Error.captureStackTrace(this, this.constructor);
    }
}

// Error factory functions
export const BadRequestError = (message: string = 'Bad request') => 
    new AppError(message, 400);

export const UnauthorizedError = (message: string = 'Unauthorized acess') => 
    new AppError(message,401);

export const ForbiddenError = (message: string = 'Forbidden') => 
    new AppError(message,403);

export const NotFoundError = (message: string = 'Not found') => 
    new AppError(message,404);

export const ConflictError = (message: string = 'Resource already exists') =>
    new AppError(message, 409);

export const ValidationError = (messagee: string = 'Validation failed') =>
    new AppError(messagee, 422);