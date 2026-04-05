import { createSlice } from "@reduxjs/toolkit";

const initialState: { theme: "dark" | "light" } = {
  theme: "light",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setTheme: (state, action) => {
      const theme = action.payload;
      state.theme = theme;
      document.documentElement.classList.toggle("dark", theme === "dark");
    },
    toggleTheme: (state) => {
      const theme = state.theme;
      const newTheme = theme === "dark" ? "light" : "dark";
      console.log(newTheme);
      state.theme = newTheme;
      document.documentElement.classList.toggle("dark", newTheme === "dark");
      localStorage.setItem("app_theme_cli", newTheme);
    },
  },
});

const [themeReducer, themeActions] = [themeSlice.reducer, themeSlice.actions];

export { themeActions, themeReducer };
