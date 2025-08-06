import type { Reader } from "../Reader";
import type { Copy } from "../Copy";

export class BorrowService {
    public borrow(reader: Reader, copy: Copy): boolean {
        return reader.borrowCopy(copy)
    }

    public returnBook(reader: Reader, copy: Copy): boolean {
        return reader.returnCopy(copy)
    }
}
