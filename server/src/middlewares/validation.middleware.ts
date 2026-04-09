import { type Request, type Response, type NextFunction } from 'express';
import { validationResult, type ValidationChain } from 'express-validator';
import { ValidationError } from '../utils/AppError.js';

/**
 * Validate request using express-validator
 */
export const validate = (validations: ValidationChain[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
    // Run all validations
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    const formattedErrors = errors.array().map(error => ({
      field: error.type === 'field' ? error.path : 'unknown',
      message: error.msg,
    }));

    next(ValidationError(JSON.stringify(formattedErrors)));
  };
};