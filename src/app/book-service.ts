import { Injectable } from '@angular/core';
import { Book } from './book';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private readonly books: Book[] = [
    {
      id: 1,
      title: 'The Hobbit',
      author: 'J.R.R. Tolkien',
      publicationYear: 1937,
      available: true,
    },
    {
      id: 2,
      title: 'The Fellowship of the Ring',
      author: 'J.R.R. Tolkien',
      publicationYear: 1954,
      available: false,
    },
    {
      id: 3,
      title: 'A Game of Thrones',
      author: 'George R.R. Martin',
      publicationYear: 1996,
      available: true,
    },
    {
      id: 4,
      title: 'The Name of the Wind',
      author: 'Patrick Rothfuss',
      publicationYear: 2007,
      available: true,
    },
    {
      id: 5,
      title: 'Mistborn: The Final Empire',
      author: 'Brandon Sanderson',
      publicationYear: 2006,
      available: false,
    },
    {
      id: 6,
      title: 'The Way of Kings',
      author: 'Brandon Sanderson',
      publicationYear: 2010,
      available: true,
    },
    {
      id: 7,
      title: 'The Lies of Locke Lamora',
      author: 'Scott Lynch',
      publicationYear: 2006,
      available: true,
    },
    {
      id: 8,
      title: 'The Blade Itself',
      author: 'Joe Abercrombie',
      publicationYear: 2006,
      available: false,
    },
    {
      id: 9,
      title: 'Elantris',
      author: 'Brandon Sanderson',
      publicationYear: 2005,
      available: true,
    },
    {
      id: 10,
      title: 'The Eye of the World',
      author: 'Robert Jordan',
      publicationYear: 1990,
      available: true,
    },
  ];

  getBooks(): Book[] {
    return this.books;
  }

  getBookById(id: number): Book | undefined {
    return this.books.find((b) => b.id === id);
  }

  addBook(book: Omit<Book, 'id'>): void {
    const nextId = Math.max(...this.books.map((b) => b.id), 0) + 1;
    this.books.push(
      new Book(nextId, book.title, book.author, book.publicationYear, book.available),
    );
  }

  updateBook(updated: Book): void {
    const index = this.books.findIndex((book) => book.id === updated.id);
    if (index !== -1) {
      this.books[index] = updated;
    }
  }
}
