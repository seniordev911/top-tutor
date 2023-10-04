import React from "react";

import styles from "./index.module.scss";

import InputField from "@/components/based/InputField";
import Button from "@/components/based/Button";

const GetpaidSection = () => {
  return (
    <div className={styles.get_paid_section}>
      <h2>Get Paid</h2>
      <p>Bank Account Details</p>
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
