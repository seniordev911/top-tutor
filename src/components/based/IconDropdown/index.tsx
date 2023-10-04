import React, { useState, FC, ReactElement } from "react";
import Image from "next/image";
import clsx from "clsx";

import styles from "./index.module.scss";

interface IDropdown {
  children: ReactElement;
  isOpen: boolean;
  target: ReactElement;
  onClose: () => void;
  className: string;
}

interface IOption {
  label: string;
  icon: string;
  value?: boolean;
  onClick?: () => void;
  setValue?: (value: boolean) => void;
}

const IconDropdown: FC<IDropdown> = ({
  children,
  isOpen,
  target,
  onClose,
  className,
}) => (
  <div className={clsx(styles.dropdown, className)}>
    {target}
    {isOpen ? <div className={styles.menu}>{children}</div> : null}
    {isOpen ? <Blanket onClick={onClose} /> : null}
  </div>
);
const Blanket = (props: any) => (
  <div
    style={{
      bottom: 0,
      left: 0,
      top: 0,
      right: 0,
      position: "fixed",
      zIndex: 1,
    }}
    {...props}
  />
);

export const Option: FC<IOption> = ({
  label,
  icon,
  value,
  setValue,
  onClick,
}) => {
  return (
    <div className={styles.option} onClick={onClick}>
      <Image src={icon} alt="icon" />
      <label>{label}</label>
    </div>
  );
};

export default IconDropdown;
