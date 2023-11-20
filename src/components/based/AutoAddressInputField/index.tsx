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
      if (type === "state") {
        setValue(suggest.gmaps.address_components[0].short_name);
      } else if (type === "city") {
        setValue(suggest.gmaps.address_components[0].short_name);
      } else if (type === "line1") {
        // if (suggest.gmaps.address_components[0].types[0] === "route") {
        //   setValue(suggest.gmaps.address_components[0].long_name);
        // } else if (
        //   suggest.gmaps.address_components[0].types[0] === "street_number"
        // ) {
        //   const street =
        //     suggest.gmaps.address_components[0].long_name +
        //     " " +
        //     suggest.gmaps.address_components[1].long_name;
        //   setValue(street);
        // }
        const result = suggest.label.split(",")[0];
        setValue(result);
      } else {
        setValue(suggest.label);
      }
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
            : type === "city"
            ? ["locality"]
            : type === "line1"
            ? ["address"]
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
