import { useEffect } from "react";
import CustomRouter from "./Router";
import { useAppDispatch } from "../redux_toolkit/store/hooks";
import { themeActions } from "../redux_toolkit/reducers/themeReducer";

const App = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const oldTheme = localStorage.getItem("app_theme-cli");
    dispatch(themeActions.setTheme(oldTheme));
  }, []);
  return <CustomRouter />;
};

export default App;
