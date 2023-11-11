import React, { useState, useContext, useEffect } from "react";
import Image from "next/image";
import getConfig from "next/config";
import { Collapse } from "react-collapse";
import clsx from "clsx";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import styles from "./index.module.scss";

import {
  TutorPanelContext,
  TutorPanelContextType,
} from "@/context/TutorPanelContext";
import InputField from "@/components/based/InputField";
import Button from "@/components/based/Button";

import BankIcon from "@/assets/images/tutorpanel/bank.svg";
import DeleteIcon from "@/assets/images/tutorpanel/delete-color.svg";
import EditIcon from "@/assets/images/tutorpanel/edit-color.svg";

const BankItem = ({ data }) => {
  const [opened, setOpened] = useState(false);

  return (
    <div className={clsx(styles.bank_item, { [styles.opened]: opened })}>
      <div className={styles.bank_info}>
        <div className={styles.bank_info_inner}>
          <div className={styles.icon_wrap}>
            <Image src={BankIcon} />
          </div>
          <div className={styles.main_info}>
            <div className={styles.name}>{data.name}</div>
            <div className={styles.card}>{data.card}</div>
          </div>
        </div>
        <div className={styles.button_wrap}>
          {opened ? (
            <Button onClick={() => setOpened(false)}>Save</Button>
          ) : (
            <>
              <Button onClick={() => setOpened(true)}>Edit</Button>
              <Button theme="white">Delete</Button>
            </>
          )}
        </div>
        <div className={styles.mobile_button_wrap}>
          {opened ? (
            <Button onClick={() => setOpened(false)}>Save</Button>
          ) : (
            <>
              <button
                className={styles.icon_button}
                onClick={() => setOpened(true)}
              >
                <Image src={DeleteIcon} />
              </button>
              <button className={styles.icon_button}>
                <Image src={EditIcon} />
              </button>
            </>
          )}
        </div>
      </div>
      <Collapse isOpened={opened}>
        <div className={styles.input_group}>
          <div className={styles.input_item}>
            <label>Bank Name</label>
            <InputField className={styles.input_field} />
          </div>
          <div className={styles.input_item}>
            <label>Account Holder’s Name</label>
            <InputField className={styles.input_field} />
          </div>
          <div className={styles.input_item}>
            <label>Account Number</label>
            <InputField className={styles.input_field} />
          </div>
          <div className={styles.input_item}>
            <label>Routing Number</label>
            <InputField className={styles.input_field} />
          </div>
        </div>
      </Collapse>
    </div>
  );
};

const GetpaidSection = () => {
  // const banks = [
  //   {
  //     name: "The United International Bank",
  //     card: "*** ***** *** *334",
  //   },
  // ];
  const { tutorBasicInfo } = useContext(
    TutorPanelContext
  ) as TutorPanelContextType;
  const { publicRuntimeConfig } = getConfig();
  const [accountCreated, setAccountCreated] = useState(false);
  const [inputDisable, setInputDisable] = useState(false);
  const [edit, setEdit] = useState(false);
  const [bankName, setBankName] = useState("");
  const [holderName, setHolderName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [routingNumber, setRoutingNumber] = useState("");

  console.log(inputDisable, "input disable");

  useEffect(() => {
    if (tutorBasicInfo) {
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/payment/check-tutor-account/${tutorBasicInfo.id}`
        )
        .then((res) => {
          console.log(res, "res on check account");
          if (res.data.paymentEnabled) setAccountCreated(true);
          else setAccountCreated(false);
          if (res.data.bankName) {
            setBankName(res.data.bankName);
            setAccountNumber(res.data.accountNumber);
            setHolderName(res.data.holderName);
            setRoutingNumber(res.data.routingNumber);
            setInputDisable(true);
          }
        })
        .catch((err) => {
          console.log(err, "err");
          setAccountCreated(false);
        });
    }
  }, [tutorBasicInfo]);

  const handleCreateStripe = () => {
    if (tutorBasicInfo) {
      axios
        .get(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/payment/create-tutor-stripe-account/${tutorBasicInfo.id}`
        )
        .then((res) => {
          console.log(res, "res on creating account");
          window.location.href = res.data.link;
        })
        .catch((err) => {
          console.log(err, "err");
          toast.error("Creating Stripe Account Failed.", {
            position: toast.POSITION.TOP_RIGHT,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            theme: "colored",
          });
        });
    }
  };

  const handleSavebank = () => {
    if (!accountCreated) {
      toast.error("Please Create Account first.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
      return;
    }
    if (!bankName || !holderName || !accountNumber || !routingNumber) {
      toast.error("All field must be filled out.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
      return;
    }
    if (tutorBasicInfo && !edit) {
      axios
        .post(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/payment/add-bank-account`,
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
      {/* <p>Added Bank Accounts</p>
      <div className={styles.banks}>
        {banks.map((item, index) => (
          <BankItem data={item} key={index} />
        ))}
      </div> */}
      {accountCreated ? (
        <></>
      ) : (
        <>
          <p>Create Stripe Account</p>
          <div className={styles.creating_stripe_wrap}>
            <Button onClick={handleCreateStripe} disabled={accountCreated}>
              Create
            </Button>
          </div>
        </>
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
        {edit ? (
          <Button
            theme="white"
            onClick={() => {
              setInputDisable(true);
              setEdit(false);
            }}
          >
            Cancel
          </Button>
        ) : (
          <Button
            theme="white"
            onClick={() => {
              setInputDisable(false);
              setEdit(true);
            }}
          >
            Edit
          </Button>
        )}

        <Button onClick={handleSavebank} disabled={inputDisable}>
          Save
        </Button>
      </div>
    </div>
  );
};

export default GetpaidSection;
