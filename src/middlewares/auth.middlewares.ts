import { Request, Response, NextFunction } from "express";

export const requireAuth = (req:Request, res:Response, next:NextFunction) => {
    try{
        const authHeader = req.headers['authorization'];

        if(authHeader !== 'rahasia'){
            const error = new Error('akses di tolak: Header authotization tidak valid');
            (error as any).status = 401;
            throw error; 
        }

        next();
    }catch (error){
        next (error);
    }
};