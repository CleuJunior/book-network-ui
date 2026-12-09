import { Component } from '@angular/core';
import { Book } from '../book';

@Component({
  imports: [],
  selector: 'app-book-list',
  styleUrl: './book-list.scss',
  templateUrl: './book-list.html',
})
export class BookList {
  protected readonly books: Book[] = [
    {
      id: 1,
      title: 'Dom Casmurro',
      author: 'Machado de Assis',
      publicationYear: 1899,
      available: true,
    },
    {
      id: 2,
      title: 'O Cortiço',
      author: 'Aluísio Azevedo',
      publicationYear: 1890,
      available: false,
    },
    {
      id: 3,
      title: '1984',
      author: 'George Orwell',
      publicationYear: 1949,
      available: true,
    },
  ];
}
