import { Component } from '@angular/core';
import { Book } from '../book';
import { BookService } from '../book-service';

@Component({
  imports: [],
  selector: 'app-book-list',
  styleUrl: './book-list.scss',
  templateUrl: './book-list.html',
})
export class BookList {
  protected readonly books: Book[];

  constructor(private readonly  bookService: BookService) {
    this.books = bookService.getBooks();
  }
}
