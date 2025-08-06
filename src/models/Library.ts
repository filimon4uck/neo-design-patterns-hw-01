import type { Book } from "./Book";
import type { Author } from "./Author";
import type { Copy } from "./Copy";
import type { Reader } from "./Reader";

export class Library { 
    private books: Book[] = [];
    private authors: Author[] = [];
    private copies: Copy[] = [];
    private readers: Reader[] = [];


     public addBook(book: Book): void {
        this.books.push(book);
    }

    public addAuthor(author: Author): void {
        this.authors.push(author);
    }

    public addCopy(copy: Copy): void {
        this.copies.push(copy);
    }

    public addReader(reader: Reader): void {
        this.readers.push(reader);
    }

    public getAvailableCopies(): Copy[] {
        return this.copies.filter(copy => copy.isCopyAvailabile());
    }

    public findBooksByAuthor(author: Author): Book[] {
        return this.books.filter(book => book.getAuthor().getName() === author.getName());
    }
} 