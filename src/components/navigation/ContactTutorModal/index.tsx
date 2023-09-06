import React, { FC, useContext } from "react";
import { default as MUIDialog } from "@mui/material/Dialog";
import Image from "next/image";
import { AiOutlinePlus } from "react-icons/ai";

import styles from "./index.module.scss";

import { AppContext, AppContextType } from "@/context/AppContext";
import PersonImage1 from "@/assets/images/modal/person-modal-1.png";
import PersonImage2 from "@/assets/images/modal/person-modal-2.png";
import PersonImage3 from "@/assets/images/modal/person-modal-3.png";
import PersonImage4 from "@/assets/images/modal/person-modal-4.png";
import StarImage from "@/assets/images/review/yellow-star.png";

interface IContactTutorModal {
  open: boolean;
  setContactTutorModalOpened: (value: boolean) => void;
}

const ContactTutorModal: FC<IContactTutorModal> = ({
  open,
  setContactTutorModalOpened,
}) => {
  const { zipcode, subject, test, setFindTutorModalOpened } = useContext(
    AppContext
  ) as AppContextType;
  const onClose = () => {
    setContactTutorModalOpened(false);
  };
  return (
    <MUIDialog
      open={open}
      onClose={onClose}
      className={styles.contact_tutor_modal}
    >
      <div className={styles.dialog_content}>
        <p>
          We have 50+ in-person {subject !== "" ? subject : test} tutors near{" "}
          {zipcode}.
        </p>
        <div className={styles.image_group}>
          <Image src={PersonImage1} alt="person" />
          <Image src={PersonImage2} alt="person" />
          <Image src={PersonImage3} alt="person" />
          <Image src={PersonImage4} alt="person" />
          <div className={styles.plus}>
            <AiOutlinePlus />
          </div>
        </div>
        <div className={styles.score}>
          <Image src={StarImage} alt="star" />
          <Image src={StarImage} alt="star" />
          <Image src={StarImage} alt="star" />
          <Image src={StarImage} alt="star" />
          <Image src={StarImage} alt="star" />
        </div>
        <button
          className={styles.contact_button}
          onClick={() => {
            onClose();
            setFindTutorModalOpened(true);
          }}
        >
          Contact Tutors
        </button>
        <label>OR</label>
        <button className={styles.call_button}>CALL US: +1-888-819-4833</button>
      </div>
    </MUIDialog>
  );
};

export default ContactTutorModal;
