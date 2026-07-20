import express, { Request, Response } from'express';

const app = express();
const PORT = 3000;

app.use(express.json());

interface Book {
    id: number;
    title:string;
    author:string;
    year:number;
}

let books:Book[] =[
    {
        id:1,
        title:"canva",
        author:"martabakkolor",
        year:2022
    },
    {
        id:2,
        title:"ardes",
        author:"eskrimcoklat",
        year:2021
    }
];

app.get('/books', (req: Request, res:Response) => {
    res.status(200).json({ data: books});
});

app.get('/books/:id',(req:Request, res:Response) => {
    const bookId = parseInt(req.params.id as string);
    const book = books.find(b => b.id === bookId);

    if (!book){
        return res.status(404).json({ message: "buku tidak dapat di temukan"});
    }

    res.status(200).json({ data: book });
});

app.post('/books', (req:Request, res:Response)=>{
    const { title, author, year} = req.body;
    const newId = books.length > 0 ? books[books.length - 1].id + 1 : 1;

    const newBook: Book = {
        id: newId,
        title, 
        author,
        year:year
    };

    books.push(newBook);
    res.status(201).json({ message: "buku berhasil di tambahkan"});
});

app.put('/books/:id', (req: Request, res: Response) => {
    const bookId = parseInt(req.params.id as string);
    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex === -1) {
        return res.status(404).json({ message: "Buku tidak dapat ditemukan" });
    }

    const { tittle, author, year } = req.body;

    books[bookIndex] = {
        id: bookId,
        title: tittle || books[bookIndex].title,
        author: author || books[bookIndex].author,
        year: year || books[bookIndex].year
    };

    res.status(200).json({ message: "Buku sudah berhasil diperbarui"});
});

app.delete('/books/:id', (req: Request, res: Response) => {
    const bookId = parseInt(req.params.id as string);
    const bookIndex = books.findIndex(b => b.id === bookId);

    if (bookIndex === -1) {
        return res.status (404).json({ message: "Buku tidak ditemukan" });
    }

    books.splice(bookIndex, 1);
    res.status(200).json({ message: "Buku berhasil dihapus" });
});

app.listen (PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
