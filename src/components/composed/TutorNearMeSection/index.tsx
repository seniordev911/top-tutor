import React, { FC, useContext } from "react";
import Image, { StaticImageData } from "next/image";

import styles from "./index.module.scss";

import { AppContext, AppContextType } from "@/context/AppContext";
import TutorImage1 from "@/assets/images/tutor/tutor-1.png";
import TutorImage2 from "@/assets/images/tutor/tutor-2.png";
import TutorImage3 from "@/assets/images/tutor/tutor-3.png";
import TutorImage4 from "@/assets/images/tutor/tutor-4.png";
import TutorImage5 from "@/assets/images/tutor/tutor-5.png";
import TutorImage6 from "@/assets/images/tutor/tutor-6.png";
import TutorImage7 from "@/assets/images/tutor/tutor-7.png";
import TutorImage8 from "@/assets/images/tutor/tutor-8.png";
import TutorImage9 from "@/assets/images/tutor/tutor-9.png";
import YellowStarIcon from "@/assets/images/review/yellow-star.png";
import StarIcon from "@/assets/images/review/star.png";

interface IData {
  photo: StaticImageData;
  name: string;
  profile: string;
  score: number;
  review_count: number;
}

interface ITutorProfileItem {
  data: IData;
}

interface ITutorNearMeSection {
  title: string;
  description: string;
}

const TutorProfileItem: FC<ITutorProfileItem> = ({ data }) => {
  const { setContactTutorModalOpened } = useContext(
    AppContext
  ) as AppContextType;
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
    <div className={styles.tutor_profile_item}>
      <div className={styles.first_line}>
        <Image src={data.photo} alt="tutor" />
        <button
          onClick={() => {
            setContactTutorModalOpened(true);
          }}
        >
          See More
        </button>
      </div>
      <div className={styles.name}>{data.name}</div>
      <span>In-Person</span>
      <div className={styles.profile}>
        {data.profile}
        <a>See More..</a>
      </div>
      <div className={styles.score}>
        {activeStars}
        {normalStars}
        <label>({data.review_count} Reviews)</label>
      </div>
    </div>
  );
};

const TutorNearMeSection: FC<ITutorNearMeSection> = ({
  title,
  description,
}) => {
  const tutors = [
    {
      photo: TutorImage1,
      name: "Xavier Serrano",
      profile:
        "Xavier Serrano, a seasoned Biostatistics educator with over 10 years of rich experience, unraveling the mysteries of the universe through captivating lessons.",
      score: 4,
      review_count: 60,
    },
    {
      photo: TutorImage2,
      name: "Sophia Adam",
      profile:
        "Meet Sophia Adam, a seasoned Biostatistics educator with over 6 years of experience, igniting students' curiosity about the universe through dynamic lessons.",
      score: 4,
      review_count: 60,
    },
    {
      photo: TutorImage3,
      name: "Rafael Miller",
      profile:
        "Rafael Miller, a seasoned Biostatistics educator with over 10 years of rich experience, unraveling the mysteries of the universe through captivating lessons.",
      score: 4,
      review_count: 60,
    },
    {
      photo: TutorImage4,
      name: "Emily Parker",
      profile:
        "With 8 years of dedicated teaching, Emily Parker has a knack for unraveling the complexities of Biostatistics, making it accessible and engaging for ",
      score: 4,
      review_count: 60,
    },
    {
      photo: TutorImage5,
      name: "Alex Reynolds",
      profile:
        "Guiding students on a 6-year journey through the wonders of Biostatistics, fostering a deep understanding and passion for the fundamental laws of nature.",
      score: 4,
      review_count: 60,
    },
    {
      photo: TutorImage6,
      name: "Michael Turner",
      profile:
        "With 8 years of experience, Michael blends theory and practical applications seamlessly, creating a dynamic learning experience in every class.",
      score: 4,
      review_count: 60,
    },
    {
      photo: TutorImage7,
      name: "Isabella Lee",
      profile:
        "Isabella's 9 years of experience shine through her ability to relate Biostatistics concepts to everyday experiences, fostering a strong connection with her students..",
      score: 4,
      review_count: 60,
    },
    {
      photo: TutorImage8,
      name: "Daniel George",
      profile:
        "As a seasoned educator for 12 years, Daniel's deep insights into Biostatistics captivate students, nurturing a profound understanding of the subject.",
      score: 4,
      review_count: 60,
    },
    {
      photo: TutorImage9,
      name: "Eva Aly",
      profile:
        "Eva Aly, in her 2 years of teaching Biostatistics, brings a fresh perspective to the subject, encouraging critical thinking and experimentation.",
      score: 4,
      review_count: 60,
    },
  ];
  return (
    <div className={styles.tutor_near_me_section}>
      <div className={styles.section_inner}>
        <h2>{title}</h2>
        <p>{description}</p>
        <div className={styles.tutors}>
          {tutors.map((item, index) => (
            <TutorProfileItem data={item} key={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TutorNearMeSection;
