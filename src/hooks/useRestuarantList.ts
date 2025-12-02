import { getRestaurants, Restaurant } from "../api";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "../queryClient";

type Response = {
  data: Restaurant[] | undefined;
  isError: boolean;
  isLoading: boolean;
};

export const useRestaurantList = (): Response => {
  const { data, isError, isLoading } = useQuery(
    {
      queryKey: ["restuarants"],
      queryFn: getRestaurants,
    },
    queryClient
  );

  return { data, isError, isLoading };
};