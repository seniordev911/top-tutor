import React, { useState, useContext, useEffect } from "react";
import getConfig from "next/config";
import axios from "axios";
import DatePicker from "react-date-picker";
import { ToastContainer, toast } from "react-toastify";
import { useStripe } from "@stripe/react-stripe-js";

import "react-date-picker/dist/DatePicker.css";
import "react-calendar/dist/Calendar.css";
import "react-toastify/dist/ReactToastify.css";
import styles from "./index.module.scss";

import {
  TutorPanelContext,
  TutorPanelContextType,
} from "@/context/TutorPanelContext";
import InputField from "@/components/based/InputField";
import Button from "@/components/based/Button";
import AutoAddressInputField from "@/components/based/AutoAddressInputField";

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

const GetpaidSection = () => {
  const { tutorBasicInfo } = useContext(
    TutorPanelContext
  ) as TutorPanelContextType;
  const { publicRuntimeConfig } = getConfig();
  const stripe = useStripe();
  const [bankName, setBankName] = useState("");
  const [holderName, setHolderName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [routingNumber, setRoutingNumber] = useState("");
  const [birthday, onChange] = useState<Value>();
  const [ssn, setSsn] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [address, setAddress] = useState({
    label: "",
    gmaps: {
      address_components: [
        {
          long_name: "",
          types: [""],
        },
      ],
    },
  });
  const [state, setState] = useState("");
  const [city, setCity] = useState("");
  const [addressLine, setAddressLine] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [inputDisable, setInputDisable] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [edit, setEdit] = useState(false);
  const [accountCreated, setAccountCreated] = useState(false);

  useEffect(() => {
    if (tutorBasicInfo) {
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/tutor/check-tutor-account/${tutorBasicInfo.id}`
        )
        .then((res) => {
          console.log(res, "res on check account");
          if (res.data.stripeAccountCreated) {
            setBankName(res.data.bankName);
            setAccountNumber(res.data.accountNumber);
            setHolderName(res.data.holderName);
            setRoutingNumber(res.data.routingNumber);
            setInputDisable(true);
            setAccountCreated(true);
          }
        })
        .catch((err) => {
          console.log(err, "err");
        });
    }
  }, [tutorBasicInfo]);

  useEffect(() => {
    if (address.label) {
      setAddressLine(address.label.split(",")[0]);
      setCity(address.label.split(",")[1]);
      setState(address.label.split(",")[2]);
      let getZipCode = false;
      for (let i = 0; i < address.gmaps.address_components.length; i++) {
        if (address.gmaps.address_components[i].types[0] === "postal_code") {
          setZipCode(address.gmaps.address_components[i].long_name);
          getZipCode = true;
        }
      }
      if (!getZipCode) {
        setZipCode("");
      }
    }
  }, [address]);

  const handleSavebank = async () => {
    if (!stripe) {
      toast.error("Check your network connection again.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
      return;
    }
    if (
      (!edit &&
        (!bankName ||
          !holderName ||
          !accountNumber ||
          !routingNumber ||
          !ssn ||
          !idNumber ||
          !state ||
          !city ||
          !addressLine ||
          !birthday)) ||
      (edit && (!bankName || !holderName || !accountNumber || !routingNumber))
    ) {
      toast.error("All field must be filled out.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
      return;
    }
    if (!edit && !zipCode) {
      toast.error("Your Address Don't Include Zip Code. Please Check Again", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
      return;
    }
    if (tutorBasicInfo && !edit) {
      console.log(tutorBasicInfo, "tutor");
      setIsLoading(true);
      setInputDisable(true);
      const birthdayDate = new Date(birthday.toString());
      const year = birthdayDate.getFullYear();
      const month = birthdayDate.getMonth();
      const day = birthdayDate.getDay();
      const accountToken = await stripe.createToken("account", {
        business_type: "individual",
        individual: {
          first_name: tutorBasicInfo.first_name,
          last_name: tutorBasicInfo.last_name,
          address: {
            city: city,
            line1: addressLine,
            postal_code: zipCode,
            state: state,
          },
          dob: {
            day: day,
            month: month,
            year: year,
          },
          email: tutorBasicInfo.email,
          phone: tutorBasicInfo.phone_number,
          // ssn_last_4: ssnLast4,
          id_number: idNumber,
        },
        company: {
          name: tutorBasicInfo.first_name + " " + tutorBasicInfo.last_name,
          tax_id: ssn,
        },
        tos_shown_and_accepted: true,
      });

      console.log(accountToken, "accountToken");
      if (!accountToken.token) {
        toast.error("Add Bank Failed. Please check your account info again", {
          position: toast.POSITION.TOP_RIGHT,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          theme: "colored",
        });
        return;
      }
      axios
        .post(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/payment/add-bank-account`,
          {
            tutorId: tutorBasicInfo.id,
            accountTokenId: accountToken.token.id,
            bankName,
            routingNumber,
            accountNumber,
            holderName,
            ssn,
            idNumber,
          }
        )
        .then((res) => {
          console.log(res, "res on add bank");
          setAccountCreated(true);
          setIsLoading(false);
          toast.success("Add Bank Successfully.", {
            position: toast.POSITION.TOP_RIGHT,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            theme: "colored",
          });
        })
        .catch((err) => {
          console.log(err, "err");
          setIsLoading(false);
          setInputDisable(false);
          toast.error("Add Bank Failed.", {
            position: toast.POSITION.TOP_RIGHT,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            theme: "colored",
          });
        });
    }
    if (tutorBasicInfo && edit) {
      setIsLoading(true);
      setInputDisable(true);
      axios
        .post(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/payment/update-bank-account`,
          {
            tutorId: tutorBasicInfo.id,
            bankName,
            routingNumber,
            accountNumber,
            holderName,
          }
        )
        .then((res) => {
          console.log(res, "res on add bank");
          setIsLoading(false);
          toast.success("Update Bank Successfully.", {
            position: toast.POSITION.TOP_RIGHT,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            theme: "colored",
          });
        })
        .catch((err) => {
          console.log(err, "err");
          setIsLoading(false);
          setInputDisable(false);
          toast.error("Update Bank Failed.", {
            position: toast.POSITION.TOP_RIGHT,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            theme: "colored",
          });
        });
    }
  };

  return (
    <div className={styles.get_paid_section}>
      <ToastContainer
        limit={3}
        autoClose={5000}
        hideProgressBar={true}
        theme="colored"
      />
      <h2>Get Paid</h2>
      {!accountCreated ? (
        <>
          <p>Add Personal Info</p>
          <div className={styles.input_group}>
            <div className={styles.input_item}>
              <label>Social Security Number</label>
              <InputField
                className={styles.input_field}
                value={ssn}
                setValue={setSsn}
              />
            </div>
            <div className={styles.input_item}>
              <label>ID Number</label>
              <InputField
                className={styles.input_field}
                value={idNumber}
                setValue={setIdNumber}
              />
            </div>
            <div className={styles.input_item}>
              <label>Address</label>
              <AutoAddressInputField
                className={styles.input_field}
                value={address}
                setValue={setAddress}
                placeholder=""
                type="detail"
              />
            </div>
            <div className={styles.input_item}>
              <label>Birthday</label>
              <DatePicker
                onChange={onChange}
                value={birthday}
                className={styles.date_picker}
              />
            </div>
          </div>
        </>
      ) : (
        <></>
      )}
      <p>Add New Bank Account</p>
      <div className={styles.input_group}>
        <div className={styles.input_item}>
          <label>Bank Name</label>
          <InputField
            className={styles.input_field}
            value={bankName}
            setValue={setBankName}
            disabled={inputDisable}
          />
        </div>
        <div className={styles.input_item}>
          <label>Account Holder’s Name</label>
          <InputField
            className={styles.input_field}
            value={holderName}
            setValue={setHolderName}
            disabled={inputDisable}
          />
        </div>
        <div className={styles.input_item}>
          <label>Account Number</label>
          <InputField
            className={styles.input_field}
            value={accountNumber}
            setValue={setAccountNumber}
            disabled={inputDisable}
          />
        </div>
        <div className={styles.input_item}>
          <label>Routing Number</label>
          <InputField
            className={styles.input_field}
            value={routingNumber}
            setValue={setRoutingNumber}
            disabled={inputDisable}
          />
        </div>
      </div>
      <div className={styles.button_group}>
        {accountCreated && edit ? (
          <Button
            theme="white"
            onClick={() => {
              setInputDisable(true);
              setEdit(false);
            }}
          >
            Cancel
          </Button>
        ) : accountCreated && !edit ? (
          <Button
            theme="white"
            onClick={() => {
              setInputDisable(false);
              setEdit(true);
            }}
          >
            Edit
          </Button>
        ) : (
          <></>
        )}
        <Button
          onClick={handleSavebank}
          disabled={inputDisable}
          isLoading={isLoading}
        >
          Save
        </Button>
      </div>
    </div>
  );
};

export default GetpaidSection;
