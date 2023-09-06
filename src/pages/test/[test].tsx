import React, { useContext, useEffect } from "react";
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

const TestPage = ({ convertedTest, title, description }) => {
  const { setTest } = useContext(AppContext) as AppContextType;
  const uniqueInfo = [
    {
      title: "What is the [Test] Exam",
      content:
        "In-person tutoring comes with clear advantages. First, it offers immediate feedback, meaning students get answers on the spot. This direct interaction also helps build a stronger connection and trust between the tutor and student. The hands-on approach means tutors can use tools and objects to make lessons engaging and clear. Plus, being face-to-face allows tutors to see when students are confused or need a change of pace, without waiting for them to speak up. On top of all that, regular in-person meetings encourage good habits like punctuality and discipline. In a nutshell, in-person sessions make learning more direct, interactive, and effective.",
    },
    {
      title: "What Sections are Within the [Test] Exam",
      content:
        "In-person tutoring comes with clear advantages. First, it offers immediate feedback, meaning students get answers on the spot. This direct interaction also helps build a stronger connection and trust between the tutor and student. The hands-on approach means tutors can use tools and objects to make lessons engaging and clear. Plus, being face-to-face allows tutors to see when students are confused or need a change of pace, without waiting for them to speak up. On top of all that, regular in-person meetings encourage good habits like punctuality and discipline. In a nutshell, in-person sessions make learning more direct, interactive, and effective.",
    },
    {
      title: "How is the [Test] Exam Scored",
      content:
        "In-person tutoring comes with clear advantages. First, it offers immediate feedback, meaning students get answers on the spot. This direct interaction also helps build a stronger connection and trust between the tutor and student. The hands-on approach means tutors can use tools and objects to make lessons engaging and clear. Plus, being face-to-face allows tutors to see when students are confused or need a change of pace, without waiting for them to speak up. On top of all that, regular in-person meetings encourage good habits like punctuality and discipline. In a nutshell, in-person sessions make learning more direct, interactive, and effective.",
    },
    {
      title: "The Benefits of In-Person [Test] Exam Tutoring",
      content:
        "In-person tutoring comes with clear advantages. First, it offers immediate feedback, meaning students get answers on the spot. This direct interaction also helps build a stronger connection and trust between the tutor and student. The hands-on approach means tutors can use tools and objects to make lessons engaging and clear. Plus, being face-to-face allows tutors to see when students are confused or need a change of pace, without waiting for them to speak up. On top of all that, regular in-person meetings encourage good habits like punctuality and discipline. In a nutshell, in-person sessions make learning more direct, interactive, and effective.",
    },
  ];
  const faqs = [
    {
      question: "How much does [Test] tutoring cost near me?",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
    {
      question: "What are the benefits of in-person [Test] tutoring?",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
    {
      question: "How long does it take to get a [Test] tutor near me? ",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
    {
      question: "How many times a week do I need a [Test] tutor?",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
    {
      question: "If I don't like my [Test] tutor, can I get a new one?",
      answer:
        "In-person Biostatistics tutoring offers distinct advantages that enrich both the Biostatistics tutor and student's learning experience. A standout benefit is the personal interaction that fosters a deeper connection, making students more comfortable seeking clarification and understanding complex topics. The immediacy of in-person sessions enables Biostatistics tutors to provide on-the-spot feedback, rectifying mistakes before they become habits, and tailoring lessons based on real-time observations. Such sessions also capture non-verbal cues, like body language and facial expressions, helping Biostatistics tutors adjust their approach based on the student's understanding and emotional state. Furthermore, subjects demanding hands-on engagement, such as art or specific science experiments, inherently benefit from in-person collaboration. Lastly, the in-person format naturally eliminates technical disruptions that often plague virtual learning platforms.",
    },
  ];
  const tests = [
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
    setTest(convertedTest);
  }, []);
  return (
    <div>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>
      <WelcomeSection
        title="[Test] Tutors Near Me"
        description={
          <ul>
            <div>
              <Image src={MarkerIcons} alt="marker" />
              <label>
                Hire highly-qualified <span>[Test]</span> tutors near me
              </label>
            </div>
            <div>
              <Image src={MarkerIcons} alt="marker" />
              <label>
                Hire private In-person <span>[Test]</span> tutors
              </label>
            </div>
          </ul>
        }
        pageType="test"
      />
      <CallUsSection title1="We're Open and ready to set you up with a In-Person [Test] Tutor " />
      <TutorNearMeSection
        title="Hire In-Person [Test] tutors Near Me"
        description="Contact and hire private in-person [Test] tutors near"
      />
      <HiringEasySection test="Test" />
      <CallUsSection title1="We're Open and ready to set you up with a In-Person [Test] Tutor " />
      <ReviewsSection title="Check out our [Test] tutoring reviews Near Me" />
      <FaqSection title="FAQ about [Test] tutors In Near Me" faqs={faqs} />
      <ToContactUsSection title="Hire A [Test] Tutor Near Me" />
      <PopularListSection title="Popular Test" list={tests} />
      <UniqueInfoSection data={uniqueInfo} />
    </div>
  );
};

export const getServerSideProps = async (context) => {
  const { test } = context.params;
  const convertedTest =
    test.charAt(0).toUpperCase() + test.slice(1).trim().replace(/-/g, " ");
  const title = `${convertedTest} Tutors Near Me | In-Person ${convertedTest} Tutoring & Test Prep`;
  const description = `${convertedTest} tutors near me, provided by in-person ${convertedTest} test preparation experts. Hire a local in-person ${convertedTest} tutor near me today`;
  return {
    props: {
      convertedTest,
      title,
      description,
    },
  };
};

export default TestPage;
