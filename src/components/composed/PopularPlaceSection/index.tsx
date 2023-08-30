import React from "react";
import { TbPointFilled } from "react-icons/tb";

import styles from "./index.module.scss";

const PopularPlaceSection = () => {
  const places = [
    {
      place: "Cerulean Lake Resort",
      address:
        "Address: 123 Pine Ridge Road, Cerulean Springs, Azure County, CA 98765",
    },
    {
      place: "Misty Meadows Lodge",
      address:
        "Address: 456 Foggy Lane, Misty Meadows, Greenridge Valley, NY 54321",
    },
    {
      place: "Sapphire Harbor Marina",
      address:
        "Address: 789 Oceanfront Avenue, Sapphire Bay, Azure Coast, FL 12345",
    },
    {
      place: "Whispering Pines Retreat",
      address:
        "Address: 101 Tranquil Trail, Whispering Pines, Serenity Valley, CO 67890",
    },
    {
      place: "Golden Sands Oasis",
      address: "Address: 234 Dune Road, Golden Sands, Sunhaven Beach, TX 56789",
    },
    {
      place: "Enchanted Forest Inn",
      address:
        "Address: 345 Magic Lane, Enchanted Hollow, Mystique Woods, WA 98765",
    },
    {
      place: "Crimson Peak Chalet",
      address: "Address: 678 Ember Heights, Crimson Peak, Ruby Ridge, MT 45678",
    },
    {
      place: "Amberbrook Vineyard Estate",
      address:
        "Address: 789 Grapevine Lane, Amberbrook Valley, Wineville, CA 23456",
    },
    {
      place: "Silver Cascade Cabin",
      address:
        "Address: 876 Waterfall Road, Silver Cascade, Moonlit Glen, OR 34567",
    },
    {
      place: "Harmony Haven Retreat",
      address:
        "Address: 357 Ember Heights, Harmony Haven Retreat, Ruby Ridge, MT 45678",
    },
    {
      place: "Green Valley Park",
      address: "Address: 123 Meadow Lane, Green Valley, CA 98765, USA",
    },
    {
      place: "Sunset Haven Lodge",
      address: "Address: 234 Lakeside Avenue, Sunset Haven, AZ 67890, USA",
    },
  ];
  return (
    <div className={styles.popular_place_section}>
      <div className={styles.section_inner}>
        <h2>Popular places to meet a tutor in [City], [State]</h2>
        <div className={styles.list}>
          {places.map((item, index) => (
            <div className={styles.place} key={index}>
              <TbPointFilled />
              <div className={styles.info}>
                <p>{item.place}</p>
                <label>{item.address}</label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularPlaceSection;
