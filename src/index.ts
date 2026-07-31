import express from 'express';
import bookRoute from './routes/book.route';
import { errorHandler } from './middlewares/error.middlewares';

const app = express();
const PORT = 3001;

app.use(express.json());

app.use('/api/books',bookRoute);

app.use('*splat', (req, res, next) => {
    const err=new Error (`rute ${req.originalUrl} tidak di temukan`);
    (err as any).status=404;
    next(err);
});

app.use (errorHandler);

app.listen(PORT, () => {
    console.log(`server berjalan di http://localhost:${PORT}`);
});