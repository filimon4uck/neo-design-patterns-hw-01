import type {Author} from "./Author"
export abstract class AbstractBook { 
    protected title: string;
    protected year: number;
    protected author: Author;
    
    constructor(title: string, year: number, author: Author) {
        this.title = title
        this.year = year
        this.author = author
    }
    
    public getTitle(): string {
        return this.title;
    }

    public getYear(): number {
        return this.year;
    }

    public getAuthor(): Author {
        return this.author;
    }

    public setTitle(title: string): void {
        this.title = title;
    }

    public setYear(year: number): void {
        this.year = year;
    }

    public setAuthor(author: Author): void {
        this.author = author;
    }

    abstract getDescription():string
}