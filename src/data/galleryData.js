import image1 from "../assets/nigalvugal-images/image1.jpg";
import image2 from "../assets/nigalvugal-images/image2.jpg";
import image3 from "../assets/nigalvugal-images/image3.jpg";
import image4 from "../assets/nigalvugal-images/image4.jpg";
import image5 from "../assets/nigalvugal-images/image5.jpg";
import image6 from "../assets/nigalvugal-images/image6.jpg";
import image7 from "../assets/nigalvugal-images/image7.jpg";
import image8 from "../assets/nigalvugal-images/image8.jpg";
import image9 from "../assets/nigalvugal-images/image9.jpg";
import image10 from "../assets/nigalvugal-images/image10.jpg";
import image11 from "../assets/nigalvugal-images/image11.jpg";
import image12 from "../assets/nigalvugal-images/image12.jpeg";
import image13 from "../assets/nigalvugal-images/image13.jpeg";
import image14 from "../assets/nigalvugal-images/image14.jpeg";
import image15 from "../assets/nigalvugal-images/image15.jpeg";
import image16 from "../assets/nigalvugal-images/image16.jpeg";
import image18 from "../assets/nigalvugal-images/image18.jpeg";
import image19 from "../assets/nigalvugal-images/image19.jpeg";
import image20 from "../assets/nigalvugal-images/image20a.jpeg";
import image22 from "../assets/nigalvugal-images/image22.jpeg";
import image23 from "../assets/nigalvugal-images/image23.jpeg";
import image24 from "../assets/nigalvugal-images/image24.jpeg";
import image25 from "../assets/nigalvugal-images/image25.jpeg";
import image26 from "../assets/nigalvugal-images/image26.jpeg";
import image27 from "../assets/nigalvugal-images/image27.jpeg";
import image28 from "../assets/nigalvugal-images/image28.jpeg";
import image29 from "../assets/nigalvugal-images/image29.jpeg";
import image30 from "../assets/nigalvugal-images/image30.jpeg";
import image31 from "../assets/nigalvugal-images/image31.jpeg";
import image32 from "../assets/nigalvugal-images/image32.jpeg";
import image33 from "../assets/nigalvugal-images/image33.jpeg";
import image34 from "../assets/nigalvugal-images/image34.jpeg";
import image35 from "../assets/nigalvugal-images/image35.jpeg";
import image36 from "../assets/nigalvugal-images/image36.jpeg";
import image37 from "../assets/nigalvugal-images/image37.jpeg";
import image38 from "../assets/nigalvugal-images/image38.jpeg";
import image39 from "../assets/nigalvugal-images/image39.jpeg";
import image40 from "../assets/nigalvugal-images/image40.jpeg";
import image41 from "../assets/nigalvugal-images/image41.jpeg";
import image42 from "../assets/nigalvugal-images/image42.jpeg";
import image43 from "../assets/nigalvugal-images/image43.jpeg";
import image44 from "../assets/nigalvugal-images/image44.jpeg";
import image45 from "../assets/nigalvugal-images/image45.jpeg";
import image46 from "../assets/nigalvugal-images/image46.jpeg";
import image47 from "../assets/nigalvugal-images/image47.jpeg";

export const GALLERY_CATEGORIES = [
  "all",
  "Academic & Institutional Events",
  "Conferences & Seminars",
  "THAVAPUTHALVI Activities",
  "WE THE CHANGE Events",
  "Community Development",
  "Leadership & Public Engagement",
];

const RAW_IMAGES = [
  image47, image23, image24, image25, image26, image27, image28, image29, image30,
  image31, image32, image33, image34, image35, image36, image37, image38, image39,
  image40, image41, image42, image45, image43, image44, image46, image12, image13,
  image14, image15, image16, image20, image18, image19, image22, image1, image2,
  image3, image4, image5, image6, image7, image8, image9, image10, image11,
];

/**
 * Original supplied event photographs. Category tags and confirmed dates/captions
 * can be added per item once confirmed by the owner.
 */
export const GALLERY_ITEMS = RAW_IMAGES.map((src, idx) => ({
  id: `event-photo-${idx + 1}`,
  src,
  altEn: `Prof. Dr. Subathra Chelladurai — Event & Community Programme Photograph ${idx + 1}`,
  altTa: `முனைவர் சுபத்ரா செல்லத்துரை — நிகழ்ச்சி மற்றும் சமூகப் பணிப் புகைப்படம் ${idx + 1}`,
  category: "all",
}));
