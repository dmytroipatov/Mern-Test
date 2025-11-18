import React, { useContext, useState } from "react";

import { SearchInput } from "./SearchInput";
import { PriceInput } from "./PriceInput";
import { HomeContext } from "../../../index";
import { useDebouncedFetchFilteredProducts } from "./hooks/useDebouncedFetchFilteredProducts";
import "../../../style.css";

export const SearchAndFilterList = () => {
  const { data } = useContext(HomeContext);
  const [search, setSearch] = useState("");


  const [minPrice, setMinPrice] = useState(undefined);
  const [maxPrice, setMaxPrice] = useState(undefined);

  const fetchFilteredProducts = useDebouncedFetchFilteredProducts()


  return (
    <div className={`${data.searchDropdown ? "" : "hidden"}`}>
      <SearchInput search={search} setSearch={setSearch} fetchFilteredProducts={(data) => fetchFilteredProducts({ minPrice, maxPrice, ...data })} />
      <hr />
      <PriceInput minPrice={minPrice} maxPrice={maxPrice} setMinPrice={setMinPrice} setMaxPrice={setMaxPrice} fetchFilteredProducts={(data) => fetchFilteredProducts({ searchValue: search, ...data })} />
    </div>
  );
};
