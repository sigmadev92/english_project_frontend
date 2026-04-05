import NavLinks from "./NavLinks";
import Utilities from "./utilities";

const NavbarRight = () => {
  return (
    <div className="flex gap-4 items-center">
      <Utilities />
      <NavLinks />
    </div>
  );
};

export default NavbarRight;
