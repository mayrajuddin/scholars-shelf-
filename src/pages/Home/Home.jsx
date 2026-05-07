import { useLoaderData } from "react-router";
import Banner from "../../components/Banner";
import Books from "../Books/Books";

const Home = () => {
    const books= useLoaderData() 
    console.log(books);
  return (
    <div>
      <Banner />
      <Books books={books} />
    </div>
  );
};

export default Home;
