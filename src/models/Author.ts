import type  {Book} from "./Book"
export class Author { 
    private name: string
    private writenBooks:Book[] = []
    
    constructor(name: string) { 
        this.name = name
    }

    public getName(): string{ 
        return this.name
    }
    public setName(name: string) { 
        this.name = name
    }

    public addBook(book: Book) { 
        this.writenBooks.push(book)
    }
    public deleteBook(title: string): void { 
        this.writenBooks = this.writenBooks.filter(book => book.getTitle() !== title)
    }
    public getWrittenBooks(): Book[] { 
        return this.writenBooks
    }


}