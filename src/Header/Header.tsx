import { Logo } from "../AbstractComponets/Logo/Logo";
import { Profile } from "../AbstractComponets/Profile/Profile";
import "./Header.css";

export const Header = () => {
  return (
    <header>
      <Logo />
      <Profile />
    </header>
  );
};
