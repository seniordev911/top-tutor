import React, { useState } from "react";
import Image from "next/image";
import { Collapse } from "react-collapse";
import clsx from "clsx";

import styles from "./index.module.scss";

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
  const banks = [
    {
      name: "The United International Bank",
      card: "*** ***** *** *334",
    },
    {
      name: "Global Bank",
      card: "*** ***** *** *334",
    },
    {
      name: "XYZ Bank",
      card: "*** ***** *** *334",
    },
  ];
  return (
    <div className={styles.get_paid_section}>
      <h2>Get Paid</h2>
      <p>Added Bank Accounts</p>
      <div className={styles.banks}>
        {banks.map((item, index) => (
          <BankItem data={item} key={index} />
        ))}
      </div>
      <p>Add New Bank Account</p>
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
      <div className={styles.button_group}>
        <Button theme="white">Edit</Button>
        <Button>Submit</Button>
      </div>
    </div>
  );
};

export default GetpaidSection;
