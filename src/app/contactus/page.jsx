import React from "react";
import Contact from "../../components/Contact";
import { Question } from "../../content/FAQ";
import FAQ from "../../components/FAQ";

const page = () => {
  return (
    <div>
      <Contact />
      <FAQ Question={Question} />
    </div>
  );
};

export default page;
