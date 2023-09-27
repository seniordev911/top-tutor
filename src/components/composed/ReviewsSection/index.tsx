import React, { FC } from "react";
import Image, { StaticImageData } from "next/image";

import styles from "./index.module.scss";

import YellowStarIcon from "@/assets/images/review/yellow-star.png";
import StarIcon from "@/assets/images/review/star.png";
import PersonImage1 from "@/assets/images/review/person-1.png";
import PersonImage2 from "@/assets/images/review/person-2.png";
import PersonImage3 from "@/assets/images/review/person-3.png";
import PersonImage4 from "@/assets/images/review/person-4.png";
import PersonImage5 from "@/assets/images/review/person-5.png";
import PersonImage6 from "@/assets/images/review/person-6.png";

interface IData {
  text: string;
  score: number;
  subject: string;
  photo: StaticImageData;
  name: string;
  date: string;
}

interface IReviewItem {
  data: IData;
}

interface IReviewSection {
  title: string;
}

const ReviewItem: FC<IReviewItem> = ({ data }) => {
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
      <div className={styles.main}>
        <p>{data.text}</p>
        <div className={styles.score}>
          {activeStars}
          {normalStars}
          <label>{data.subject}</label>
        </div>
      </div>
      <div className={styles.account}>
        <Image src={data.photo} alt="user" />
        <div className={styles.user_info}>
          <label>{data.name}</label>
          <span>{data.date}</span>
        </div>
      </div>
    </div>
  );
};

const ReviewsSection: FC<IReviewSection> = ({ title }) => {
  const reviews = [
    {
      text: "Your dedication to your students' success is evident in the extra time and effort you put into explaining concepts. Your commitment has been a game-changer for me.",
      score: 4,
      subject: "Math",
      photo: PersonImage1,
      name: "Arsal William",
      date: "10 August 2023",
    },
    {
      text: "Your dedication to your students' success is evident in the extra time and effort you put into explaining concepts. Your commitment has been a game-changer for me.",
      score: 4,
      subject: "Math",
      photo: PersonImage2,
      name: "Sophia Adam",
      date: "10 August 2023",
    },
    {
      text: "Your dedication to your students' success is evident in the extra time and effort you put into explaining concepts. Your commitment has been a game-changer for me.",
      score: 4,
      subject: "Math",
      photo: PersonImage3,
      name: "William Sangster",
      date: "10 August 2023",
    },
    {
      text: "Your dedication to your students' success is evident in the extra time and effort you put into explaining concepts. Your commitment has been a game-changer for me.",
      score: 4,
      subject: "Math",
      photo: PersonImage4,
      name: "George Blake",
      date: "10 August 2023",
    },
    {
      text: "Your dedication to your students' success is evident in the extra time and effort you put into explaining concepts. Your commitment has been a game-changer for me.",
      score: 4,
      subject: "Math",
      photo: PersonImage5,
      name: "John James",
      date: "10 August 2023",
    },
    {
      text: "Your dedication to your students' success is evident in the extra time and effort you put into explaining concepts. Your commitment has been a game-changer for me.",
      score: 4,
      subject: "Math",
      photo: PersonImage6,
      name: "Thomas Word",
      date: "10 August 2023",
    },
  ];
  return (
    <div className={styles.reviews_section}>
      <div className={styles.section_inner}>
        <h2>{title} </h2>
        <div className={styles.reviews}>
          {reviews.map((item, index) => (
            <ReviewItem data={item} key={index} />
          ))}
        </div>
        <div className={styles.more_button}>
          <button>See More</button>
        </div>
      </div>
    </div>
  );
};

export default ReviewsSection;
