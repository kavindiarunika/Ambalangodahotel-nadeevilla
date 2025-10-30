// Gallery.jsx
import React from "react";
import { motion } from "framer-motion";
import { home } from "../assets/assets";

const Home = () => {
  
  const images = Object.values(home);

  return (
    <div className="p-4 md:p-8 lg:p-12 text-green-400 ">
    <div className="flex flex-row items-center justify-between gap-16 mb-4">
        <h2 className="text-3xl font-bold mb-8 text-center  underline">Home In Ambalangoda </h2>
<div className="fex flex-col gap-4 ">
       
        <h2 className="text-3xl font-bold mb-8 text-center  text-white">{"("}Nade Villa And Tours{")"}</h2>
        <p className="text-xl text-white ">contact us : +94 71 978 0312</p>

</div>
    </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3 gap-4">
        {images.map((img, index) => (
          <motion.div
            key={index}
            className="overflow-hidden rounded-xl shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <img
              src={img}
              alt={`Gallery ${index + 1}`}
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Home;
