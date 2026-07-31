import { Request, Response, NextFunction } from 'express';
import { error } from 'node:console';

export interface Book {
    id:number;
    title:string;
    author:string;
    year:number;   
}
let books: Book[] =[
 {
    id:1,
    title:'malioboro',
    author:'sky',
    year:2023,
},
{
    id:2,
    title:'angkasa',
    author:'wlnnur',
    year:2021,
},
];

export const getAllBooks = (req: Request, res:Response, next:NextFunction) => {
    try {
        res.status(200).json({ data: books });
    } catch (error) {
        next(error);
    }
};

export const getBookById = (req: Request, res:Response, next:NextFunction) => {
    try {
        const bookId = parseInt(req.params.id as string);
        const book = books. find((b) => b.id === bookId);

        if (!book){
            const error = new Error ('Buku tidak dapat di temukan');
            (error as any).status = 404;
            throw error;
        }

        res.status(200).json({data:book});
    } catch (error) {
        next (error);
    }
};

export const createBook =(req: Request, res:Response, next:NextFunction) => {
    try{
        const{title, author, year}=req.body;

        const newId = books.length > 0? books[books.length -1].id + 1 : 1;

        const newBook: Book = {
            id: newId, 
            title,
            author,
            year: Number(year),
        };

        books.push(newBook);
        res.status(201).json({
            message: 'buku berhasil di tambahkan!',
            data: newBook,
        });
    } catch (error){
        next(error);
    }
};

export const updateBook = (req: Request, res:Response, next:NextFunction) => {
    try{
        const bookId = parseInt(req.params.id as string);
        const bookIndex = books.findIndex((b) => b.id === bookId);

        if (bookIndex === -1) {
            const error = new Error('buku tidak dapat ditemukan');
            (error as any).status = 404;
            throw error;
        }

        const{title, author, year} = req.body;

        books[bookIndex]={
            id:bookId,
            title: title || books[bookIndex].title,
            author: author || books[bookIndex].author,
            year: year ? Number(year) : books[bookIndex].year,
        };

        res.status(200).json({
            message: 'buku sudah berhasil di perbarui',
            data: books[bookIndex],
        });
    } catch (error) {
        next(error);
    }
};

export const deleteBook = (req: Request, res:Response, next:NextFunction) => {
    try{
        const bookId = parseInt(req.params.id as string);
        const bookIndex = books.findIndex((b) => b.id === bookId);

        if (bookIndex === -1){
            const error = new Error('buku tidak dapat di temukan');
            (error as any).status = 404;
            throw error; 
        } 
        books.splice(bookIndex, 1);
        res.status(200).json({message:'buku berhasil di hapus'});
    } catch (error) {
        next(error);
    }
};