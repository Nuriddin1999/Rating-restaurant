import { Card } from "../Card/Card";
import { Restaurant } from "../../api";
import "./Restuarants.css";

type TProps = {
  restaurants: Restaurant[];
  onChangeRaiting: ({ id, raiting }: { id: string; raiting: number }) => void;
};

export const Restaurants = ({ restaurants, onChangeRaiting }: TProps) => {
  return (
    <ul className="restuarant-list">
      {restaurants.map((item) => (
        <li className="restuarant-list__item" key={item.id}>
          <Card
            name={item.name}
            description={item.description}
            rating={item.raiting}
            url={item.url}
            onChangeRating={(newRating) =>
              onChangeRaiting({ id: item.id, raiting: newRating })
            }
          />
        </li>
      ))}
    </ul>
  );
};
