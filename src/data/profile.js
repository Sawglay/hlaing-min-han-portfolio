// Add src/assets/cv.pdf to enable downloads automatically.
const cvFiles = import.meta.glob("../assets/cv.pdf", { eager: true, query: "?url", import: "default" });
export const profile = {
  name: "Hlaing Min Han",
  nickname: "G Lay",
  location: "Bangkok, Thailand",
  email: "hlaingminhan863@gmail.com",
  github: "https://github.com/Sawglay",
  linkedin: "https://www.linkedin.com/in/hlaing-min-han-7175ab2b2/",
  portrait: "",
  cv: cvFiles["../assets/cv.pdf"] || "",
  description:
    "A developer with a designer’s eye. Turning ideas into thoughtful digital experiences.",
};
