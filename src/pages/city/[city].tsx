import React from "react";
import Image from "next/image";
import Head from "next/head";

import MarkerIcons from "@/assets/images/welcome/marker.svg";
import WelcomeSection from "@/components/composed/WelcomeSection";
import CallUsSection from "@/components/composed/CallUsSection";
import TutorNearMeSection from "@/components/composed/TutorNearMeSection";
import HiringEasySection from "@/components/composed/HiringEasySection";
import ReviewsSection from "@/components/composed/ReviewsSection";
import FaqSection from "@/components/composed/FaqSection";
import ToContactUsSection from "@/components/composed/ToContactUsSection";
import PopularListSection from "@/components/composed/PopularListSection";
import UniqueInfoSection from "@/components/composed/UniqueInfoSection";
import PopularPlaceSection from "@/components/composed/PopularPlaceSection";

const CityPage = ({ convertedCity, title, description }) => {
  const uniqueInfo = [
    {
      title: "Information About [City], [State]",
      content: "",
    },
    {
      title: "",
      content:
        "Biostatistics, a vital bridge between statistics and the intricacies of biological and medical data interpretation, has solidified its importance in realms such as research, pharmaceuticals, and public health. However, like many scientific disciplines, it poses inherent challenges to students due to its abstract concepts and the meticulous application of statistical methods. While traditional classroom education provides foundational knowledge, the advantages of in-person biostatistics tutoring cannot be ignored. Through this essay, we will explore the multifaceted benefits that in-person tutoring brings to the table, emphasizing its significance in personalized learning and real-world application.",
    },
    {
      title: "",
      content:
        "At the heart of the value proposition of in-person tutoring is the creation of a Personalized Learning Environment. In the vast sea of a classroom, it's easy for individual students to get lost in the crowd. Teachers address the group, sometimes missing the unique learning curves of each student. On the contrary, in-person tutoring champions a one-on-one engagement, tuning into a student’s strengths and weaknesses. The benefit is twofold. Firstly, the teaching methodology can be adapted to cater specifically to the individual, making the absorption of concepts more efficient. Secondly, it grants students the freedom of **Real-Time Feedback and Clarification**. In an era where immediacy is prized, being able to address doubts instantaneously is not just a luxury but a necessity. No longer do students need to harbor misconceptions; they can be clarified then and there, ensuring a robust and clear understanding.",
    },
    {
      title: "",
      content:
        "However, understanding is just one piece of the puzzle. Building Confidence is another crucial aspect. Isolated struggles can erode a student's self-assurance, making the journey through biostatistics seem more daunting than it actually is. Personal tutors not only bridge the knowledge gap but also act as pillars of emotional reassurance. As students navigate through and surmount challenges with their tutor by their side, they gradually gain the confidence to tackle even the most complex problems.",
    },
    {
      title: "The benefits of hiring a Tutor In [City], [State]",
      content: "",
    },
    {
      title: "",
      content:
        "Beyond the individual, the environment also plays a pivotal role in the learning process. In today's digital age, distractions are numerous, from smartphones to social media. In-person tutoring offers sanctuary in the form of a Distraction-Free Environment. This cocoon of focus ensures that in the limited time allocated for learning, maximum material is absorbed. It's not just about understanding theoretical concepts, but also about their **Enhanced Practical Application**. Tutors, with their experience, can paint real-world scenarios, elucidating the application of bio-statistical techniques in tangible settings, thereby bridging the often daunting gap between theory and practice.",
    },
    {
      title: "",
      content:
        "Flexibility is another jewel in the crown of in-person tutoring. Traditional classroom settings, by their very nature, cater to the average learner, inadvertently sidelining outliers. However, tutoring respects and acknowledges the **Flexible Pacing** required by each student. Concepts that are quickly grasped can be fast-tracked, while more challenging topics can be given the time they deserve. This ensures not just understanding, but mastery.",
    },
    {
      title: "",
      content:
        "Preparation for real-world challenges, particularly exams, is another arena where in-person tutoring shines. Tutors equip students with tools, mock tests, and strategies, ensuring Enhanced Exam Preparedness. This dedicated preparation serves as an antidote to the often crippling pre-exam stress, ensuring students face their assessments with confidence. Furthermore, a tutor's role isn't confined to just academic prowess; they are also a treasure trove of opportunities, providing insights into research, internships, and even job openings. ",
    },
    {
      title: "",
      content:
        "In wrapping up, it's evident that in-person biostatistics tutoring offers more than just academic assistance. It is a holistic approach to learning, addressing not just the intellect but also the emotions, confidence, and aspirations of the student. As the world leans more towards digital and remote methods, the timeless value of in-person interaction, especially in fields as complex as biostatistics, remains irreplaceable.",
    },
  ];
  const faqs = [
    {
      question: " How much does tutoring in [City], [State] cost?",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
    {
      question:
        "What are the benefits of in-person tutoring in [City], [State]?",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
    {
      question: "How long does it take to get a tutor in [City], [State]? ",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
    {
      question: "How many times a week do I need a tutor in [City], [State]?",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
    {
      question:
        "If I don't like my tutor in [City], [State], can I get a new one?",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
  ];
  const cities = [
    "Los Angeles, California",
    "San Antonio, Texas",
    "Fort Worth, Texas",
    "Omaha, Nebraska",
    "Louisville, Kentucky",
    "Nashville, Tennessee",
    "Chicago, Illinois",
    "Dallas, Texas",
    "Denver, Colorado",
    "Mesa, Arizona",
    "Miami, Florida",
    "Milwaukee, Wisconsin",
    "Houston, Texas",
    "San Jose, California",
    "San Jose, California",
    "Tulsa, Oklahoma",
    "Fresno, California",
    "Fresno, California",
    "Phoenix, Arizona",
    "Austin, Texas",
    "Portland, Oregon",
    "Tampa, Florida",
    "Mesa, Arizona",
    "Albuquerque, New Mexico",
    "Columbus, Ohio",
    "El Paso, Texas",
    "Tucson, Arizona",
    "Atlanta, Georgia",
    "Portland, Oregon",
    "Atlanta, Georgia",
  ];
  const subjects = [
    "Environmental Science",
    "English Literature",
    "Computer Science",
    "International Relations",
    "Hospitality Management",
    "Landscape Architecture",
    "Mathematics",
    "History",
    "Physical Education",
    "Architecture",
    "Music Theory",
    "Fashion Merchandising",
    "Physics",
    "Psychology",
    "Business Management",
    "Linguistics",
    "Medicine",
    "Electrical Engineering",
    "Biology",
    "Economics",
    "Business Management",
    "Art History",
    "Engineering",
    "Electrical Engineering",
    "Chemistry",
    "Sociology",
    "Philosophy",
    "Astronomy",
    "Statistics",
    "Horticulture",
  ];
  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <WelcomeSection
        title="Tutoring In [City], [State]"
        description={
          <ul>
            <div>
              <Image src={MarkerIcons} alt="marker" />
              <label>
                Hire highly-qualified In-person tutors in
                <span> [City], [State]</span>
              </label>
            </div>
            <div>
              <Image src={MarkerIcons} alt="marker" />
              <label>
                Local tutoring at home in <span>[City], [State]</span>
              </label>
            </div>
          </ul>
        }
        pageType="city"
      />
      <CallUsSection title1="We're Open and ready to set you up with a In-Person Tutor In [City], [State]" />
      <TutorNearMeSection
        title="Hire In-Person tutors In [City], [State]"
        description="Hire local tutors now"
      />
      <HiringEasySection city="City" state="State" />
      <CallUsSection title1="We're Open and ready to set you up with a In-Person Tutor In [City], [State]" />
      <ReviewsSection title="Check out our tutoring reviews In [City], [State]" />
      <PopularPlaceSection />
      <FaqSection title="FAQ about tutors In [City], [State]" faqs={faqs} />
      <ToContactUsSection title="Hire A [Subject] Tutor Near Me" />
      <PopularListSection
        title="Popular Cities Near [City], [State]"
        list={cities}
      />
      <PopularListSection
        title="Popular Subjects In [City], [State]"
        list={subjects}
      />
      <UniqueInfoSection data={uniqueInfo} />
    </div>
  );
};

export const getServerSideProps = async (context) => {
  const { city } = context.params;
  const convertedCity =
    city.charAt(0).toUpperCase() + city.slice(1).trim().replace(/-/g, " ");
  const title = `${convertedCity} Tutors Near Me | In-Person ${convertedCity} Tutoring`;
  const description = `${convertedCity} tutoring near me, provided by in-person ${convertedCity} experts. Hire local in-person ${convertedCity} tutors near me`;
  return {
    props: {
      convertedCity,
      title,
      description,
    },
  };
};

export default CityPage;
