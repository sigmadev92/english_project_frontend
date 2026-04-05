import InfoDiv from "./Info";
import NavbarRight from "./Right";

const Navbar = () => {
  return (
    <header className="extreme theme fixed top-0 w-full box-border px-4 py-2 border-b z-10">
      <InfoDiv />
      <NavbarRight />
    </header>
  );
};

export default Navbar;
