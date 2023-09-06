import React, { useEffect, useContext } from "react";
import Image from "next/image";
import Head from "next/head";

import { AppContext, AppContextType } from "@/context/AppContext";
import WelcomeSection from "@/components/composed/WelcomeSection";
import MarkerIcons from "@/assets/images/welcome/marker.svg";
import CallUsSection from "@/components/composed/CallUsSection";
import TutorNearMeSection from "@/components/composed/TutorNearMeSection";
import HiringEasySection from "@/components/composed/HiringEasySection";
import ReviewsSection from "@/components/composed/ReviewsSection";
import FaqSection from "@/components/composed/FaqSection";
import ToContactUsSection from "@/components/composed/ToContactUsSection";
import PopularListSection from "@/components/composed/PopularListSection";
import UniqueInfoSection from "@/components/composed/UniqueInfoSection";

const SubjectPage = ({ convertedSubject, title, description }) => {
  const { setSubject } = useContext(AppContext) as AppContextType;
  const uniqueInfo = [
    {
      title: "The Importance of In-Person [Subject] Tutoring Near Me",
      content:
        "In-person tutoring comes with clear advantages. First, it offers immediate feedback, meaning students get answers on the spot. This direct interaction also helps build a stronger connection and trust between the tutor and student. The hands-on approach means tutors can use tools and objects to make lessons engaging and clear. Plus, being face-to-face allows tutors to see when students are confused or need a change of pace, without waiting for them to speak up. On top of all that, regular in-person meetings encourage good habits like punctuality and discipline. In a nutshell, in-person sessions make learning more direct, interactive, and effective.",
    },
    {
      title: "What is [Subject]",
      content:
        "In-person tutoring comes with clear advantages. First, it offers immediate feedback, meaning students get answers on the spot. This direct interaction also helps build a stronger connection and trust between the tutor and student. The hands-on approach means tutors can use tools and objects to make lessons engaging and clear. Plus, being face-to-face allows tutors to see when students are confused or need a change of pace, without waiting for them to speak up. On top of all that, regular in-person meetings encourage good habits like punctuality and discipline. In a nutshell, in-person sessions make learning more direct, interactive, and effective.",
    },
    {
      title: "What you’ll learn in a [Subject] course",
      content:
        "In-person tutoring comes with clear advantages. First, it offers immediate feedback, meaning students get answers on the spot. This direct interaction also helps build a stronger connection and trust between the tutor and student. The hands-on approach means tutors can use tools and objects to make lessons engaging and clear. Plus, being face-to-face allows tutors to see when students are confused or need a change of pace, without waiting for them to speak up. On top of all that, regular in-person meetings encourage good habits like punctuality and discipline. In a nutshell, in-person sessions make learning more direct, interactive, and effective.",
    },
  ];
  const faqs = [
    {
      question: "How much does [Subject] tutoring cost near me?",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
    {
      question: "What are the benefits of in-person [Subject] tutoring?",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
    {
      question: "How long does it take to get a [Subject] tutor near me? ",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
    {
      question: "How many times a week do I need a [Subject] tutor?",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
    {
      question: "If I don't like my [Subject] tutor, can I get a new one?",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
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
  useEffect(() => {
    setSubject(convertedSubject);
  }, []);
  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <WelcomeSection
        title="[Subject] Tutors Near Me"
        description={
          <ul>
            <div>
              <Image src={MarkerIcons} alt="marker" />
              <label>
                Hire highly-qualified <span>[Subject]</span> tutors near me
              </label>
            </div>
            <div>
              <Image src={MarkerIcons} alt="marker" />
              <label>
                Hire private In-person <span>[Subject]</span> tutors
              </label>
            </div>
          </ul>
        }
        pageType="subject"
      />
      <CallUsSection title1="We're Open and ready to set you up with a In-Person [Subject] Tutor " />
      <TutorNearMeSection
        title="Hire In-Person [Subject] tutors Near Me"
        description="Contact and hire private in-person [Subject] tutors near"
      />
      <HiringEasySection subject="Subject" />
      <CallUsSection title1="We're Open and ready to set you up with a In-Person [Subject] Tutor " />
      <ReviewsSection title="Check out our [Subject] tutoring reviews Near Me" />
      <FaqSection title="FAQ about [Subject] tutors In Near Me" faqs={faqs} />
      <ToContactUsSection title="Hire A [Subject] Tutor Near Me" />
      <PopularListSection title="Popular Subjects" list={subjects} />
      <UniqueInfoSection data={uniqueInfo} />
    </div>
  );
};

export const getServerSideProps = async (context) => {
  const { subject } = context.params;
  const convertedSubject =
    subject.charAt(0).toUpperCase() +
    subject.slice(1).trim().replace(/-/g, " ");
  const title = `${convertedSubject} Tutors Near Me | In-Person ${convertedSubject} Tutoring`;
  const description = `${convertedSubject} tutoring near me, provided by in-person ${convertedSubject} experts. Hire local in-person ${convertedSubject} tutors near me`;
  return {
    props: {
      convertedSubject,
      title,
      description,
    },
  };
};

export default SubjectPage;
