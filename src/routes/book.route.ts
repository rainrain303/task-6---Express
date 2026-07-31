import { Router } from "express";
import {
    getAllBooks,
    getBookById,
    createBook,
    updateBook, 
    deleteBook,
} from '../controllers/book.controllers';
import { requireAuth } from "../middlewares/auth.middlewares";

const router = Router ();

router.get('/', getAllBooks);
router.get('/:id', getBookById);

router.post('/', requireAuth, createBook);
router.put('/:id', requireAuth, updateBook);
router.delete('/:id', requireAuth, deleteBook);

export default router;