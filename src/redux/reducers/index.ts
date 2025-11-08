import ModalReducer from "./ModalSlice.ts";
import WordReducer from "./WordSlice.ts";
import SettingsReducer from "./SettingsSlice.ts";

export const reducer = {
  modal: ModalReducer,
  word: WordReducer,
  settings: SettingsReducer,
};
