import { useLoaderData } from "react-router";
import BookCard from "../../components/Book/BookCard";
import { Suspense } from "react";

const Books = () => {
  const books = useLoaderData();
  return (
    <div className="max-w-4/5 mx-auto">
      <h4> Read your Books</h4>
      <Suspense fallback={<span> loading...</span>}>
        <div className="flex flex-wrap gap-4">
          {books.map((b) => (
            <BookCard key={b.bookId} data={b}></BookCard>
          ))}
        </div>
      </Suspense>
    </div>
  );
};

export default Books;
