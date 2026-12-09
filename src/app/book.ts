export class Book {
  constructor(
    public id: number,
    public title: string,
    public author: string,
    public publicationYear: number,
    public available: boolean,
  ) {}
}
