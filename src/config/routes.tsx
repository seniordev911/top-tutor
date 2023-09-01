import React from "react";

import { RouteType } from "./types";

export const APP_ROUTES: RouteType[] = [
  {
    label: "Subject",
    subjectMenu: [
      {
        label: "Grades K-5 Subjects",
        subjectMenu: [
          {
            label: "English",
          },
          {
            label: "Math",
          },
          {
            label: "Phonics",
          },
          {
            label: "Reading",
          },
          {
            label: "Study Skills",
          },
          {
            label: "Writing",
          },
        ],
      },
      {
        label: "AP",
        subjectMenu: [
          {
            label: "AP Biology",
          },
          {
            label: "AP Calculus",
          },
          {
            label: "AP Chemistry",
          },
          {
            label: "AP Computer Science",
          },
          {
            label: "AP French",
          },
          {
            label: "AP History",
          },
          {
            label: "AP  Human Geography",
          },
          {
            label: "AP Macroeconomics",
          },
          {
            label: "AP Microeconomics",
          },
          {
            label: "AP Physics",
          },
          {
            label: "AP Spanish",
          },
          {
            label: "AP Statistics",
          },
          {
            label: "AP US History",
          },
          {
            label: "AP  World History",
          },
        ],
      },
      {
        label: "Business",
        subjectMenu: [
          {
            label: "Accounting",
          },
          {
            label: "Business Calculus",
          },
          {
            label: "Economics",
          },
          {
            label: "Finance",
          },
          {
            label: "Marketing",
          },
          {
            label: "Microsoft Excel",
          },
          {
            label: "MBA",
          },
          {
            label: "Supply Chain Management",
          },
        ],
      },
      {
        label: "Humanities",
        subjectMenu: [
          {
            label: "Essay Editing",
          },
          {
            label: "History",
          },
          {
            label: "Law",
          },
          {
            label: "Literature",
          },
          {
            label: "Theology",
          },
        ],
      },
      {
        label: "Languages",
        subjectMenu: [
          {
            label: "Arabic",
          },
          {
            label: "Bengali",
          },
          {
            label: "French",
          },
          {
            label: "German",
          },
          {
            label: "Hindi",
          },
          {
            label: "Italian",
          },
          {
            label: "Japanese",
          },
          {
            label: "Korean",
          },
          {
            label: "Latin",
          },
          {
            label: "Mandarin Chinese",
          },
          {
            label: "Sign Language",
          },
          {
            label: "Spanish",
          },
        ],
      },
      {
        label: "Learning Differences",
        subjectMenu: [
          {
            label: "ADD & ADHD",
          },
          {
            label: "Autism",
          },
          {
            label: "Dyslexia",
          },
          {
            label: "Learning Disabilities",
          },
          {
            label: "Sign Language",
          },
          {
            label: "Special Education",
          },
        ],
      },
      {
        label: "Math",
        subjectMenu: [
          {
            label: "Calculus",
          },
          {
            label: "Algebra",
          },
          {
            label: "College Math",
          },
          {
            label: "Common Core Math",
          },
          {
            label: "Elementary School Math",
          },
          {
            label: "Geometry",
          },
          {
            label: "High School Math",
          },
          {
            label: "Middle School Math",
          },
          {
            label: "Pre-Calculus",
          },
          {
            label: "Statistics",
          },
          {
            label: "Trigonometry",
          },
        ],
      },
      {
        label: "Science",
        subjectMenu: [
          {
            label: "Anatomy",
          },
          {
            label: "Biology",
          },
          {
            label: "Chemistry",
          },
          {
            label: "Organic Chemistry",
          },
          {
            label: "Physical Chemistry",
          },
          {
            label: "Physics",
          },
          {
            label: "Physiology",
          },
        ],
      },
      {
        label: "Tech & Engineering",
        subjectMenu: [
          {
            label: "AutoCAD",
          },
          {
            label: "C++",
          },
          {
            label: "Chemical Engineering",
          },
          {
            label: "Civil Engineering",
          },
          {
            label: "Computer Science",
          },
          {
            label: "Electrical Engineering",
          },
          {
            label: "Industrial Engineering",
          },
          {
            label: "HTML & CSS",
          },
          {
            label: "Java",
          },
          {
            label: "Material Science & Engineering",
          },
          {
            label: "Mechanical Engineering",
          },
          {
            label: "Python",
          },
          {
            label: "Ruby",
          },
          {
            label: "SQL",
          },
          {
            label: "Thermodynamics",
          },
        ],
      },
      {
        label: "Popular Subjects",
        subjectMenu: [
          {
            label: "Biostatistics",
          },
          {
            label: "Coding",
          },
          {
            label: "College Essay",
          },
          {
            label: "Essay Editing",
          },
          {
            label: "Homeschool",
          },
          {
            label: "Minecraft",
          },
          {
            label: "Preschool",
          },
        ],
      },
      {
        label: "Grade Level",
        subjectMenu: [
          {
            label: "Kindergarten",
          },
          {
            label: "1st Grade",
          },
          {
            label: "2nd Grade",
          },
          {
            label: "3rd Grade",
          },
          {
            label: "4th Grade",
          },
          {
            label: "5th Grade",
          },
          {
            label: "6th Grade",
          },
          {
            label: "7th Grade",
          },
          {
            label: "8th Grade",
          },
          {
            label: "College",
          },
          {
            label: "High School",
          },
        ],
      },
    ],
  },
  {
    label: "Test Preprations",
    subjectMenu: [
      {
        label: "K-8 Exams",
        subjectMenu: [
          {
            label: "Cog AT",
          },
          {
            label: "ISEE",
          },
          {
            label: "MAP",
          },
          {
            label: "SHSAT",
          },
          {
            label: "SSAT",
          },
        ],
      },
      {
        label: "High School Exams",
        subjectMenu: [
          {
            label: "ASVAB",
          },
          {
            label: "AP",
            subjectMenu: [
              {
                label: "AP Biology",
              },
              {
                label: "AP Calculus",
              },
              {
                label: "AP Chemistry",
              },
              {
                label: "AP Computer Science",
              },
              {
                label: "AP French",
              },
              {
                label: "AP History",
              },
              {
                label: "AP  Human Geography",
              },
              {
                label: "AP Macroeconomics",
              },
              {
                label: "AP Microeconomics",
              },
              {
                label: "AP Physics",
              },
              {
                label: "AP Spanish",
              },
              {
                label: "AP Statistics",
              },
              {
                label: "AP US History",
              },
              {
                label: "AP  World History",
              },
            ],
          },
          {
            label: "GED",
          },
          {
            label: "HSPT",
          },
          {
            label: "IB",
          },
          {
            label: "ISEE",
          },
          {
            label: "SHSAT",
          },
          {
            label: "SSAT",
          },
          {
            label: "TACHS",
          },
        ],
      },
      {
        label: "College Entrance Exams",
        subjectMenu: [
          {
            label: "ACT",
            subjectMenu: [
              {
                label: "ACT Tutoring",
              },
              {
                label: "ACT Math",
              },
              {
                label: "ACT Reading",
              },
              {
                label: "ACT Science",
              },
              {
                label: "ACT Writing",
              },
              {
                label: "PSAT",
              },
            ],
          },
          {
            label: "SAT",
            subjectMenu: [
              {
                label: "SAT Tutoring",
              },
              {
                label: "SAT Math",
              },
              {
                label: "SAT Reading",
              },
              {
                label: "SAT Science",
              },
              {
                label: "SAT Writing",
              },
            ],
          },
        ],
      },
      {
        label: "Graduate School Entrance Exams",
        subjectMenu: [
          {
            label: "PCAT",
          },
          {
            label: "MCAT",
          },
          {
            label: "LSAT",
          },
          {
            label: "GMAT",
          },
          {
            label: "DAT",
          },
        ],
      },
      {
        label: "Certifications & Licenses",
        subjectMenu: [
          {
            label: "Bar",
          },
          {
            label: "CPA",
          },
          {
            label: "Finance",
            subjectMenu: [
              {
                label: "CAIA",
              },
              {
                label: "CFA",
              },
              {
                label: "CFP",
              },
            ],
          },
          {
            label: "Medical",
            subjectMenu: [
              {
                label: "COMPLEX",
              },
              {
                label: "NAPLEX",
              },
              {
                label: "USMLE",
              },
            ],
          },
          {
            label: "NCLEX",
            subjectMenu: [
              {
                label: "NMLS",
              },
              {
                label: "PMP",
              },
              {
                label: "Praxis",
              },
              {
                label: "Real Estate License",
              },
            ],
          },
          {
            label: "Securities",
            subjectMenu: [
              {
                label: "SIE",
              },
              {
                label: "Series 7",
              },
              {
                label: "Series 65",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    label: "Popular Cities",
    subjectMenu: [
      {
        label: "Atlanta GA",
      },
      {
        label: "Boston MA",
      },
      {
        label: "Brooklyn NY",
      },
      {
        label: "Chicago Il",
      },
      {
        label: "Dallas TX",
      },
      {
        label: "Denver CO",
      },
      {
        label: "Houston TX",
      },
      {
        label: "Kansas City MO",
      },
      {
        label: "Los Angeles CA",
      },
      {
        label: "Miami Fl",
      },
      {
        label: "New York City NY",
      },
      {
        label: "Philadelphia PA",
      },
      {
        label: "Phoenix AZ",
      },
      {
        label: "San Diego CA",
      },
      {
        label: "San Francisco CA",
      },
      {
        label: "Seattle WA",
      },
      {
        label: "St. Louis MO",
      },
      {
        label: "Toronto Canada",
      },
      {
        label: "Vancouver Canada",
      },
      {
        label: "Washington DC",
      },
    ],
  },
];
