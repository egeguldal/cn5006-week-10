const express = require("express");
const cors = require("cors");
const Books = require("./BooksSchema");
const connectDB = require("./MongoDBConnect");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());

app.get("/", (req, res) => {
    res.send("This is default");
});

async function startServer() {
    await connectDB();

    app.listen(5000, () => {
        console.log("Server running on port 5000");
    });
}

app.get("/allbooks", async (req, res) => {
    try {
        const books = await Books.find();
        return res.json(books);
    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});

app.get("/getbook/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const book = await Books.findById(id);

        if (!book) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        return res.json(book);

    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});

app.post("/addbooks", async (req, res) => {
    try {
        const newbook = new Books(req.body);

        await newbook.save();

        return res.status(200).json({
            books: "book added successfully"
        });

    } catch (error) {
        return res.status(400).json({
            error: error.message
        });
    }
});

app.post("/updatebook/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const update = {
            booktitle: req.body.booktitle,
            PubYear: req.body.PubYear,
            author: req.body.author,
            Topic: req.body.Topic,
            formate: req.body.formate
        };

        const updatedBook = await Books.findByIdAndUpdate(
            id,
            { $set: update },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedBook) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        return res.status(200).json({
            message: "Book updated successfully",
            book: updatedBook
        });

    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});

app.post("/deleteBook/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const deletedBook = await Books.findByIdAndDelete(id);

        if (!deletedBook) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        return res.status(200).send("Book Deleted");

    } catch (error) {
        return res.status(500).json({
            error: error.message
        });
    }
});

startServer();