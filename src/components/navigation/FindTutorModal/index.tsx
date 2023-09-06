import React, { useContext, useState } from "react";
import { default as MUIDialog } from "@mui/material/Dialog";
import { Value } from "react-phone-number-input";
import PhoneInput from "react-phone-number-input/input";
import Image from "next/image";
import clsx from "clsx";
import { ToastContainer, toast } from "react-toastify";
import isEmail from "validator/lib/isEmail";
import CircularProgress from "@mui/material/CircularProgress";
import axios from "axios";
import getConfig from "next/config";

import "react-toastify/dist/ReactToastify.css";
import styles from "./index.module.scss";

import { AppContext, AppContextType } from "@/context/AppContext";
import NameHeaderImage from "@/assets/images/modal/name-modal-header.png";
import NumberHeaderImage from "@/assets/images/modal/number-modal-header.png";
import EmailHeaderImage from "@/assets/images/modal/email-modal-header.png";

const FindTutorModal = ({}) => {
  const {
    subject,
    test,
    zipcode,
    findTutorModalOpened,
    setFindTutorModalOpened,
    setSuccessModalOpened,
  } = useContext(AppContext) as AppContextType;
  const onClose = () => {
    setFindTutorModalOpened(false);
  };
  const [pageState, setPageState] = useState("Name");
  const [name, setName] = useState("");
  const [number, setNumber] = useState<Value>();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { publicRuntimeConfig } = getConfig();

  const handleEnterKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onClickNext();
    }
  };

  const onClickNext = () => {
    if (pageState === "Name") {
      if (name === "") {
        toast.error("Name field must be filled out.", {
          position: toast.POSITION.TOP_RIGHT,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          theme: "colored",
        });
      } else {
        setPageState("Phone Number");
      }
    } else if (pageState === "Phone Number") {
      setPageState("Email");
    } else if (pageState === "Email") {
      if (!isEmail(email)) {
        toast.error("The email address is invalid.", {
          position: toast.POSITION.TOP_RIGHT,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          theme: "colored",
        });
      } else {
        const formData = {
          fullName: name,
          phoneNumber: number,
          email: email,
          subject: subject === "" ? test : subject,
          test: test,
          zipcode: zipcode,
        };
        setIsLoading(true);
        axios
          .post(
            `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/email/emailSend`,
            formData
          )
          .then(() => {
            setIsLoading(false);
            setSuccessModalOpened(true);
            setPageState("Name");
            setFindTutorModalOpened(false);
          })
          .catch((err) => {
            setIsLoading(false);
            console.log(err, "err");
          });
      }
    }
  };
  return (
    <MUIDialog
      open={findTutorModalOpened}
      onClose={onClose}
      className={styles.find_tutor_modal}
    >
      <ToastContainer
        limit={3}
        autoClose={5000}
        hideProgressBar={true}
        theme="colored"
      />
      <div className={styles.content}>
        <div className={styles.header}>
          {pageState === "Name" ? (
            <Image src={NameHeaderImage} />
          ) : pageState === "Phone Number" ? (
            <Image src={NumberHeaderImage} />
          ) : (
            <Image src={EmailHeaderImage} />
          )}
        </div>
        <div
          className={clsx(styles.progress_bar, {
            [styles.name]: pageState === "Name",
            [styles.number]: pageState === "Phone Number",
            [styles.email]: pageState === "Email",
          })}
        >
          <div className={styles.main_progress}></div>
        </div>
        <label>{pageState}</label>
        <div className={styles.input_wrap}>
          {pageState === "Name" ? (
            <input
              value={name}
              onKeyDown={handleEnterKeyPress}
              onChange={(e) => setName(e.target.value)}
            />
          ) : pageState === "Phone Number" ? (
            <PhoneInput
              country="US"
              value={number}
              onKeyDown={handleEnterKeyPress}
              onChange={setNumber}
            />
          ) : (
            <input
              value={email}
              onKeyDown={handleEnterKeyPress}
              onChange={(e) => setEmail(e.target.value)}
            />
          )}
        </div>
        <button
          onClick={onClickNext}
          className={clsx(styles.next_button, {
            [styles.find_button]: pageState === "Email",
          })}
          disabled={isLoading}
        >
          {isLoading ? (
            <CircularProgress className={styles.circle} />
          ) : pageState === "Email" ? (
            "Find A Tutor"
          ) : (
            "Next"
          )}
        </button>
      </div>
    </MUIDialog>
  );
};

export default FindTutorModal;
