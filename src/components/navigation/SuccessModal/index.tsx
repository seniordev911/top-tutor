import React, { useContext } from "react";
import { default as MUIDialog } from "@mui/material/Dialog";
import Image from "next/image";

import styles from "./index.module.scss";

import { AppContext, AppContextType } from "@/context/AppContext";
import SuccessImage from "@/assets/images/modal/success-modal-header.png";

const SuccessModal = () => {
  const { successModalOpened, setSuccessModalOpened } = useContext(
    AppContext
  ) as AppContextType;
  const onClose = () => {
    setSuccessModalOpened(false);
  };
  return (
    <MUIDialog
      open={successModalOpened}
      onClose={onClose}
      className={styles.success_modal}
    >
      <div className={styles.content}>
        <Image src={SuccessImage} alt="success" />
        <p>
          We will reach out to you shortly from “888-819-4833” with more
          information.
        </p>
      </div>
    </MUIDialog>
  );
};

export default SuccessModal;
