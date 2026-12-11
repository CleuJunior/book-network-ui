import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookService } from '../book-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-book-form',
  styleUrl: './book-form.scss',
  templateUrl: './book-form.html',
})
export class BookForm {
  private readonly editingId: number | null;
  readonly form: ReturnType<FormBuilder['group']>;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly bookService: BookService,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
  ) {
    this.form = this.formBuilder.group({
      title: ['', Validators.required],
      author: ['', Validators.required],
      publicationYear: [0, [Validators.required, Validators.min(0)]],
      available: [true],
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    this.editingId = idParam ? Number(idParam) : null;

    if (this.editingId !== null) {
      const existing = this.bookService.getBookById(this.editingId);
      if (existing) {
        this.form.setValue({
          title: existing.title,
          author: existing.author,
          publicationYear: existing.publicationYear,
          available: existing.available,
        });
      }
    }
  }

  save(): void {
    if (this.form.invalid) {
      return;
    }

    const value = this.form.getRawValue();
    const id = this.editingId;

    if (id !== null) {
      this.bookService.updateBook({ id, ...value });
    } else {
      this.bookService.addBook(value);
    }

    this.router.navigate(['/books']);
  }
}
