

const Home = () => {
  return (
    <div>
      
      {/* Hero Section */}
      <section className="bg-[url(https://i.ibb.co/wZ9qtQ54/6db6a08046242c265ee4fe6a7935e17a54331b22.png)]
        min-h-[802px] bg-no-repeat bg-center flex flex-col justify-center items-center w-screen">
        {/* playfair-display should be replaced with the font-playfair class defined in tailwind.config.js */}
        <h1 className="text-8xl m-0 flex flex-col items-center font-playfair">
          <span className="-my-3">Best food for</span>
          <span>your taste </span>
        </h1>
        <p className="py-12 text-2xl w-130 text-center">Discover delectable cuisine and unforgettable moments in our welcoming, culinary haven.</p>

        <section className="">
          <button className="rounded-full py-5 px-6 font-bold cursor-pointer bg-[#AD343E] hover:bg-[#adADAD] text-white ">
            Book a Table
          </button>
          <button className="border-2 rounded-full py-5 px-6 font-bold cursor-pointer hover:bg-[#dbdfda]">
            Explore Menu
          </button>
        </section>
      </section>
      <div
  className="hero min-h-screen"
  style={{
    backgroundImage:
      "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
  }}
>
  <div className="hero-overlay"></div>
  <div className="hero-content text-neutral-content text-center">
    <div className="max-w-md">
      <h1 className="mb-5 text-5xl font-bold">Hello there</h1>
      <p className="mb-5 font-Playfair">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id.
      </p>
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>
    </div>
  );
};

export default Home;