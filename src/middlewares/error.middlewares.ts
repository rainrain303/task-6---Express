import {Request, Response, NextFunction} from 'express';

export const errorHandler = (
    err: any, 
    req: Request,
    res:Response,
    next:NextFunction,
) => {
    console.error(`[Error] ${err.message}`);

    const status = err.status || 500;
    const message = err.message || 'terjadi kesalahan pada server';

    res.status(status).json({
        success: false,
        status: status,
        message: message,
    });
};