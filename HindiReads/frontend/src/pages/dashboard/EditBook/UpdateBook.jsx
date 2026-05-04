import React, { useEffect } from 'react'
import InputField from '../addBook/InputField'
import SelectField from '../addBook/SelectField'
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { useFetchBookByIdQuery } from '../../../redux/features/books/booksApi';
import Loading from '../../../components/Loading';
import Swal from 'sweetalert2';
import axios from 'axios';
import getBaseUrl from '../../../utils/baseURL';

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

const UpdateBook = () => {
  const { id } = useParams();
  const { data: bookData, isLoading, isError, refetch } = useFetchBookByIdQuery(id);
  const { register, handleSubmit, setValue } = useForm();

  useEffect(() => {
    if (bookData) {
      ['title', 'author', 'description', 'category', 'language', 'publisher', 'trending', 'oldPrice', 'newPrice', 'coverImage', 'coverColor', 'pages', 'stock'].forEach((field) => {
        setValue(field, bookData[field]);
      })
    }
  }, [bookData, setValue])

  const onSubmit = async (data) => {
    const updateBookData = {
      ...data,
      trending: Boolean(data.trending),
      oldPrice: Number(data.oldPrice),
      newPrice: Number(data.newPrice),
      pages: Number(data.pages),
      stock: Number(data.stock),
      coverImage: data.coverImage || "generated",
    };
    try {
      await axios.put(`${getBaseUrl()}/api/books/edit/${id}`, updateBookData, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      })
      Swal.fire({
        title: "Book Updated",
        text: "Your book has been updated successfully.",
        icon: "success",
        confirmButtonColor: "#1A73E8",
      });
      await refetch()
    } catch (error) {
      console.log("Failed to update book.", error);
      Swal.fire({ icon: "error", title: "Failed", text: "Failed to update book." });
    }
  }

  if (isLoading) return <Loading />
  if (isError) return <div className="premium-panel p-8 text-center font-bold text-Favorite">Error fetching book data</div>

  return (
    <div className="premium-panel mx-auto max-w-3xl p-5 md:p-8">
      <h2 className="text-2xl font-black text-ink dark:text-white">Update Book</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-x-4 md:grid-cols-2">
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
        <InputField label="Cover Image" name="coverImage" type="text" placeholder="generated, book-1.png, or image URL" register={register} />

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

        <button type="submit" className="btn-primary md:col-span-2">
          Update Book
        </button>
      </form>
    </div>
  )
}

export default UpdateBook
