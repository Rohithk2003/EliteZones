import React from "react";
import FilterComponent from "./Filter/FilterComponent";

function ApartmentsComponents({
  filterRef,
  filterInView,
}: {
  filterRef: (node?: Element | null) => void;
  filterInView: boolean;
}) {
  return (
    <div
      ref={filterRef}
      className={`transition-opacity duration-700 ${filterInView ? "opacity-100" : "opacity-0"}`}
    >
      <FilterComponent />
    </div>
  );
}

export default ApartmentsComponents;
