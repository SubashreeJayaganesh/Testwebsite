import Pricings from "../../components/Pricings";
import React from "react";
import { tiers } from "../../content/Pricings";

const page = () => {
  return (
    <div>
      <Pricings tiers={tiers} />
    </div>
  );
};

export default page;
