import React from "react";
import About from "../../components/About";

//content
import { aboutUS } from "../../content/About";
import { coreValue } from "../../content/About";

const page = () => {
  return (
    <div>
      <About aboutUS={aboutUS} coreValue={coreValue}/>
    </div>
  );
};

export default page;
