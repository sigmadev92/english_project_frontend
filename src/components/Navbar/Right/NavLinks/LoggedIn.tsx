import { NavLink, useNavigate } from "react-router-dom";
import CustomButton from "../../../ui/CustomButton";
import {
  useAppDispatch,
  useAppSelector,
} from "../../../../redux_toolkit/store/hooks";

import { userActions } from "../../../../redux_toolkit/reducers/userReducer";
import toast from "react-hot-toast";
import { useState } from "react";
import { usersURL } from "../../../../constants/urls/backend";

const LoggedIn = () => {
  const { user } = useAppSelector((state) => state.user);
  const [opened, setOpened] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const links = [
    {
      label: "Home",
      to: "/",
    },
    {
      label: "Dashboard",
      to: "/in/dashboard",
    },
  ];
  const logoutUser = async () => {
    try {
      const response = await fetch(`${usersURL}/signout`, {
        credentials: "include",
      });
      const data = await response.json();
      if (data.success) {
        dispatch(userActions.logoutUser());
        navigate("/out/login");
        toast.success("logged out successfully");
      } else {
        toast.error("failed to Logout");
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to logout");
    }
  };
  return (
    <ul>
      {links.map((ele) => (
        <li>
          <NavLink
            to={ele.to}
            style={({ isActive }) => ({
              textDecoration: isActive ? "2px underline red" : "none",
              textUnderlineOffset: isActive ? "4px" : undefined, // ← OFFSET
            })}
          >
            {ele.label}
          </NavLink>
        </li>
      ))}
      <li className="relative flex items-center">
        <CustomButton
          onClick={() => {
            setOpened((prev) => !prev);
          }}
        >
          <div className="h-6 w-6 center rounded-full bg-black">
            <span className="text-white font-bold">{user?.fullName.at(0)}</span>
          </div>
        </CustomButton>
        {opened && (
          <div className="absolute top-8 rounded-md right-0 bg-white text-black dark:bg-gray-500 dark:text-white text-[12px] p-2 border flex flex-col gap-1 w-[150px] box-border overflow-hidden">
            <span className="font-bold block">{user?.fullName}</span>
            <span>{user?.email}</span>
            <hr />
            <CustomButton
              className="hover:bg-amber-500 px-3 py-1 rounded-sm"
              onClick={logoutUser}
            >
              <span>Logout</span>
            </CustomButton>
          </div>
        )}
      </li>
    </ul>
  );
};

export default LoggedIn;
