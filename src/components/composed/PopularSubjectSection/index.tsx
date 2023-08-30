import React from "react";
import Image from "next/image";

import styles from "./index.module.scss";

import GeometryImage from "@/assets/images/home/geometry.png";
import AlgebraImage from "@/assets/images/home/algebra.png";
import ChemistyImage from "@/assets/images/home/chemistry.png";
import ComputerImage from "@/assets/images/home/computer.png";
import PopularImage from "@/assets/images/home/popular.png";
import LanguageImage from "@/assets/images/home/language.png";
import MathImage from "@/assets/images/home/math.png";
import CalcusImage from "@/assets/images/home/calcus.png";
import EnglishImage from "@/assets/images/home/english.png";
import ElementaryImage from "@/assets/images/home/elementary.png";

const PopularSubjectSection = () => {
  const subjects = [
    {
      image: GeometryImage,
      name: "Geometry Tutors",
    },
    {
      image: AlgebraImage,
      name: "Algebra Tutors",
    },
    {
      image: ChemistyImage,
      name: "Chemistry Tutors",
    },
    {
      image: ComputerImage,
      name: "Computer Tutors",
    },
    {
      image: PopularImage,
      name: "Popular Subjects",
    },
    {
      image: LanguageImage,
      name: "Language Tutors",
    },
    {
      image: MathImage,
      name: "Math Tutors",
    },
    {
      image: CalcusImage,
      name: "Calcus Tutors",
    },
    {
      image: EnglishImage,
      name: "English Tutors",
    },
    {
      image: ElementaryImage,
      name: "Elementary Tutors",
    },
  ];
  return (
    <div className={styles.popular_subject_section}>
      <div className={styles.section_inner}>
        <h2>Popular Subjects</h2>
        <div className={styles.subjects}>
          {subjects.map((item, index) => (
            <div className={styles.subject} key={index}>
              <div className={styles.image_wrap}>
                <Image src={item.image} alt="subject" />
              </div>
              <p>{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularSubjectSection;
