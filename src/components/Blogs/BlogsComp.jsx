import React from "react";
import BlogCard from "./BlogCard";
import Img1 from "../../assets/places/tajmahal.jpg";
import Img2 from "../../assets/places/water.jpg";
import Img3 from "../../assets/places/boat.jpg";

const BlogsData = [
  {
    id: 1,
    image: Img1,
    title: "Top places to visit in India",
    description:
  "India is a land of incredible diversity where every region tells a unique story through its culture, history, and traditions. From the timeless beauty of the Taj Mahal in Agra to the royal palaces of Rajasthan and the peaceful backwaters of Kerala, travelers can experience a wide range of unforgettable destinations. The country offers vibrant festivals, colorful markets, ancient temples, and breathtaking natural landscapes that attract visitors from all over the world. Food lovers can enjoy a rich variety of regional cuisines, each filled with bold flavors and authentic spices. Whether exploring the snowy Himalayas, relaxing on Goa’s beaches, or walking through historic forts and monuments, India provides experiences that combine adventure, spirituality, and heritage. Every journey across India introduces travelers to warm hospitality, deep-rooted traditions, and memories that last a lifetime.",
    author: "Someone",
    date: "April 22, 2025",
  },
  {
    id: 1,
    image: Img2,
    title: "Top places to visit in US",
   description:
  "The United States offers an extraordinary range of travel experiences, making it one of the most diverse destinations in the world. Visitors can explore iconic cities like New York, known for its skyline and cultural energy, or Los Angeles, famous for entertainment and beautiful coastal views. Nature enthusiasts can discover breathtaking national parks such as Yellowstone, Yosemite, and the Grand Canyon, each showcasing stunning landscapes shaped over millions of years. From road trips along Route 66 to relaxing vacations in Hawaii or Florida, the country provides endless opportunities for adventure and relaxation. Travelers can experience different cultures, cuisines, and lifestyles across every state, creating a journey filled with discovery and excitement. Whether you seek urban exploration, outdoor adventure, or family-friendly attractions, the United States delivers unforgettable travel moments.",
    author: "Someone",
    date: "April 22, 2025",
  },
  {
    id: 1,
    image: Img3,
    title: "Top places to visit in Japan",
    description:
  "Japan is a fascinating destination where ancient traditions exist harmoniously alongside cutting-edge technology and modern innovation. Visitors can explore historic temples and shrines in Kyoto, witness the vibrant energy of Tokyo’s futuristic cityscape, or enjoy the peaceful beauty of Mount Fuji and surrounding natural landscapes. Seasonal experiences such as cherry blossom viewing in spring and colorful autumn foliage attract travelers seeking breathtaking scenery. Japanese culture emphasizes respect, simplicity, and attention to detail, which can be seen in everything from traditional tea ceremonies to world-renowned cuisine like sushi and ramen. Efficient transportation systems make traveling across the country smooth and convenient, allowing visitors to experience both bustling cities and quiet countryside villages. Japan offers a perfect balance of culture, nature, and modern living, creating a travel experience that feels both exciting and deeply meaningful.",
    author: "Someone",
    date: "April 22, 2025",
  },
];

const BlogsComp = () => {
  return (
    <>
      <div className="dark:bg-gray-900 dark:text-white py-10">
        <section data-aos="fade-up" className="container ">
          <h1 className=" my-8 border-l-8 border-primary/50 py-2 pl-2 text-3xl font-bold">
            Our Latest Blogs
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {BlogsData.map((item) => (
              <BlogCard key={item.id} {...item} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default BlogsComp;
