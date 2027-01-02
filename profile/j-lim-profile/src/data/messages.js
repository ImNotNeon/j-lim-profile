// Text on the banner the plane tows, per section, and the words it skywrites.
// Skywriting only draws letters listed in LETTER_GLYPHS (engine/plane3d.js).
import { PROJECTS } from "./projects";

export const BANNER_MESSAGES = {
  hero: "HI, I'M JENRICK!",
  projects: `${PROJECTS.length} BUILDS · OLAP + WEB`,
  skills: "PYTHON · JS · SQL · C",
  journey: "DLSU · CGPA 3.60",
  lounge: "SEAT 01A · MNL",
  contact: "CLEARED TO HIRE!"
};

export const SKY_WORDS = ["HI!", "WOOF", "HIRE ME", "3.60"];
