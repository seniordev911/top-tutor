import React from "react";
import { NextSeo } from "next-seo";

import WelcomeSection from "@/components/composed/WelcomeSection";
import UnivercitySection from "@/components/composed/UnivercitySection";
import BenefitSection from "@/components/composed/BenefitSection";
import CallUsSection from "@/components/composed/CallUsSection";
import PopularListSection from "@/components/composed/PopularListSection";
import ReviewsSection from "@/components/composed/ReviewsSection";
import PopularSubjectSection from "@/components/composed/PopularSubjectSection";
import LatestBlogSection from "@/components/composed/LatestBlogSection";

const Home = ({ scrollToTop }) => {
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
  return (
    <>
      <NextSeo
        title="The Best In-Person Tutoring | Hire Local Tutors in 300+ Subjects"
        description="We exclusively offer in-person tutoring services for 300+ academic and test preparation subjects nationwide. Hire local tutors today!"
      />
      <WelcomeSection
        title="Hire Local Tutors In 300+ Subjects"
        description={
          <p>
            We exclusively offer in-person tutoring services for 300+ academic
            and test preparation subjects nationwide. Hire local tutors today!
          </p>
        }
        pageType="home"
        scrollToTop={scrollToTop}
      />
      <UnivercitySection />
      <BenefitSection />
      <CallUsSection title1="We're Open and ready to set you up with a In-Person Tutor " />
      <PopularListSection title="Popular Cities" list={cities} />
      <ReviewsSection title="Check out our In-Person tutoring reviews " />
      <PopularSubjectSection />
      <CallUsSection title1="Let Us Help" title2="Connect You With A Tutor" />
      <LatestBlogSection />
    </>
  );
};

export default Home;
