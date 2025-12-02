import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../queryClient";

import { updateRestaurantRaiting } from "../api";
import { useRestaurantList } from "../hooks/useRestuarantList";
import { Restaurants } from "../AbstractComponets/Restuarants/Restuarants";
import { SearchField } from "../AbstractComponets/SearchField/SearchField";
import "./AvailableRestaurants.css";

export const AvailableRestuarants = () => {
  const [value, setValue] = useState("");

  const updateRaitingMutation = useMutation({
    mutationFn: updateRestaurantRaiting,
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ["restuarants"] });
    },
  });

  const handleUpdateRaiting = ({
    id,
    raiting,
  }: {
    id: string;
    raiting: number;
  }) => {
    updateRaitingMutation.mutate({ id, raiting });
  };

  const handleChangeValue = (event: React.ChangeEvent<HTMLInputElement>) =>
    setValue(event.target.value);

  const { data, isError, isLoading } = useRestaurantList();

  const filteredData = data?.filter((item) =>
    item.name.toLocaleLowerCase().includes(value.toLocaleLowerCase())
  );

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Something goes wrong</div>;
  }

  return (
    <div className="available-restaurants">
      <SearchField
        value={value}
        onChange={handleChangeValue}
        placeholder="Search for restaurants"
      />
      {filteredData &&
        (filteredData.length !== 0 ? (
          <Restaurants
            restaurants={filteredData ?? []}
            onChangeRaiting={handleUpdateRaiting}
          />
        ) : (
          <div>No available restaurants</div>
        ))}
    </div>
  );
};
