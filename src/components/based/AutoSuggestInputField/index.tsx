import React, { useState, FC } from "react";
import Autosuggest from "react-autosuggest";
import clsx from "clsx";

import styles from "./index.module.scss";

interface IAutoSuggestInputField {
  sourceList: string[];
  value: string;
  setValue: (value: string) => void;
  label: string;
  className?: string;
  disabled?: boolean;
}

const AutoSuggestInputField: FC<IAutoSuggestInputField> = ({
  sourceList,
  value,
  setValue,
  label,
  className,
  disabled,
}) => {
  const [suggestionsList, setSuggestionsList] = useState<string[]>([]);

  const getSuggestions = (inputValue: string) => {
    const inputValueLowerCase = inputValue.toLowerCase();
    const filteredSuggestions = sourceList.filter((suggestion) =>
      suggestion.toLowerCase().includes(inputValueLowerCase)
    );
    return filteredSuggestions.slice(0, 5);
  };

  const onSuggestionsFetchRequested = ({ value }: { value: string }) => {
    setSuggestionsList(getSuggestions(value));
  };

  const onSuggestionsClearRequested = () => {
    setSuggestionsList([]);
  };

  const onChange = (
    event: React.FormEvent<HTMLElement>,
    { newValue }: { newValue: string }
  ) => {
    setValue(newValue);
  };

  const inputProps = {
    placeholder: "",
    value,
    onChange,
    disabled: disabled,
  };
  return (
    <div className={clsx(styles.address_input_field, className)}>
      <label>{label}</label>
      <Autosuggest
        suggestions={suggestionsList}
        onSuggestionsFetchRequested={onSuggestionsFetchRequested}
        onSuggestionsClearRequested={onSuggestionsClearRequested}
        getSuggestionValue={(suggestion) => suggestion}
        renderSuggestion={(suggestion) => <div>{suggestion}</div>}
        inputProps={inputProps}
      />
    </div>
  );
};

export default AutoSuggestInputField;
