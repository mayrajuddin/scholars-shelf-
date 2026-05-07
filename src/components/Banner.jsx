import BannerImg from '../assets/pngwing 1.png'

const Banner = () => {
    return (
        <div className="max-w-4/5 bg-[#F3F3F3] mx-auto flex justify-around items-center py-4 my-8 ">
            <div className="basis-3/6">
                <p className='text-4xl pb-4 '>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p> 
                <button className="btn bg-[#23BE0A] text-white text-xl capitalize py-6">view the list</button>
            </div>
            <div className="">
                <img src={BannerImg} alt="" className="w-4/5" />
            </div>
        </div>
    );
};

export default Banner;