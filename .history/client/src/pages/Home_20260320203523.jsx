import React from "react";
import Carousel from "../components/Carousel";
import ShopBy from "../components/ShopBy";
import GenInfo, { Brands } from "../components/GenInfo";

const Home = () => {
  return (
    <div className="max-w-screen-xl xs:w-[95vw] xs:max-w-[95vw] md:w-full mx-auto ">
      <Carousel />
      <GenInfo />
      <Brands />
      <div className="md:w-full md:max-w-full xs:mx-2  sm:mx-auto ">
        <div className="child:ring-white">
          <Brands title="Best Seller"  />
        </div>
        <div className="child:ring-white">
          <Brands title="Best Seller"  />
        </div>
        
      </div>
    </div>
  );
};

export default Home;
