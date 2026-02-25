import React from "react";
import PlaceCard from "./PlaceCard";
import Img1 from "../../assets/places/boat.jpg";
import Img2 from "../../assets/places/tajmahal.jpg";
import Img3 from "../../assets/places/water.jpg";
import Img4 from "../../assets/places/place4.jpg";
import Img5 from "../../assets/places/place5.jpg";
import Img6 from "../../assets/places/place6.jpg";

const PlacesData = [
  {
    img: Img1,
    title: "Lake Boat Experience",
    location: "USA",
    description:
      "Enjoy a peaceful boat ride across scenic lakes surrounded by breathtaking landscapes. Perfect for travelers seeking relaxation, photography opportunities, and a calm escape into nature away from busy city life.",
    price: "₹55,000",
    type: "Relaxation & Nature",
  },
  {
    img: Img2,
    title: "Taj Mahal",
    location: "India",
    description:
      "One of the Seven Wonders of the World, the Taj Mahal represents timeless love and stunning Mughal architecture. Visitors can explore its marble beauty, peaceful gardens, and rich historical significance in Agra.",
    price: "₹18,000",
    type: "Cultural & Heritage",
  },
  {
    img: Img3,
    title: "Underwater Adventure",
    location: "USA",
    description:
      "Discover the magical underwater world through guided diving and snorkeling experiences. Explore vibrant marine life, coral reefs, and crystal-clear waters in a safe and unforgettable adventure.",
    price: "₹48,000",
    type: "Adventure",
  },
  {
    img: Img4,
    title: "Sydney City Tour",
    location: "Australia",
    description:
      "Explore Sydney’s iconic landmarks including the Opera House, Harbour Bridge, and beautiful coastal beaches. Experience a perfect mix of urban lifestyle, culture, and stunning ocean views.",
    price: "₹72,000",
    type: "City & Culture",
  },
  {
    img: Img5,
    title: "Los Angeles",
    location: "United States",
    description:
      "Experience the glamour of Hollywood, sunny beaches, and vibrant nightlife in Los Angeles. A perfect destination for entertainment lovers, shopping enthusiasts, and coastal explorers.",
    price: "₹68,000",
    type: "City & Entertainment",
  },
  {
    img: Img6,
    title: "Las Vegas",
    location: "Nevada, USA",
    description:
      "Known for its world-famous casinos, luxury resorts, and exciting nightlife, Las Vegas offers unforgettable entertainment experiences along with spectacular shows and fine dining.",
    price: "₹60,000",
    type: "Luxury & Entertainment",
  },
];

const Places = ({ handleOrderPopup }) => {
  return (
    <>
      <div className="dark:bg-gray-900 dark:text-white bg-gray-50 py-10">
        <section data-aos="fade-up" className="container ">
          <h1 className=" my-8 border-l-8 border-primary/50 py-2 pl-2 text-3xl font-bold">
            Best Places to Visit
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {PlacesData.map((item, index) => (
              <PlaceCard
                handleOrderPopup={handleOrderPopup}
                key={index}
                {...item}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default Places;
