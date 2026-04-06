import { useEffect } from "react";
import CustomRouter from "./Router";
import { useAppDispatch, useAppSelector } from "../redux_toolkit/store/hooks";
import { themeActions } from "../redux_toolkit/reducers/themeReducer";
import userThunkActions from "../redux_toolkit/AsynThunkActions/user";

const App = () => {
  const dispatch = useAppDispatch();
  const { loggedIn } = useAppSelector((state) => state.user);

  useEffect(() => {
    const oldTheme = localStorage.getItem("app_theme-cli");
    dispatch(themeActions.setTheme(oldTheme));
    if (!loggedIn) dispatch(userThunkActions.fetchLoginStatus());
  }, []);
  return <CustomRouter />;
};

export default App;
