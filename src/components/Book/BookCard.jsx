import { Link } from "react-router";


const BookCard = ({data}) => {
    const {image,bookName,bookId} =data
    // console.log(data);
  return (
    <Link to={`/bookDetails/${bookId}`}>
    <div className="card w-96 border border-zinc-300 ">
      <figure className=" bg-[#F3F3F3] p-10 rounded-xl m-6">
        <img
          src={image}
          alt="Shoes"
          className="h-41.5"
        />
      </figure>
      <div className="card-body ">
        <div> <span></span> <span></span></div>
        <h2 className="card-title">{bookName}</h2>
        <small>By: Anwar islam</small>
        <div className="flex justify-between">
          <div> fiction</div>
          <div>5.00 😒</div>
        </div>
      </div>
    </div></Link>
  );
};

export default BookCard;
