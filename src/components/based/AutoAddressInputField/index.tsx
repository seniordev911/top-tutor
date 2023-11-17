//@ts-nocheck
import React, { FC, useState } from "react";
import Geosuggest from "react-geosuggest";
import clsx from "clsx";

import styles from "./index.module.scss";

interface IAutoAddressInputField {
  className: string;
  value: string;
  disabled?: boolean;
  type?: string;
  setValue: (value: string) => void;
}

const AutoAddressInputField: FC<IAutoAddressInputField> = ({
  className,
  value,
  disabled,
  type,
  setValue,
}) => {
  const [hiddenlist, setHiddenList] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const onSuggestSelect = (suggest: any) => {
    if (suggest) {
      setValue(suggest.label);
    }
    setHiddenList(true);
  };
  const onInputChange = (value: string) => {
    if (value === "") setValue("");
    setInputValue(value);
    setHiddenList(false);
  };

  return (
    <div
      className={clsx(styles.auto_addresss_field, className, {
        [styles.hidden_list]: hiddenlist,
      })}
    >
      <Geosuggest
        onSuggestSelect={onSuggestSelect}
        placeholder=""
        country="US"
        ignoreTab={true}
        className={styles.address_input_wrap}
        types={
          type === "college"
            ? ["university"]
            : type === "state"
            ? ["administrative_area_level_1"]
            : []
        }
        highlightMatch={false}
        onChange={onInputChange}
        value={inputValue}
        initialValue={value}
        disabled={disabled}
      />
    </div>
  );
};

export default AutoAddressInputField;
