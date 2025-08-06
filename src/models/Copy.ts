import type { Book } from "./Book"
export class Copy { 
    private book: Book
    private isAvailable = true
    
    constructor(book: Book) {
        this.book = book
    }
    
    public getBook(): Book { 
        return this.book
    }
    public setBook(book:Book): void { 
        this.book = book
    }
        public isCopyAvailabile(): boolean {
        return this.isAvailable;
    }

    public setCopyAvailabile(status: boolean): void {
        this.isAvailable = status;
    }
}