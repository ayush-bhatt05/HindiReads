import React from 'react'
import InputField from './InputField'
import SelectField from './SelectField'
import { useForm } from 'react-hook-form';
import { useAddBookMutation } from '../../../redux/features/books/booksApi';
import Swal from 'sweetalert2';

const genres = [
  { value: '', label: 'Choose a Genre' },
  { value: 'business', label: 'Business' },
  { value: 'fiction', label: 'Fiction' },
  { value: 'horror', label: 'Horror' },
  { value: 'adventure', label: 'Adventure' },
  { value: 'romance', label: 'Romance' },
  { value: 'science', label: 'Science' },
  { value: 'self-help', label: 'Self Help' },
  { value: 'biography', label: 'Biography' },
]

const AddBook = () => {
    const { register, handleSubmit, reset } = useForm({
      defaultValues: {
        language: "Hindi",
        publisher: "HindiReads",
        coverImage: "generated",
        coverColor: "#1A73E8",
        stock: 25,
        pages: 240,
      }
    });
    const [addBook, { isLoading }] = useAddBookMutation()

    const onSubmit = async (data) => {
        const newBookData = {
            ...data,
            trending: Boolean(data.trending),
            oldPrice: Number(data.oldPrice),
            newPrice: Number(data.newPrice),
            pages: Number(data.pages),
            stock: Number(data.stock),
        }
        try {
            await addBook(newBookData).unwrap();
            Swal.fire({
                title: "Book added",
                text: "Your book has been uploaded successfully.",
                icon: "success",
                confirmButtonColor: "#1A73E8",
              });
              reset();
        } catch (error) {
            console.error(error);
            Swal.fire({ icon: "error", title: "Failed", text: "Failed to add book. Please try again." })   
        }
    }

  return (
    <div className="premium-panel mx-auto max-w-3xl p-5 md:p-8">
      <h2 className="text-2xl font-black text-ink dark:text-white">Add New Book</h2>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Add dynamic book data to MongoDB. Use coverImage as generated for automatic premium covers.</p>

      <form onSubmit={handleSubmit(onSubmit)} className='mt-6 grid gap-x-4 md:grid-cols-2'>
        <InputField label="Title" name="title" placeholder="Enter book title" register={register} />
        <InputField label="Author" name="author" placeholder="Author name" register={register} />
        <div className="md:col-span-2">
          <InputField label="Description" name="description" placeholder="Enter book description" type="textarea" register={register} />
        </div>
        <SelectField label="Genre" name="category" options={genres} register={register} />
        <InputField label="Language" name="language" placeholder="Hindi" register={register} />
        <InputField label="Publisher" name="publisher" placeholder="Publisher" register={register} />
        <InputField label="Pages" name="pages" type="number" placeholder="240" register={register} />
        <InputField label="Stock" name="stock" type="number" placeholder="25" register={register} />
        <InputField label="Cover Color" name="coverColor" placeholder="#1A73E8" register={register} />
        <InputField label="Old Price" name="oldPrice" type="number" placeholder="Old Price" register={register} />
        <InputField label="New Price" name="newPrice" type="number" placeholder="New Price" register={register} />
        <InputField label="Cover Image" name="coverImage" placeholder="generated, book-1.png, or image URL" register={register} />

        <div className="mb-4 flex items-center md:col-span-2">
          <label className="inline-flex items-center rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-slate-950">
            <input
              type="checkbox"
              {...register('trending')}
              className="rounded text-primary focus:ring-blue-500"
            />
            <span className="ml-2 text-sm font-bold text-slate-700 dark:text-slate-200">Trending</span>
          </label>
        </div>

        <button type="submit" className="btn-primary md:col-span-2" disabled={isLoading}>
          {isLoading ? "Adding..." : "Add Book"}
        </button>
      </form>
    </div>
  )
}

export default AddBook
