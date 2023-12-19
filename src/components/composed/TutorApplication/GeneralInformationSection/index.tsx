import React, { useState, useContext, useEffect, FC } from "react";
import { useRouter } from "next/router";
import getConfig from "next/config";
import { ToastContainer, toast } from "react-toastify";
import isEmail from "validator/lib/isEmail";
import { useSessionStorage } from "usehooks-ts";
import { Value } from "react-phone-number-input";

import "react-toastify/dist/ReactToastify.css";
import styles from "./index.module.scss";

import InputField from "@/components/based/InputField";
import Button from "@/components/based/Button";
import AutoAddressInputField from "@/components/based/AutoAddressInputField";
import axios from "axios";

interface IGeneralInformationSection {
  scrollToTop: () => void;
}

const GeneralInformationSection: FC<IGeneralInformationSection> = ({
  scrollToTop,
}) => {
  const router = useRouter();
  const { publicRuntimeConfig } = getConfig();
  const [newTutorData, setNewTutorData] = useSessionStorage("new-tutor", {
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: undefined,
    address: "",
    lat:0,
    lng:0,
    wentCollege: undefined,
    college: "",
    gpa: "",
    takeSat: undefined,
    satScore: "",
    experienceYear: 0,
    agreePersonTutoring: undefined,
    agreeOnlineTutoring: undefined,
  });
  const [firstName, setFirstName] = useState<string>(newTutorData?.firstName);
  const [lastName, setLastName] = useState<string>(newTutorData?.lastName);
  const [email, setEmail] = useState<string>(newTutorData?.email);
  const [phoneNumber, setPhoneNumber] = useState<Value>(
    newTutorData?.phoneNumber
  );
  const [suggestAddressObject, setSuggestAddressObject] = useState({
    label: newTutorData?.address,
    location: {
      lat: 0,
      lng: 0,
    },
  })
  const [address, setAddress] = useState(newTutorData?.address);
  const [lat, setLat] = useState(newTutorData?.lat);
  const [lng, setLng] = useState(newTutorData?.lng);

  useEffect(() => {
    console.log(suggestAddressObject, "suggestAddressObject")
    setAddress(suggestAddressObject?.label);
    setLat(suggestAddressObject?.location?.lat);
    setLng(suggestAddressObject?.location?.lng);
  },[suggestAddressObject])

  const handleClickNext = () => {
    console.log(address, "address");
    if (!firstName || !lastName || !phoneNumber || !address) {
      toast.error("All field must be filled out.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
    } else if (!isEmail(email)) {
      toast.error("The email address is invalid.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
    } else {
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/tutor/checkemail/${email}`
        )
        .then((res) => {
          if (res.status === 200) {
            scrollToTop();
            router.push("/tutor-application/tutoring-experience");
          }
        })
        .catch((err) => {
          console.log(err.response, "err");
          if (err.response?.data.error === "Email already used") {
            toast.error("This email is used by other user.", {
              position: toast.POSITION.TOP_RIGHT,
              hideProgressBar: false,
              closeOnClick: true,
              pauseOnHover: true,
              theme: "colored",
            });
          }
        });
    }
  };

  useEffect(() => {
    setNewTutorData({
      ...newTutorData,
      firstName,
      lastName,
      email,
      phoneNumber,
      address,
      lat,
      lng,
    });
  }, [firstName, lastName, email, phoneNumber, address, lat, lng]);

  return (
    <div className={styles.general_information}>
      <ToastContainer
        limit={3}
        autoClose={5000}
        hideProgressBar={true}
        theme="colored"
      />
      <h2>
        Welcome to the entrance <br /> Enter your Info.
      </h2>
      <div className={styles.input_group}>
        <label>Enter your First name</label>
        <InputField
          className={styles.input_field}
          value={firstName}
          setValue={setFirstName}
        />
        <label>Enter your Last name</label>
        <InputField
          className={styles.input_field}
          value={lastName}
          setValue={setLastName}
        />
        <label>Enter your Email</label>
        <InputField
          className={styles.input_field}
          value={email}
          setValue={setEmail}
        />
        <label>Enter your Phone number</label>
        <InputField
          className={styles.input_field}
          type="phone-number"
          value={phoneNumber}
          setValue={setPhoneNumber}
        />
        <label>Enter your Address</label>
        <AutoAddressInputField
          className={styles.address_input_field}
          value={suggestAddressObject}
          setValue={setSuggestAddressObject}
          type="detail"
        />
      </div>
      <div className={styles.button_wrap}>
        <Button onClick={handleClickNext}>Next Step</Button>
      </div>
    </div>
  );
};

export default GeneralInformationSection;
