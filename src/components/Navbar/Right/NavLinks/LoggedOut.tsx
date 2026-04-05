import { NavLink } from "react-router-dom";

const LoggedOut = () => {
  const items = [
    { label: "Home", to: "/" },
    { label: "Contact", to: "/contact" },
    { label: "About", to: "/about" },
  ];
  return (
    <ul>
      {items.map((ele, idx) => (
        <li key={idx}>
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
    </ul>
  );
};

export default LoggedOut;
