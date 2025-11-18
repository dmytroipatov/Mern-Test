import React, { useCallback, useEffect } from "react";


export const PriceInput = (props) => {
  const { fetchFilteredProducts, minPrice, maxPrice, setMinPrice, setMaxPrice } = props;

  useEffect(() => {
    fetchFilteredProducts({ minPrice, maxPrice });
  }, [minPrice, maxPrice]);

  const handleMinChange = useCallback((event) => {
    if (event.target.value === "") {
      setMinPrice(undefined)

      return;
    }

    const value = Number(event.target.value);

    if (Number.isNaN(value) || value < 0) {
      setMinPrice(undefined);

      return;
    }

    setMinPrice(value);

    if (value > maxPrice) {
      setMinPrice(maxPrice);
    }
  }, [maxPrice]);

  const handleMaxChange = useCallback((event) => {
    if (event.target.value === "") {
      setMaxPrice(undefined)

      return;
    }

    const value = Number(event.target.value);

    if (Number.isNaN(value) || value < 0) {
      setMinPrice(undefined);

      return;
    }
    setMaxPrice(value);
  }, [minPrice]);

  return <div className="w-full flex flex-col mt-4">
    <div className="font-medium py-2">Filter by price</div>
    <div className="flex flex-col space-y-2 w-full lg:w-2/4">

      <div className="flex justify-between gap-1">
        <input
          type="number"
          value={minPrice}
          onChange={handleMinChange}
          className="border px-2 py-1 w-1/2 mr-2"
          min={0}
          max={maxPrice}
        />
        <input
          type="number"
          value={maxPrice}
          onChange={handleMaxChange}
          className="border px-2 py-1 w-1/2 ml-2"
          min={minPrice}
          max={1000}
        />
      </div>
    </div>
  </div>
}