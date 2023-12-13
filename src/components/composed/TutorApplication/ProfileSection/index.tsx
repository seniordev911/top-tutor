import React, { useState, useEffect, FC } from "react";
import Image from "next/image";
import getConfig from "next/config";
import { useRouter } from "next/router";
import { useSessionStorage } from "usehooks-ts";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";

import "react-toastify/dist/ReactToastify.css";
import styles from "./index.module.scss";

import InputField from "@/components/based/InputField";
import Button from "@/components/based/Button";
import AddReviewModal from "@/components/navigation/AddReviewModal";

import ProfileImage from "@/assets/images/tutor-application/profile.png";
import ArrowLeftIcon from "@/assets/images/tutor-application/arrow-left.svg";
import CameraIcon from "@/assets/images/tutor-application/camera.svg";
import YellowStarIcon from "@/assets/images/review/yellow-star.png";
import StarIcon from "@/assets/images/review/star.png";
import CancelIcon from "@/assets/images/tutor-application/cancel.svg";

interface IData {
  firstName: string;
  lastName: string;
  content: string;
  score: number;
}

interface IReviewItem {
  data: IData;
  index: number;
  removeReview: (value: number) => void;
}

interface IProfileSection {
  scrollToTop: () => void;
}

const ReviewItem: FC<IReviewItem> = ({ data, index, removeReview }) => {
  const activeStars = [];
  const normalStars = [];
  for (let i = 0; i < data.score; i++) {
    activeStars.push(
      <Image src={YellowStarIcon} alt="active star" key={`active start ${i}`} />
    );
  }
  for (let i = 0; i < 5 - data.score; i++) {
    normalStars.push(
      <Image src={StarIcon} alt="normal star" key={`normal start ${i}`} />
    );
  }
  return (
    <div className={styles.review_item}>
      <div className={styles.content}>{data.content}</div>
      <div className={styles.review_footer}>
        <div className={styles.score_wrap}>
          {activeStars}
          {normalStars}
        </div>
        <div className={styles.name}>
          {data.firstName} {data.lastName}
        </div>
      </div>
      <button className={styles.remove} onClick={() => removeReview(index)}>
        <Image src={CancelIcon} />
      </button>
    </div>
  );
};

const ProfileSection: FC<IProfileSection> = ({ scrollToTop }) => {
  const router = useRouter();
  const { publicRuntimeConfig } = getConfig();
  const [newTutorData, setNewTutorData] = useSessionStorage(
    "new-tutor",
    undefined
  );
  const [title, setTitle] = useState(newTutorData?.title);
  const [description, setDescription] = useState(newTutorData?.description);
  const hiddenFileInput = React.useRef(null);
  const [sendImageData, setSendImageData] = useState<File>(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [reviews, setReviews] = useState(newTutorData?.reviews);
  const [reviewModalOpend, setReviewModalOpened] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const handleClick = (event) => {
    hiddenFileInput.current.click();
  };
  useEffect(() => {
    setNewTutorData({
      ...newTutorData,
      title,
      description,
      reviews,
    });
  }, [title, description, reviews]);
  const removeReview = (index) => {
    const cloneReviews = [...reviews];
    console.log(index, "item");
    cloneReviews.splice(index, 1);
    setReviews(cloneReviews);
  };
  const handleClickDone = () => {
    if (!title || !description) {
      toast.error("All field must be filled out.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
    } else if (!sendImageData) {
      toast.error("Tutor Profile must include Photo.", {
        position: toast.POSITION.TOP_RIGHT,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        theme: "colored",
      });
    } else {
      const formData = new FormData();
      formData.append("newTutorData", JSON.stringify(newTutorData));
      formData.append("image", sendImageData);
      setisLoading(true);
      axios
        .post(
          `${publicRuntimeConfig.REACT_APP_BASE_URL}/api/tutor/create`,
          formData
        )
        .then(() => {
          setSendImageData(null);
          setNewTutorData(undefined);
          setisLoading(false);
          router.push("/tutor-application/complete");
          scrollToTop();
        })
        .catch((err) => {
          console.log(err, "err");
          setisLoading(false);
        });
    }
  };

  return (
    <div className={styles.profile_page}>
      <ToastContainer
        limit={3}
        autoClose={5000}
        hideProgressBar={true}
        theme="colored"
      />
      <h2>
        Finalize profile
        <br /> with photo and key info.
      </h2>
      <div className={styles.photo_input_wrap}>
        {selectedImage ? (
          <img
            className="avatar"
            onClick={handleClick}
            alt="not found"
            src={URL.createObjectURL(selectedImage)}
          />
        ) : (
          <div className={styles.blank_circle} onClick={handleClick}>
            Upload Picture
          </div>
        )}
        <button className="btn save-uploadImage" onClick={handleClick}>
          <Image src={CameraIcon} alt="camera" />
        </button>
        <input
          type="file"
          style={{ display: "none" }}
          ref={hiddenFileInput}
          width={200}
          height={200}
          name="myImage"
          onChange={(event) => {
            setSendImageData(event.target.files[0]);
            setSelectedImage(event.target.files[0]);
          }}
        />
      </div>
      <div className={styles.input_group}>
        <label>Title</label>
        <InputField
          className={styles.input_field}
          value={title}
          setValue={setTitle}
          placeholder="Example: Expert Math Tutor | 10 Years Experience"
        />
        <label>Profile Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Example: I am a chemistry professor with 20 years of teaching and tutoring experience. I specialize in college/university General Chemistry I and II, all levels of high school chemistry, and AP Exam preparation. I work with college students from community colleges, liberal arts colleges, and major research universities. I also work with all level high school students, including honors and AP."
        />
      </div>
      <div className={styles.review_group}>
        <div className={styles.group_header}>
          <div className={styles.left}>
            <label>Add Review From Your Past Students</label>
            <p>(Tutors who submit reviews get 3x more clients)</p>
          </div>
          <Button
            className={styles.add_reviews_button}
            onClick={() => setReviewModalOpened(true)}
          >
            Add Reviews
          </Button>
        </div>
        <div className={styles.reviews}>
          {!!reviews ? (
            reviews.map((item, index) => (
              <ReviewItem
                data={item}
                key={index}
                index={index}
                removeReview={removeReview}
              />
            ))
          ) : (
            <></>
          )}
        </div>
      </div>
      <div className={styles.button_wrap}>
        <Button
          theme="white"
          onClick={() => {
            router.push("/tutor-application/subjects");
            scrollToTop();
          }}
        >
          <Image src={ArrowLeftIcon} />
          Back
        </Button>
        <Button isLoading={isLoading} disabled={isLoading} onClick={handleClickDone}>Done</Button>
      </div>
      <AddReviewModal
        open={reviewModalOpend}
        setOpen={setReviewModalOpened}
        reviews={reviews}
        setReviews={setReviews}
      />
    </div>
  );
};

export default ProfileSection;
