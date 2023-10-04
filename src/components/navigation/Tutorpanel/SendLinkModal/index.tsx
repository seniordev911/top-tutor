import React, { useState, FC } from "react";
import { default as MUIDialog } from "@mui/material/Dialog";

import styles from "./index.module.scss";

import Button from "@/components/based/Button";

interface ISendLinkModal {
  open: boolean;
  setOpen: (value: boolean) => void;
}

const SendLinkModal: FC<ISendLinkModal> = ({ open, setOpen }) => {
  const onClose = () => {
    setOpen(false);
  };
  return (
    <MUIDialog open={open} onClose={onClose} className={styles.send_link_modal}>
      <div className={styles.dialog_content}>
        <h2>Send Link</h2>
        <p>
          Send <span>"Ethan Smith"</span> a link to join this online session to
          Phone number <span>(555) 987-6543</span> and Email{" "}
          <span>ethan.smith@example.com</span>
        </p>
        <div className={styles.button_wrap}>
          <Button theme="white">No</Button>
          <Button>Yes</Button>
        </div>
      </div>
    </MUIDialog>
  );
};

export default SendLinkModal;
