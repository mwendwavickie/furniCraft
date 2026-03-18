import jwt from 'jsonwebtoken';
import { env } from '../config/environment.js';
import { UnathorizedError } from './AppError.js';

interface TokenPayload {
    id: string;
    email: string;
    role: string;
}

export const verifyToken = (token: string): TokenPayload => {
    try {
        if (!env.JWT_SECRET) {
            throw UnathorizedError('JWT secret is not configured');
        }
        const decoded = jwt.verify(token, env.JWT_SECRET) as unknown as TokenPayload;
        if (!decoded || typeof decoded !== 'object' || !('id' in decoded) || !('email' in decoded) || !('role' in decoded)) {
            throw UnathorizedError('Invalid token payload');
        }
        return decoded;
    } catch (error) {
        throw UnathorizedError('Invalid or expired token');
    }
};
