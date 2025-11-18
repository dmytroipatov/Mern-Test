import React, { Fragment } from "react";
import { CategoryList } from "./components/CategoryList";
import { SearchAndFilterList } from "./components/SearchAndFilterList";

const ProductCategoryDropdown = () => {
  return (
    <Fragment>
      <CategoryList />
      <SearchAndFilterList />
    </Fragment>
  );
};

export default ProductCategoryDropdown;