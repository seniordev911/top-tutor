import React from "react";
import Image from "next/image";
import clsx from "clsx";

import styles from "./index.module.scss";

import GetPaidImage from "@/assets/images/becometutor/get-paid.png";
import BiggerImage from "@/assets/images/becometutor/bigger.png";
import DifferenceImage from "@/assets/images/becometutor/difference.png";

const LeadNextGenerationSection = () => {
  const items = [
    {
      image: GetPaidImage,
      title: "Get Paid",
      description:
        "Our tutors range from part-time, to seasonal, to full-time. In this sense, a position at Top Tier tutoring can either provide a primary or supplementary source of income. Regardless, we send out payments at the same exact time each month, ensuring that you never need to worry about lost checks or unpaid hours. We hold a deep respect for the expertise of all our tutors, which is why we offer industry-leading rates commensurate with experience and workload.",
      className: styles.get_paid,
    },
    {
      image: BiggerImage,
      title: "Be a Part of Something Bigger",
      description:
        "WWhen you become a Top Tier Tutor, you are also joining an extensive network of leading educators committed to the mission of quality instruction. Utilizing our open lines of communication, you can gain feedback and guidance from our wellspring of other tutors while developing personalized programs for your students. Additionally, you will have opportunities to further broaden your horizons by collaborating with schools and curriculum specialists from all over the country. In this way, our tutors have a world of knowledge at their fingertips and are never hesitant to draw upon it.",
      className: styles.bigger,
    },
    {
      image: DifferenceImage,
      title: "Make a Difference",
      description:
        "While many students flourish under standardized education, some inevitably struggle with the lack of personalized attention and care. With Top Tier Tutoring, you’ll work directly with families & schools to close learning gaps, engender confidence, and build out individualized programs for students who desperately need them. Your work may also extend to enrichment plans, which provide further depth and stimulus to curious, advanced children.",
      className: styles.difference,
    },
  ];
  return (
    <div className={styles.lead_next_generatioin_section}>
      <div className={styles.section_inner}>
        <h2>Lead The Next generation</h2>
        <p>
          After decades of school, you have emerged on the other side—far wiser,
          and capable of so much more. It wasn’t always like this. You worked
          hard. You made mistakes. You found in yourself the capacity to
          overcome them. For these reasons, at Top Tier Tutoring, we do not
          simply bind our instructors to an organizational rulebook. Instead, we
          afford them the freedom to lead with their own hands. Whether you are
          a longtime educator, a graduate student, or a recent undergraduate, we
          would love to learn from you, and our students would too.
        </p>
        <div className={styles.items}>
          {items.map((item) => (
            <div className={clsx(styles.item, item.className)} key={item.title}>
              <div className={styles.image_wrap}>
                <Image src={item.image} />
              </div>
              <p>{item.title}</p>
              <label>{item.description}</label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LeadNextGenerationSection;
