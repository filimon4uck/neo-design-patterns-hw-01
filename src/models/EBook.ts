import { AbstractBook } from "./AbstractBook";
import type {Author} from "./Author";

export class EBook extends AbstractBook{
    private url: string
    
    constructor(title: string, year: number, author: Author, url: string) { 
        super(title, year, author)
        this.url = url
    }

    public setUrl(url: string):void { 
        this.url = url
    }
    public getUrl():string { 
         return this.url 
    }
    getDescription(): string {
        return `E-book "${this.title}" by ${this.author.getName()} (${this.year}) Available at: ${this.url}`
    }
 }