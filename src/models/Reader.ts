import type { Copy } from "./Copy"
export class Reader { 
    private id: string
    private name: string
    private borrowedCopies: Copy[] = [];
    
    constructor(id: string, name: string) { 
        this.id = id
        this.name = name
    }

    public getId(): string {
        return this.id;
    }

    public getName(): string {
        return this.name;
    }

    public getBorrowedCopies(): Copy[] {
        return this.borrowedCopies;
    }

     public setName(name: string): void {
        this.name = name;
    }
     public borrowCopy(copy: Copy): boolean {
         if (copy.isCopyAvailabile()) {
             this.borrowedCopies.push(copy);
             copy.setCopyAvailabile(false);
             return true
        } else {
             return false
         }
    }
     public returnCopy(copy: Copy): boolean {
        const index = this.borrowedCopies.indexOf(copy);
        if (index !== -1) {
            this.borrowedCopies.splice(index, 1);
            copy.setCopyAvailabile(true);
            return true
        } else {
            return false
        }
    }
}