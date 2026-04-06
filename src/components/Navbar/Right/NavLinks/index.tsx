import LoggedOut from "./LoggedOut";
import { useAppSelector } from "../../../../redux_toolkit/store/hooks";
import LoggedIn from "./LoggedIn";
const NavLinks = () => {
  const { loggedIn } = useAppSelector((state) => state.user);
  return (
    <nav className="text-[0.8rem]">
      {loggedIn ? <LoggedIn /> : <LoggedOut />}
    </nav>
  );
};

export default NavLinks;
