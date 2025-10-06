import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoreDB } from '../../utility/addToDB';
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)

const BookDetails = () => {
    const { id } = useParams()
    // console.log(id)
    const data = useLoaderData()
    const singleBook = data.find(book => book.bookId === parseInt(id));
    console.log(singleBook)
    const handleMarkAsRead = (id) => {
        //store with id
        //where to store
        // Array or Collection
        // if data already exist then show alert
        //else data push in array
        addToStoreDB(id)
        MySwal.fire({
            title: "Good job!",
            text: "You clicked the button!",
            icon: "success"
        });
    }
    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">{singleBook.bookName}</h1>
            <img src={singleBook.image} alt={singleBook.bookName} className="w-64 mb-4" />
            <p><strong>Author:</strong> {singleBook.author}</p>
            <p><strong>Publisher:</strong> {singleBook.publisher}</p>
            <p><strong>Category:</strong> {singleBook.category}</p>
            <p><strong>Year:</strong> {singleBook.yearOfPublishing}</p>
            <p><strong>Rating:</strong> {singleBook.rating}</p>
            <button onClick={() => handleMarkAsRead(id)} className='btn btn-accent m-2'>Mar as Read</button>
            <button className='btn btn-info m-2'>Add to Wishlist</button>
        </div>
    );
};

export default BookDetails;