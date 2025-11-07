import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type ModalState = {
  infoModal: boolean;
  statsModal: boolean;
  settingsModal: boolean;
};
const initialState: ModalState = {
  infoModal: false,
  statsModal: false,
  settingsModal: false,
};

export const ModalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    modalUpdate: (state, action: PayloadAction<Partial<ModalState>>) => {
      Object.assign(state, action.payload);
    },
  },
});

export const { modalUpdate } = ModalSlice.actions;
export default ModalSlice.reducer;
