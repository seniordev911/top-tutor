import React, { useState, FC, useContext } from "react";
import Image from "next/image";
import { default as MUIDialog } from "@mui/material/Dialog";
import { ToastContainer, toast } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import styles from "./index.module.scss";

import Button from "@/components/based/Button";
import InputField from "@/components/based/InputField";

import YellowStarIcon from "@/assets/images/review/yellow-star.png";
import StarIcon from "@/assets/images/review/star.png";

interface IData {
  firstName: string;
  lastName: string;
  content: string;
  score: number;
}

interface IAddReviewModal {
  open: boolean;
  reviews: IData[];
  setOpen: (value: boolean) => void;
  setReviews: (value: IData[]) => void;
}

const AddReviewModal: FC<IAddReviewModal> = ({
  open,
  reviews,
  setOpen,
  setReviews,
}) => {
  const onClose = () => {
    setOpen(false);
  };
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [content, setContent] = useState("");
  const [reviewScore, setReviewScore] = useState(3);

  const activeStars = [];
  const normalStars = [];
  for (let i = 0; i < reviewScore; i++) {
    activeStars.push(
      <Image
        onClick={() => setReviewScore(i + 1)}
        src={YellowStarIcon}
        alt="active star"
        key={`active start ${i}`}
      />
    );
  }
  for (let i = 0; i < 5 - reviewScore; i++) {
    normalStars.push(
      <Image
        onClick={() => setReviewScore(reviewScore + i + 1)}
        src={StarIcon}
        alt="normal star"
        key={`normal start ${i}`}
      />
    );
  }

  const handleClickAdd = () => {
    if (firstName === "" || lastName === "" || content === "") {
      toast.error("All field must be filled out.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
    } else {
      if (!reviews) {
        setReviews([
          {
            firstName: firstName,
            lastName: lastName,
            content: content,
            score: reviewScore,
          },
        ]);
      } else {
        const review = [...reviews];
        const newReview = [
          ...review,
          {
            firstName: firstName,
            lastName: lastName,
            content: content,
            score: reviewScore,
          },
        ];
        setReviews(newReview);
      }
      setFirstName("");
      setLastName("");
      setContent("");
      setReviewScore(0);
      setOpen(false);
    }
  };
  return (
    <MUIDialog
      open={open}
      onClose={onClose}
      className={styles.add_review_modal}
    >
      <ToastContainer
        limit={3}
        autoClose={5000}
        hideProgressBar={true}
        theme="colored"
      />
      <div className={styles.dialog_content}>
        <h2>Add Reviews</h2>
        <div className={styles.input_group}>
          <label>First Name</label>
          <InputField
            className={styles.input_field}
            value={firstName}
            setValue={setFirstName}
          />
          <label>Last Name</label>
          <InputField
            className={styles.input_field}
            value={lastName}
            setValue={setLastName}
          />
          <label>Review</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <label>Add Rating</label>
          <div className={styles.score}>
            {activeStars}
            {normalStars}
          </div>
        </div>
        <div className={styles.button_wrap}>
          <Button onClick={handleClickAdd}>Add</Button>
        </div>
      </div>
    </MUIDialog>
  );
};

export default AddReviewModal;
