import type { FC } from "react";
import { useAppSelector } from "../../hooks";
import InfoModal from "@components/Modal/InfoModal.tsx";
import StatsModal from "@components/Modal/StatsModal.tsx";
import SettingsModal from "@components/Modal/SettingsModal.tsx";

const Modal: FC = () => {
  const { infoModal, statsModal, settingsModal } = useAppSelector(
    (state) => state.modal,
  );

  return (
    <>
      {infoModal && <InfoModal />}
      {statsModal && <StatsModal />}
      {settingsModal && <SettingsModal />}
    </>
  );
};

export default Modal;
