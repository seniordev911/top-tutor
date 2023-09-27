import React, { FC } from "react";
import clsx from "clsx";
import CircularProgress from "@mui/material/CircularProgress";

import styles from "./index.module.scss";

interface IButton {
  className?: string;
  children?: React.ReactNode;
  theme?: string;
  disabled?: boolean;
  onClick?: () => void;
}

const Button: FC<IButton> = ({
  className,
  children,
  theme,
  disabled,
  onClick,
  ...props
}) => {
  return (
    <button
      className={clsx(styles.button, className, {
        [styles.white_background]: theme === "white",
      })}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {disabled ? <CircularProgress className={styles.circle} /> : children}
    </button>
  );
};

export default Button;
