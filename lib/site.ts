export const SITE = {
  name: "Towo Global",
  phone: "+234 803 371 1533",
  tel: "+2348033711533",
  whatsapp: "2348033711533",
  location: "Ile-Ife, Osun State, Nigeria",
  hours: "Mon to Sat, 9:00am to 6:00pm",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ile-Ife%2C+Osun+State",
};

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

// Fill these in when you have the real details.
export const OWNER = { name: "", role: "Founder and Managing Director" };
export const SOCIALS: { name: string; handle: string; url: string }[] = [
  // { name: "Instagram", handle: "@towoglobal", url: "https://instagram.com/..." },
];
