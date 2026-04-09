import { type Request, type Response, type NextFunction } from 'express';
import { verifyToken } from '../utils/token.service.js';
import User from '../models/UserModel.js';
import { UnauthorizedError, ForbiddenError } from '../utils/AppError.js';
import { catchAsync } from '../utils/catchAsync.js';

// Extend Express Request interface to include user property
declare global {
    namespace Express {
        interface Request {
            user?: any;
        }
    }
}

//Middleware to protect routes
export const protect = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
        let token;

        if(
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer') 
        ){
            token = req.headers.authorization.split(' ')[1];
        }
        if(!token) {
            throw UnauthorizedError('Please login to access this resource');
        }

        //Verify token
        const decoded = verifyToken(token);

        //Check if user still exists
        const user = await User.findById(decoded.id).select('-password');
        if(!user) {
            throw UnauthorizedError('User no longer exixts');
        }
        // Attach user to request object
        req.user = user;
        next();
    }
);

// Restrict to specific roles
export const restrictTo = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            throw UnauthorizedError('Please login to access this resource');
        }

        if(!roles.includes(req.user.role)) {
            throw ForbiddenError('You do not have permission to perform this action');
        }

        next();
    };
};

export const optionalAuth = catchAsync(
    async (req: Request, res: Response, next:NextFunction) => {
        let token;

        if(
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer')   
        ){
            token = req.headers.authorization.split('')[1];
        }

        if(token) {
            try{
                const decoded = verifyToken(token);
                const user = await User.findById(decoded.id).select('-password');
                if(user) {
                    req.user = user;
                }
            } catch(error) {
                console.error('Optional auth failed:', error);
            }
        }
        next();
    }
);
