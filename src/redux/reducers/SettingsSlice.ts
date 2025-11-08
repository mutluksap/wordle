import { createSlice } from "@reduxjs/toolkit";

type SettingsState = {
  theme: string;
};
const initialState: SettingsState = {
  theme: "dark",
};

export const SettingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.theme = state.theme === "dark" ? "light" : "dark";
    },
  },
});

export const { toggleTheme } = SettingsSlice.actions;
export default SettingsSlice.reducer;
