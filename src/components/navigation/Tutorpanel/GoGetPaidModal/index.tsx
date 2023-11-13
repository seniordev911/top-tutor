import React, { FC } from "react";
import { useRouter } from "next/router";
import { default as MUIDialog } from "@mui/material/Dialog";

import styles from "./index.module.scss";

import Button from "@/components/based/Button";

interface IGoGetPaidModal {
  open: boolean;
  setOpen: (value: boolean) => void;
}

const GoGetPaidModal: FC<IGoGetPaidModal> = ({ open, setOpen }) => {
  const onClose = () => {
    setOpen(false);
  };
  const route = useRouter();
  return (
    <>
      <MUIDialog
        open={open}
        onClose={onClose}
        className={styles.go_get_paid_modal}
      >
        <div className={styles.dialog_content}>
          <h2>Please save bank info for get paid.</h2>
          <div className={styles.button_wrap}>
            <Button onClick={() => route.push("/tutorpanel/getpaid")}>
              Click Here
            </Button>
          </div>
        </div>
      </MUIDialog>
    </>
  );
};

export default GoGetPaidModal;
