import React, { FC } from "react";
import clsx from "clsx";
import PhoneInput from "react-phone-number-input/input";
import { Value } from "react-phone-number-input";

import styles from "./index.module.scss";

interface IInputField {
  className?: string;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
  value?: string | Value;
  setValue?: (value: string | Value) => void;
}

const InputField: FC<IInputField> = ({
  className,
  placeholder,
  type,
  disabled,
  value,
  setValue,
}) => {
  return (
    <div className={clsx(styles.input_field, className)}>
      {type === "phone-number" && setValue ? (
        <PhoneInput
          country="US"
          value={value}
          onChange={setValue}
          // disabled={disabled}
        />
      ) : (
        <input
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          type={type}
          onChange={(e) => {
            if (setValue) setValue(e.target.value);
          }}
        />
      )}
    </div>
  );
};

export default InputField;
