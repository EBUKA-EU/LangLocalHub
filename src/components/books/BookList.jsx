function BookList({ books }) {
  return (
    <>
      <h2>Current Book List</h2>
      <ul>
        {books.map((book) => {
          return <li key={book.id}>{book.title}</li>;
        })}
      </ul>
    </>
  );
}

export default BookList;
