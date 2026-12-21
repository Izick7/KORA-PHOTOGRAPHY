import { SERVICES } from "../../shared/services.js"

export const site = {
  name: "Kora Studios",
  email: "hello@korastudios.com",
  location: "Lagos, Nigeria",
  instagram: "https://instagram.com/korastudios",
}

export const projects = [
  {
    name: "Amara",
    role: "Creative Director",
    category: "Personal Brand",
    image: "/images/Amara.jpg",
    alt: "Portrait of Amara by Kora Studios",
  },
  {
    name: "Tunde",
    role: "Product Designer",
    category: "Professional Portrait",
    image: "/images/Tunde.jpg",
    alt: "Portrait of Tunde by Kora Studios",
  },
  {
    name: "Zina",
    role: "Creative",
    category: "Creative Portrait",
    image: "/images/Zina.jpg",
    alt: "Portrait of Zina by Kora Studios",
  },
  {
    name: "Ife",
    role: "Founder",
    category: "Personal Brand",
    image: "/images/Ife.jpg",
    alt: "Portrait of Ife by Kora Studios",
  },
  {
    name: "Emeka",
    role: "Professional",
    category: "Professional Portrait",
    image: "/images/Emeka.jpg",
    alt: "Portrait of Emeka by Kora Studios",
  },
]

export const services = [
  {
    id: "personal-brand",
    number: "01",
    title: SERVICES.personalBrand,
    image: "/images/BrandImg.jpg",
    alt: "Personal brand photography session",
    summary:
      "Photography built around your identity, your work, and the presence you want to project.",
    description:
      "A full personal-brand set for founders, creatives and professionals who need more than one good photograph. We plan the story, the setting and the range of images your brand actually needs — from profile portraits to pieces that live across your site and socials.",
    includes: [
      "Creative direction and visual planning",
      "Guided studio or on-location session",
      "Wardrobe and styling guidance",
      "A curated set of edited images for web, social and print",
    ],
  },
  {
    id: "professional-portrait",
    number: "02",
    title: SERVICES.professionalPortrait,
    image: "/images/PortraitImg.jpg",
    alt: "Professional portrait photography",
    summary:
      "Clean, intentional portraits for profiles, websites, publications and professional presence.",
    description:
      "A focused session for the image that introduces you before you enter the room. We keep the approach simple and precise, with direction that puts you at ease and a result that feels current, confident and unmistakably you.",
    includes: [
      "Pre-session conversation about how the image will be used",
      "Guided portrait session with lighting direction",
      "Professional retouching",
      "Edited images ready for LinkedIn, websites and press",
    ],
  },
  {
    id: "creative-portrait",
    number: "03",
    title: SERVICES.creativePortrait,
    image: "/images/CreativePortrait.jpg",
    alt: "Creative portrait photography",
    summary:
      "More expressive portraiture for images that feel personal, distinctive and considered.",
    description:
      "For when the brief calls for something with more atmosphere. We explore mood, movement and styling to create portraits that sit between documentation and art — still recognisably you, but with a stronger point of view.",
    includes: [
      "Concept and mood development",
      "Creative direction on set",
      "Expressive lighting and composition",
      "A refined selection of edited images",
    ],
  },
]

export const faqs = [
  {
    question: "Do I need to know how to pose?",
    answer:
      "No. Direction is part of the session. We guide expression, movement and positioning throughout, so you never have to perform or guess what to do with your hands.",
  },
  {
    question: "Where do sessions take place?",
    answer:
      "Sessions can happen in a Lagos studio or on location. If you have a space that fits your brand, we can build the session around it.",
  },
  {
    question: "How far ahead should I book?",
    answer:
      "A few weeks is usually comfortable, though availability changes. Send your preferred dates and we will confirm what is possible.",
  },
  {
    question: "What should I wear?",
    answer:
      "Once your session is confirmed, we share a short guide based on the mood and purpose of the shoot. The aim is simple: clothes that feel like you, without fighting the image.",
  },
  {
    question: "Can I use the images for my business?",
    answer:
      "Yes. Standard personal and brand usage is included. If you need broader licensing, tell us what it is for and we will include it in your quote.",
  },
]
