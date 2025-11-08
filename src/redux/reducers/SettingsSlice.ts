import { createSlice } from "@reduxjs/toolkit";

type SettingsState = {
  darkMode: boolean;
};
const initialState: SettingsState = {
  darkMode: true,
};

export const SettingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
  },
});

export const { toggleDarkMode } = SettingsSlice.actions;
export default SettingsSlice.reducer;
