
import React from "react";
import Link from "next/link";

const NotFound = () => {
  return (
    <section>
      <h2 className="text-4xl font-bold text-white mt-48 text-center lg:text-center">
        Sorry, Page Not Found<br></br><br></br>
        <Link href='/' className="bg-blue-500 hover:bg-blue-700 text-white font-bold  px-4 rounded-full"> Return Home</Link>
      </h2>
      
    </section>
  );
};

export default NotFound;
