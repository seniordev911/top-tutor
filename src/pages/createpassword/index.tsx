import React, { useState } from "react";
import Image from "next/image";
import getConfig from "next/config";
import { useRouter } from "next/router";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";

import "react-toastify/dist/ReactToastify.css";
import styles from "./index.module.scss";

import Button from "@/components/based/Button";

import LogoImage from "@/assets/images/logo.png";
import InputField from "@/components/based/InputField";

const CreatePasswordPage = () => {
  const router = useRouter();
  const { publicRuntimeConfig } = getConfig();
  const { token, register } = router.query;
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  console.log(token, "token");
  console.log(register, "register");
  const handleClickAccess = () => {
    if (password === "" || confirmPassword === "") {
      toast.error("All field must be filled out.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
    } else if (password !== confirmPassword) {
      toast.error("Please confirm password again.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
    } else {
      const formData = {
        token: token,
        password: password,
      };
      if (register === "tutor") {
        axios
          .post(
            `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/tutor/registerpassword`,
            formData
          )
          .then((res) => {
            console.log(res, "res on creating password");
            sessionStorage.setItem("toptier-tutor-token", res.data.token);
            router.push("/tutorpanel/dashboard");
          })
          .catch((err) => {
            console.log(err, "err");
          });
      } else {
        axios
          .post(
            `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/customer/registerpassword`,
            formData
          )
          .then((res) => {
            console.log(res, "res on creating password");
            sessionStorage.setItem("toptier-student-token", res.data.token);
            router.push("/studentpanel/dashboard");
          })
          .catch((err) => {
            console.log(err, "err");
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
      <div className={styles.register_password_page}>
        <div className={styles.main}>
          <Image src={LogoImage} alt="logo" />
          <h2>Create New Password</h2>
          <div className={styles.input_group}>
            <label>Create Password</label>
            <InputField
              type="password"
              className={styles.input_field}
              placeholder="Create your new password"
              value={password}
              setValue={setPassword}
            />
            <label>Confirm Password</label>
            <InputField
              type="password"
              className={styles.input_field}
              placeholder="Enter your confirm password"
              value={confirmPassword}
              setValue={setConfirmPassword}
            />
          </div>
          <Button className={styles.access_button} onClick={handleClickAccess}>
            Access Dashboard
          </Button>
        </div>
        <div className={styles.image_wrap}></div>
      </div>
    </>
  );
};

export default CreatePasswordPage;
