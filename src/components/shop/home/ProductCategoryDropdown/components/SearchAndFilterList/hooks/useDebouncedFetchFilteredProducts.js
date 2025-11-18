import { useRef, useContext } from "react";
import { HomeContext } from "../../../../index";
import { productByFilter } from "../../../../../../admin/products/FetchApi";

export const useDebouncedFetchFilteredProducts = () => {
  const { dispatch } = useContext(HomeContext);
  const timeoutRef = useRef(null);

  const fetchFilteredProducts = (data) => {
    const { searchValue, minPrice, maxPrice } = data;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(async () => {
      dispatch({ type: "loading", payload: true });
      try {
        let responseData = await productByFilter({
          search: searchValue,
          min: minPrice,
          max: maxPrice
        });

        if (responseData && responseData.Products) {
          dispatch({ type: "setProducts", payload: responseData.Products });
        }
      } catch (error) {
        console.log(error);
      } finally {
        dispatch({ type: "loading", payload: false });
      }
    }, 700);
  };

  return fetchFilteredProducts;
};
