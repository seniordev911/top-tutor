import React, { FC } from "react";

import styles from "./index.module.scss";

interface ICheckBox {
  label: string;
  value?: boolean | undefined;
  setValue?: (value: boolean | undefined) => void;
}

const CheckBox: FC<ICheckBox> = ({ label, value, setValue }) => {
  return (
    <div className={styles.check_box}>
      {label === "Yes" ? (
        <input
          type="checkbox"
          checked={value === true ? true : false}
          onChange={(e) => {
            if (e.target.checked && setValue) setValue(true);
          }}
        />
      ) : (
        <input
          type="checkbox"
          checked={value === false ? true : false}
          onChange={(e) => {
            if (e.target.checked && setValue) setValue(false);
          }}
        />
      )}

      <span>{label}</span>
    </div>
  );
};

export default CheckBox;
