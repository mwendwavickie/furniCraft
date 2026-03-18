import jwt from 'jsonwebtoken';
import { env } from 'env';
import { UnathorizedError } from './AppError.js';

interface TokenPayload {
    id: string;
    email: string;
    role: string;
}

export const verifyToken = (token: string): TokenPayload => {
    try {
        const decoded = jwt.verify(token, env.JWT_SECRET) as TokenPayload;
        return decoded;
    } catch (error) {
        throw UnathorizedError('Invalid or expired token');
    }
};
