import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import getBaseUrl from '../../../utils/baseURL'

const  baseQuery = fetchBaseQuery({
    baseUrl: `${getBaseUrl()}/api/books`,
    credentials: 'include',
    prepareHeaders: (Headers) => {
        const token =  localStorage.getItem('token');
        if(token) {
            Headers.set('Authorization', `Bearer ${token}`);
        }
        return Headers;
    }
})

const booksApi = createApi({
    reducerPath: 'booksApi',
    baseQuery,
    tagTypes: ['Books'],
    endpoints: (builder) =>({
        fetchAllBooks: builder.query({
            query: () => "/",
            providesTags: ["Books"]
        }),
        fetchBookById: builder.query({
            query: (id) => `/${id}`,
            providesTags: (result, error, id) => [{ type: "Books", id }],
        }),
        addBook: builder.mutation({
            query: (newBook) => ({
                url: `/create-book`,
                method: "POST",
                body: newBook
            }),
            invalidatesTags: ["Books"]
        }),
        updateBook: builder.mutation({
            query: ({id, ...rest}) => ({
                url: `/edit/${id}`,
                method: "PUT",
                body: rest,
                headers: {
                    'Content-Type': 'application/json'
                }
            }),
            invalidatesTags: ["Books"]
        }),
deleteBook: builder.mutation({
            query: (id) => ({
                url: `/${id}`,
                method: "DELETE"
            }),
            invalidatesTags: ["Books"]
        }),
updateAllPrices: builder.mutation({
            query: (priceRange) => ({
                url: `/update-prices`,
                method: "POST",
                body: priceRange || { minPrice: 200, maxPrice: 1000 }
            }),
            invalidatesTags: ["Books"]
        }),
addReview: builder.mutation({
            query: ({ id, rating, comment, user }) => ({
                url: `/${id}/review`,
                method: "POST",
                body: { rating, comment, user }
            }),
            invalidatesTags: (result, error, { id }) => [{ type: "Books", id }, "Reviews"]
        }),
        fetchAllReviews: builder.query({
            query: () => "/reviews/all",
            providesTags: ["Reviews"]
        }),
        replyToReview: builder.mutation({
            query: ({ bookId, reviewId, comment, adminName }) => ({
                url: `/${bookId}/review/${reviewId}/reply`,
                method: "POST",
                body: { comment, adminName }
            }),
            invalidatesTags: ["Reviews"]
        })
    })
})

export const {useFetchAllBooksQuery, useFetchBookByIdQuery, useAddBookMutation, useUpdateBookMutation, useDeleteBookMutation, useUpdateAllPricesMutation, useAddReviewMutation, useFetchAllReviewsQuery, useReplyToReviewMutation} = booksApi;
export default booksApi;
