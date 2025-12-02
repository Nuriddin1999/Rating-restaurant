import "./Logo.css";
import LogoIcon from "../../assets/stair.svg?react";

export const Logo = () => {
  return (
    <div className="logo">
      <LogoIcon className="logo__icon" width={16} height={16} />
      <span>Eats</span>
    </div>
  );
};
