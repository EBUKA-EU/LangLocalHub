import { useEffect, useState } from "react";
import BookList from "../components/books/BookList";

function Books() {
  const [books, setBooks] = useState([]);

  //retrieve books data from API
  useEffect(() => {
    async function getData() {
      try {
        //fetch the books data from the API endpoint
        const response = await fetch("http://localhost:3000/books");
        const data = await response.json();
        setBooks(data);
      } catch (error) {
        console.error("Error fetching books data:", error);
      }
    }
    getData();
    console.log("Use effect was called");
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold">Books</h1>
      <p> Welcome to the admin Books section</p>
      <BookList books={books} />
    </div>
  );
}

export default Books;
