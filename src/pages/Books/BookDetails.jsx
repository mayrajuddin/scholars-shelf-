import { useLoaderData, useParams } from "react-router";
import { addToLocalStore } from "../../utilities/localStore";

const BookDetails = () => {
  const bookData = useLoaderData();
  const { id } = useParams();
  const getIdData = bookData.find((book) => book.bookId === parseInt(id));
//   console.log(getIdData);
  const { image, bookName, author, publisher, review, tags ,totalPages,yearOfPublishing,rating} = getIdData;

  const handleMarkAsRead = id => {
    addToLocalStore(id)
  }
  return (
    <div className="w-3/4 mx-auto my-8 flex flex-wrap gap-6 ">
      <div className="flex-1 bg-[#F3F3F3] py-16 rounded-xl">
        <img src={image} alt="" className="h-115 mx-auto" />
      </div>
      <div className="flex-1">
        <h3 className="text-4xl font-medium capitalize">{bookName}</h3>
        <div className="">
          <p className="text-xl capitalize py-4">{author}</p>
          <p className="border-y py-3 text-xl border-[#F3F3F3]">{publisher}</p>
          <p className="my-3 text-lg text-justify">
            <b>Review:</b> {review}
          </p>
        </div>
        <div className="border-b-2 pb-4 border-[#F3F3F3]">
          {tags.map((t, i) => (
            <div keys={i} className="mr-3 badge badge-success badge-md">
              {t}
            </div>
          ))}
        </div>
        <div className="">
          <div className="overflow-x-auto">
            <table className="table border-none">
              <tbody>
                <tr>
                  <td className="border-0">Number of Pages : </td>
                  <td className="border-0">{totalPages}</td>
                </tr>
                <tr>
                  <td className="border-0">publisher : </td>
                  <td className="border-0">{publisher}</td>
                </tr>
                <tr>
                  <td className="border-0">Year of Publishing : </td>
                  <td className="border-0">{yearOfPublishing}</td>
                </tr>
                <tr>
                  <td className="border-0">Ratings : </td>
                  <td className="border-0">{rating}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="">
            <button className="btn mr-2" onClick={()=> handleMarkAsRead(id)}>Mark as read</button>
            <button className="btn bg-accent text-white rounded-md">Add to wishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
