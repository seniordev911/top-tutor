//@ts-nocheck
import React, { FC, useState } from "react";
import Geosuggest from "react-geosuggest";
import clsx from "clsx";

import styles from "./index.module.scss";

interface IAutoAddressInputField {
  className: string;
  value: any;
  disabled?: boolean;
  type?: string;
  placeholder?: string;
  setValue: (value: any) => void;
}

const AutoAddressInputField: FC<IAutoAddressInputField> = ({
  className,
  value,
  disabled,
  type,
  placeholder,
  setValue,
}) => {
  const [hiddenlist, setHiddenList] = useState(false);
  const [inputValue, setInputValue] = useState(
    type === "detail" ? value.label : value
  );
  const onSuggestSelect = (suggest: any) => {
    console.log(suggest, 'suggest')
    if (suggest) {
      if (type === "state") {
        setValue(suggest.gmaps.address_components[0].short_name);
      } else if (type === "city") {
        setValue(suggest.gmaps.address_components[0].short_name);
      } else if (type === "detail") {
        setValue(suggest);
      } else {
        setValue(suggest.label);
      }
    }
    setHiddenList(true);
  };
  const onInputChange = (value: string) => {
    if (value === "") setValue("");
    // setInputValue(value);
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
        placeholder={placeholder}
        country="US"
        ignoreTab={true}
        className={styles.address_input_wrap}
        types={
          type === "college"
            ? ["university"]
            : type === "state"
            ? ["administrative_area_level_1"]
            : type === "city"
            ? ["locality"]
            : type === "detail"
            ? ["address"]
            : []
        }
        highlightMatch={false}
        onChange={onInputChange}
        value={inputValue}
        initialValue={type === "detail" ? value.label : value}
        disabled={disabled}
        placeholder=""
      />
    </div>
  );
};

export default AutoAddressInputField;
