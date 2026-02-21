import { Box, Image, Text } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const SingleAbsolute = ({ props }) => {
  const [page, setPage] = useState("left");
  const [random,setRandom] = useState(0)

  const { onOpen,price,img } = props;

  function handlePayment() {
    onOpen();
  }
  useEffect(()=>{
   setRandom( (Math.random()*20).toFixed())
  },[])


  return (
    <div className="xl:border text-white  xl:text-black xl:border-white xl:max-w-[320px] xl:shadow-md shadow-neutral-800  xl:bg-white">
      <div>
        <div>
          <Image src={img} />
          
        </div>
        <div className="flex justify-around font-semibold text-sm h-[48px] items-center ">
          <div
            onClick={() => setPage("left")}
            className={`cursor-pointer text-center w-full border-b-[1px] ${
              page === "left"
                ? "border-b-3 border-black text-white xl:text-black"
                : undefined
            }`}
          >
            Personal
          </div>
          <div
            onClick={() => setPage("right")}
            className={`cursor-pointer w-full text-center border-b-[1px] items-center ${
              page === "right"
                ? "border-b-3 text-white xl:text-black border-black "
                : undefined
            }`}
          >
            Teams
          </div>
        </div>
      </div>
      <div className="px-[100px]">
        <div>
          <h3 className="font-serif font-bold max-w-[250px] py-1 ">
            Subscribe to SRM's top courses
          </h3>
          <p className="text-[10px] " >
            Get this course, plus 8,000+ of our top-rated courses with Personal
            Plan{" "}
          </p>
          <button className="bg-fuchsia-700  w-full py-[7px] font-semibold my-2" onClick={handlePayment}>
            Start subscription
          </button>
        </div>
      </div>
    </div>
  );
};

export default SingleAbsolute;
