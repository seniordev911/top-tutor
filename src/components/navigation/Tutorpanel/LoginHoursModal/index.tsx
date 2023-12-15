import React, { useState, FC, useContext, useEffect } from "react";
import getConfig from "next/config";
import { default as MUIDialog } from "@mui/material/Dialog";
import Select from 'react-select';
import DatePicker from "react-date-picker";
import TimePicker from "react-time-picker";
import isEmail from "validator/lib/isEmail";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";

import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";
import "react-time-picker/dist/TimePicker.css";
import "react-toastify/dist/ReactToastify.css";
import styles from "./index.module.scss";

import {
  TutorPanelContext,
  TutorPanelContextType,
} from "@/context/TutorPanelContext";
import Button from "@/components/based/Button";
import AutoSuggestInputField from "@/components/based/AutoSuggestInputField";

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

interface ILoginHoursModal {
  open: boolean;
  sourceEmails: string[];
  setOpen: (value: boolean) => void;
}

const LoginHoursModal: FC<ILoginHoursModal> = ({
  open,
  sourceEmails,
  setOpen,
}) => {
  const { tutorBasicInfo } = useContext(
    TutorPanelContext
  ) as TutorPanelContextType;
  const { publicRuntimeConfig } = getConfig();
  const [email, setEmail] = useState("");
  const [value, onChange] = useState<Value>(new Date());
  const [selectedOption, setSelectedOption] = useState(null);
  const [timeInValue, setTimeInValue] = useState("10:00");
  const [timeOutValue, setTimeOutValue] = useState("22:00");
  const [sourceOptions, setSourceOptions] = useState<any>();
  const onClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    const optionArray = sourceEmails.map((item) => {
      return{
        label: item,
        value: item,
      }
    });
    setSourceOptions(optionArray);
  },[sourceEmails])

  console.log(sourceOptions, "sourceOptions");
  console.log(selectedOption, 'selected Option');

  const handleInputChange = (inputValue) => {
    console.log(inputValue, 'input value');
  };

  const handleChange = (selectedOption) => {
    setSelectedOption(selectedOption);
  };
  const handleSubmit = () => {
    if(!selectedOption){
      return;
    }
    if (!isEmail(selectedOption?.value)) {
      toast.error("The email address is invalid.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
      return;
    }
    const timeInDate = new Date(`2000-01-01 ${timeInValue}`);
    const timeOutDate = new Date(`2000-01-01 ${timeOutValue}`);
    const timeDifference = timeOutDate.getTime() - timeInDate.getTime();
    const differentHours = timeDifference / (1000 * 60 * 60);
    const hours = parseFloat((Math.floor(differentHours * 100) / 100).toFixed(2));
    if (hours < 0.1) {
      toast.error("Time Out must after than Time In.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
      return;
    }
    axios
      .post(`${publicRuntimeConfig.REACT_APP_BASE_URL}/api/timesheet/create`, {
        tutorId: tutorBasicInfo.id,
        studentEmail: selectedOption.value,
        date: value,
        timeIn: timeInValue,
        timeOut: timeOutValue,
        hours,
      })
      .then((res) => {
        console.log(res, "res on login hours");
        toast.success("Login Hours Successfully.", {
          position: toast.POSITION.TOP_RIGHT,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          theme: "colored",
        });
        setOpen(false);
      })
      .catch(({ response }) => {
        console.log(response.data, "err");
        if (response.data.error === "customer doesnt have enough credits") {
          toast.error(
            "Customer doesnt have enough credits, Please contact Support Team .",
            {
              position: toast.POSITION.TOP_RIGHT,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              theme: "colored",
            }
          );
        } else
          toast.error("Login Hours Failed.", {
            position: toast.POSITION.TOP_RIGHT,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            theme: "colored",
          });
      });
  };
  
  return (
    <>
      <ToastContainer
        limit={3}
        autoClose={5000}
        hideProgressBar={true}
        theme="colored"
      />
      <MUIDialog
        open={open}
        onClose={onClose}
        className={styles.login_hours_modal}
      >
        <div className={styles.dialog_content}>
          <h2>Login Hours</h2>
          {/* <AutoSuggestInputField
            value={email}
            setValue={setEmail}
            sourceList={sourceEmails}
            className={styles.email_input_wrap}
            label="Student Email"
          /> */}
          <Select
            className={styles.email_select}
            classNamePrefix="select"
            options={sourceOptions}
            onChange={handleChange}
            onInputChange={handleInputChange}
            value={selectedOption}
            isSearchable={true}
            name="color"
            placeholder=""
          />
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
            <Button onClick={handleSubmit}>Submit Hours</Button>
          </div>
        </div>
      </MUIDialog>
    </>
  );
};

export default LoginHoursModal;
