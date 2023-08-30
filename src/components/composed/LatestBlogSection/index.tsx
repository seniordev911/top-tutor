import React, { FC } from "react";
import Image from "next/image";

import styles from "./index.module.scss";

import BlogImage1 from "@/assets/images/home/blog-1.png";
import BlogImage2 from "@/assets/images/home/blog-2.png";
import BlogImage3 from "@/assets/images/home/blog-3.png";
import { StaticImageData } from "next/image";

interface IData {
  image: StaticImageData;
  category: string;
  title: string;
}

interface IBlogItem {
  data: IData;
}

const BlogItem: FC<IBlogItem> = ({ data }) => {
  return (
    <div className={styles.blog_item}>
      <Image src={data.image} alt="blog" />
      <label>{data.category}</label>
      <p>{data.title}</p>
    </div>
  );
};

const LatestBlogSection = () => {
  const blogs = [
    {
      image: BlogImage1,
      category: "Online Tutoring",
      title: "5 Tips for Structuring a Tutoring Session",
    },
    {
      image: BlogImage2,
      category: "Online Tutoring",
      title: "7 Game Ideas to Make Math Fun",
    },
    {
      image: BlogImage3,
      category: "Online Tutoring",
      title: "7 Tips to Make Tutoring Sessions Fun",
    },
  ];
  return (
    <div className={styles.latest_blog_section}>
      <div className={styles.section_inner}>
        <h2>Our Blogs</h2>
        <div className={styles.blogs}>
          {blogs.map((item, index) => (
            <BlogItem data={item} key={index} />
          ))}
        </div>
        <button>View All</button>
      </div>
    </div>
  );
};

export default LatestBlogSection;
