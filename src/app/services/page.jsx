import Services from "../../components/Services";
import React from "react";
import { servicesContent } from "../../content/Services";

const page = () => {
  return (
    <div>
      <Services servicesContent={servicesContent} />
    </div>
  );
};

export default page;
