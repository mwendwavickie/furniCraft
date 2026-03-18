import dotenv from 'dotenv';

dotenv.config();

export const env = {
    Node_ENV: process.env.NODE_ENV || 'development',
    PORT: parseInt(process.env.PORT || '5000', 10),

    MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/furnicraft',
    JWT_EXPIRE: process.env.JWT_EXPIRE || '7d',
    JWT_SECRET: process.env.JWT_SECRECT,

    EMAIL_HOST: process.env.EMAIL_HOST,
    EMAIL_PORT: parseInt(process.env.EMAIL_PORT || '587', 10),
    EMAIL_USER: process.env.EMAIL_USER,
    EMAIL_PASS: process.env.EMAIL_PASS,
    
    FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3000',
    
    RATE_LIMIT_WINDOW: parseInt(process.env.RATE_LIMIT_WINDOW || '15', 10),
    RATE_LIMIT_MAX: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
    } as const;

    // Validate required environment variables
    const requiredEnvVars = ['MONGODB_URI', 'JWT_SECRET'] as const;
    for (const envVar of requiredEnvVars) {
        if (!process.env[envVar]) {
            throw new Error(`Environment variable ${envVar} is required`);
    }
}