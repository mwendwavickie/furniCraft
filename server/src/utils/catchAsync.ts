import { type Request, type Response, type NextFunction } from 'express';


export const catchAsync = <T extends (...args: any[]) => Promise<any>>(fn: T) => {
    return (req: Request, ress:Response, next: NextFunction): void => {
        fn(req, ress, next).catch(next);
    };
};