import { Category } from "../../category/model/category";
import { Author } from "../../author/model/author";

export class Game {
    id: number;
    title: string;
    age: number;
    category: Category;
    author: Author;
}
