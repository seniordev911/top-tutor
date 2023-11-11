import React, { useState } from "react";
import Image from "next/image";
import getConfig from "next/config";
import { useRouter } from "next/router";
import clsx from "clsx";
import isEmail from "validator/lib/isEmail";
import { ToastContainer, toast, Theme, ToastPosition } from "react-toastify";
import axios from "axios";

import "react-toastify/dist/ReactToastify.css";
import styles from "./index.module.scss";

import Button from "@/components/based/Button";

import LogoImage from "@/assets/images/logo.png";
import InputField from "@/components/based/InputField";

interface IToastStyle {
  position: ToastPosition;
  hideProgressBar: boolean;
  closeOnClick: boolean;
  pauseOnHover: boolean;
  theme: Theme;
}

const LoginPage = () => {
  const router = useRouter();
  const { publicRuntimeConfig } = getConfig();
  const [userType, setUserType] = useState("tutor");
  const [remember, setRemember] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const toastErrorStyle = {
    position: toast.POSITION.TOP_RIGHT,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    theme: "colored",
  };
  const handleClickSignIn = () => {
    if (!isEmail(email)) {
      toast.error(
        "The email address is invalid.",
        toastErrorStyle as IToastStyle
      );
    } else if (password === "") {
      toast.error(
        "All field must be filled out.",
        toastErrorStyle as IToastStyle
      );
    } else {
      const formData = {
        email: email,
        password: password,
        remember: remember,
      };
      if (userType === "tutor") {
        axios
          .post(
            `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/tutor/login`,
            formData
          )
          .then((res) => {
            console.log(res, "res on login page");
            if (res.status === 200) {
              localStorage.setItem("toptier-tutor-token", res.data.token);
              router.push("/tutorpanel/dashboard");
            }
          })
          .catch((err) => {
            console.log(err, "err");
            if (err.response?.data.message === "password not correct") {
              toast.error(
                "Password Not Correct",
                toastErrorStyle as IToastStyle
              );
            } else if (err.response?.status === 404) {
              toast.error(
                "Email Is Not Registered",
                toastErrorStyle as IToastStyle
              );
            } else {
              toast.error("Server Error", toastErrorStyle as IToastStyle);
            }
          });
      } else if (userType === "student") {
        axios
          .post(
            `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/customer/login`,
            formData
          )
          .then((res) => {
            console.log(res, "res on login page");
            if (res.status === 200) {
              localStorage.setItem("toptier-student-token", res.data.token);
              router.push("/studentpanel/dashboard");
            }
          })
          .catch((err) => {
            console.log(err.response, "err");
            if (err.response?.data.message === "password not correct") {
              toast.error(
                "Password Not Correct",
                toastErrorStyle as IToastStyle
              );
            } else if (err.response?.data.message === "Not Make password Yet") {
              toast.error(
                "Your Account is not Approved yet.",
                toastErrorStyle as IToastStyle
              );
            } else if (err.response?.status === 404) {
              toast.error(
                "Email Is Not Registered",
                toastErrorStyle as IToastStyle
              );
            } else {
              toast.error("Server Error", toastErrorStyle as IToastStyle);
            }
          });
      }
    }
  };
  return (
    <>
      <ToastContainer
        limit={3}
        autoClose={5000}
        hideProgressBar={true}
        theme="colored"
      />
      <div className={styles.login_page}>
        <div className={styles.main}>
          <Image src={LogoImage} alt="logo" />
          <h2>Sign In</h2>
          <div className={styles.type_wrap}>
            <div
              className={clsx(styles.item, {
                [styles.selected]: userType === "tutor",
              })}
              onClick={() => setUserType("tutor")}
            >
              As a Tutor
            </div>
            <div
              className={clsx(styles.item, {
                [styles.selected]: userType === "student",
              })}
              onClick={() => setUserType("student")}
            >
              As a Student
            </div>
          </div>
          <div className={styles.input_group}>
            <label>Email</label>
            <InputField
              value={email}
              setValue={setEmail}
              className={styles.input_field}
              placeholder="Enter your email address"
            />
            <label>Password</label>
            <InputField
              value={password}
              setValue={setPassword}
              type="password"
              className={styles.input_field}
              placeholder="Enter your password"
            />
          </div>
          <div
            className={styles.checkbox_wrap}
            onClick={() => setRemember(!remember)}
          >
            <div className={styles.checkbox}>
              {remember ? <div className={styles.mark}></div> : <></>}
            </div>
            <label>Remember me for 30 days</label>
          </div>
          <Button className={styles.signin_button} onClick={handleClickSignIn}>
            Sign In
          </Button>
        </div>
        <div className={styles.image_wrap}></div>
      </div>
    </>
  );
};

export default LoginPage;
