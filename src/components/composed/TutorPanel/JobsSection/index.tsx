import React from "react";

import styles from "./index.module.scss";

import Customer1Image from "@/assets/images/tutorpanel/jobs/customer1.png";
import Customer2Image from "@/assets/images/tutorpanel/jobs/customer2.png";
import Customer3Image from "@/assets/images/tutorpanel/jobs/customer3.png";
import Customer4Image from "@/assets/images/tutorpanel/jobs/customer4.png";
import Customer5Image from "@/assets/images/tutorpanel/jobs/customer5.png";
import Customer6Image from "@/assets/images/tutorpanel/jobs/customer6.png";
import Customer7Image from "@/assets/images/tutorpanel/jobs/customer7.png";
import Customer8Image from "@/assets/images/tutorpanel/jobs/customer8.png";
import JobItem from "@/components/based/JobItem";

const JobsSection = () => {
  const jobsData = [
    {
      CustomerPhoto: Customer1Image,
      title: "Algebra Tutor",
      name: "Noah Williams",
      hourly_rate: 20,
      subject: "Physics, Music, Mathematics",
      grade: 11,
      description:
        "Seeking a passionate and skilled tutor to inspire students in the realms of music, mathematics, and physics. Join our team to harmonize knowledge, solve equations, and amplify curiosity! We're on the hunt for a versatile tutor who can orchestrate the worlds of math, physics, and music to create a symphony of learning for our students.",
    },
    {
      CustomerPhoto: Customer2Image,
      title: "Physics Tutor",
      name: "Dina Dorie",
      hourly_rate: 20,
      subject: "Physics, Music, Mathematics",
      grade: 11,
      description:
        "Seeking a passionate and skilled tutor to inspire students in the realms of music, mathematics, and physics. Join our team to harmonize knowledge, solve equations, and amplify curiosity! We're on the hunt for a versatile tutor who can orchestrate the worlds of math, physics, and music to create a symphony of learning for our students.",
    },
    {
      CustomerPhoto: Customer3Image,
      title: "Math's Tutor",
      name: "Ahad Mustafa",
      hourly_rate: 20,
      subject: "Physics, Music, Mathematics",
      grade: 11,
      description:
        "Seeking a passionate and skilled tutor to inspire students in the realms of music, mathematics, and physics. Join our team to harmonize knowledge, solve equations, and amplify curiosity! We're on the hunt for a versatile tutor who can orchestrate the worlds of math, physics, and music to create a symphony of learning for our students.",
    },
    {
      CustomerPhoto: Customer4Image,
      title: "Algebra Tutor",
      name: "Noah Williams",
      hourly_rate: 20,
      subject: "Physics, Music, Mathematics",
      grade: 11,
      description:
        "Seeking a passionate and skilled tutor to inspire students in the realms of music, mathematics, and physics. Join our team to harmonize knowledge, solve equations, and amplify curiosity! We're on the hunt for a versatile tutor who can orchestrate the worlds of math, physics, and music to create a symphony of learning for our students.",
    },
    {
      CustomerPhoto: Customer5Image,
      title: "Literature Tutor",
      name: "Jacob Tomy",
      hourly_rate: 20,
      subject: "Physics, Music, Mathematics",
      grade: 11,
      description:
        "Seeking a passionate and skilled tutor to inspire students in the realms of music, mathematics, and physics. Join our team to harmonize knowledge, solve equations, and amplify curiosity! We're on the hunt for a versatile tutor who can orchestrate the worlds of math, physics, and music to create a symphony of learning for our students.",
    },
    {
      CustomerPhoto: Customer6Image,
      title: "History Tutor",
      name: "Mina Rehman",
      hourly_rate: 20,
      subject: "Physics, Music, Mathematics",
      grade: 11,
      description:
        "Seeking a passionate and skilled tutor to inspire students in the realms of music, mathematics, and physics. Join our team to harmonize knowledge, solve equations, and amplify curiosity! We're on the hunt for a versatile tutor who can orchestrate the worlds of math, physics, and music to create a symphony of learning for our students.",
    },
    {
      CustomerPhoto: Customer7Image,
      title: "Biology Tutor",
      name: "Alexander",
      hourly_rate: 20,
      subject: "Physics, Music, Mathematics",
      grade: 11,
      description:
        "Seeking a passionate and skilled tutor to inspire students in the realms of music, mathematics, and physics. Join our team to harmonize knowledge, solve equations, and amplify curiosity! We're on the hunt for a versatile tutor who can orchestrate the worlds of math, physics, and music to create a symphony of learning for our students.",
    },
    {
      CustomerPhoto: Customer8Image,
      title: "Music Tutor",
      name: "Elif Shafak",
      hourly_rate: 20,
      subject: "Physics, Music, Mathematics",
      grade: 11,
      description:
        "Seeking a passionate and skilled tutor to inspire students in the realms of music, mathematics, and physics. Join our team to harmonize knowledge, solve equations, and amplify curiosity! We're on the hunt for a versatile tutor who can orchestrate the worlds of math, physics, and music to create a symphony of learning for our students.",
    },
    {
      CustomerPhoto: Customer8Image,
      title: "Language Tutor",
      name: "Musa Rizwan",
      hourly_rate: 20,
      subject: "Physics, Music, Mathematics",
      grade: 11,
      description:
        "Seeking a passionate and skilled tutor to inspire students in the realms of music, mathematics, and physics. Join our team to harmonize knowledge, solve equations, and amplify curiosity! We're on the hunt for a versatile tutor who can orchestrate the worlds of math, physics, and music to create a symphony of learning for our students.",
    },
  ];
  return (
    <div className={styles.jobs_section}>
      <h2>Open Jobs</h2>
      <div className={styles.jobs}>
        {jobsData.map((item, index) => (
          <JobItem key={index} data={item} className={styles.job_item} />
        ))}
      </div>
    </div>
  );
};

export default JobsSection;
