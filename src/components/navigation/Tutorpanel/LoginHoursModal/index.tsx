import React, { useState, FC } from "react";
import { default as MUIDialog } from "@mui/material/Dialog";
import DatePicker from "react-date-picker";
import TimePicker from "react-time-picker";

import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";
import "react-time-picker/dist/TimePicker.css";
import styles from "./index.module.scss";

import Button from "@/components/based/Button";
import InputField from "@/components/based/InputField";

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

interface ILoginHoursModal {
  open: boolean;
  setOpen: (value: boolean) => void;
}

const LoginHoursModal: FC<ILoginHoursModal> = ({ open, setOpen }) => {
  const [value, onChange] = useState<Value>(new Date());
  const [timeInValue, setTimeInValue] = useState("10:00");
  const [timeOutValue, setTimeOutValue] = useState("22:00");
  const onClose = () => {
    setOpen(false);
  };
  return (
    <MUIDialog
      open={open}
      onClose={onClose}
      className={styles.login_hours_modal}
    >
      <div className={styles.dialog_content}>
        <h2>Login Hours</h2>
        <label>Student Name</label>
        <InputField className={styles.inputFiled} />
        <div className={styles.time_input_group}>
          <div className={styles.date_wrap}>
            <label>Date</label>
            <DatePicker
              onChange={onChange}
              value={value}
              className={styles.date_picker}
            />
          </div>
          <div className={styles.date_wrap}>
            <label>Time In</label>
            <TimePicker
              onChange={setTimeInValue}
              value={timeInValue}
              className={styles.time_picker}
            />
          </div>
          <div className={styles.date_wrap}>
            <label>Time Out</label>
            <TimePicker
              onChange={setTimeOutValue}
              value={timeOutValue}
              className={styles.time_picker}
            />
          </div>
        </div>
        <div className={styles.button_wrap}>
          <Button>Submit Hours</Button>
        </div>
      </div>
    </MUIDialog>
  );
};

export default LoginHoursModal;
