const seedProjectRows = [
  ["TerraFlux", "TerraFlux.jpg", "2025", "Generative World", "Systems"],
  ["SecondMatter", "second matter/booklet/cover.jpg", "2026", "Material System", "Matter"],
  ["One Sun", "one sun.jpg", "2026", "Competition Project", "Worlds"],
  ["Waiting for Migration", "Waiting for Migration.jpg", "2025", "Competition Project", "Worlds"],
  ["922", "922-Fabricated Surface.jpg", "2025", "Visual Study", "Images"],
  ["After Everyone Left", "After Everyone Left.jpg", "2025", "Competition Project", "Worlds"],
  ["Commune for Elderly", "Commune for Elderly.png", "2024", "Housing Proposal", "Architecture"],
  ["Corrrupted Parliment", "Corrrupted Parliment.jpg", "2024", "Speculative Institution", "Worlds"],
  ["Hospital Clinic", "Hospital Clinic.png", "2023", "Professional Work", "Architecture"],
  ["Housing in Kadikoy", "Housing in kadıköy.png", "2022", "Housing Project", "Architecture"],
  ["Castellated RE-USE", "Castellated RE-USE.gif", "2025", "Material Research", "Matter"],
  ["Soul Metropolitan Library", "Soul Metropolitan Library.jpg", "2023", "Public Building", "Architecture"],
  ["Urchin Pavilion", "Urchin Pavilion.png", "2024", "Pavilion Proposal", "Architecture"],
  ["Color Atlas", "Color Atlas.jpg", "2024", "Image Research", "Images"],
  ["Core Stone Placement Optimization", "Core Optimization.gif", "2025", "Structural Research", "Systems"],
  ["Garden of Redox", "Counter Growth.png", "2025", "Territorial Study", "Systems"],
  ["Llum", "Llum.png", "2026", "Spatial Experiment", "Images"],
  ["When Things Get Out of Hand", "When Things Get Out of Hand.jpg", "2025", "Narrative Project", "Worlds"],
  ["Fractal Clay", "Fractal Clay.gif", "2024", "Material Research", "Matter"],
  ["Wood Joinery", "Wood Joinery.jpg", "2024", "IAAC · Joinery Study", "Matter"],
  ["Woodcraft", "Woodcraft.png", "2024", "Fabrication Research", "Matter"],
  ["Workshop Prototype", "Workshop Prototype.jpg", "2024", "Prototype Study", "Matter"],
];

const placeholderVisuals = [
  {
    bg: "linear-gradient(140deg, #ecece8, #d7d7cf)",
    shapeA: "linear-gradient(135deg, rgba(13, 13, 13, 0.9), rgba(13, 13, 13, 0.24))",
    clipA: "polygon(10% 18%, 62% 18%, 42% 48%, 12% 56%)",
    shapeB: "linear-gradient(180deg, rgba(255, 255, 255, 0.95), rgba(13, 13, 13, 0.16))",
    clipB: "polygon(54% 10%, 92% 18%, 78% 86%, 38% 72%)",
  },
  {
    bg: "linear-gradient(160deg, #e8e7e1, #cecbc0)",
    shapeA: "linear-gradient(180deg, rgba(13, 13, 13, 0.94), rgba(13, 13, 13, 0.12))",
    clipA: "polygon(18% 14%, 32% 12%, 72% 78%, 58% 82%)",
    shapeB: "linear-gradient(135deg, rgba(255, 255, 255, 0.88), rgba(255, 255, 255, 0.1))",
    clipB: "polygon(6% 68%, 52% 46%, 90% 66%, 58% 92%)",
  },
  {
    bg: "linear-gradient(135deg, #efefe9, #d5d3ca)",
    shapeA: "linear-gradient(135deg, rgba(13, 13, 13, 0.82), rgba(13, 13, 13, 0.28))",
    clipA: "polygon(16% 24%, 84% 18%, 86% 34%, 18% 42%)",
    shapeB: "linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(13, 13, 13, 0.14))",
    clipB: "polygon(28% 52%, 72% 46%, 68% 88%, 34% 84%)",
  },
  {
    bg: "linear-gradient(145deg, #e4e4dd, #d4d2c8)",
    shapeA: "linear-gradient(135deg, rgba(13, 13, 13, 0.88), rgba(13, 13, 13, 0.18))",
    clipA: "polygon(18% 20%, 44% 12%, 56% 40%, 22% 64%)",
    shapeB: "linear-gradient(135deg, rgba(255, 255, 255, 0.94), rgba(255, 255, 255, 0.12))",
    clipB: "polygon(54% 16%, 84% 30%, 68% 82%, 40% 70%)",
  },
  {
    bg: "linear-gradient(180deg, #e8e7df, #d0cec4)",
    shapeA: "linear-gradient(180deg, rgba(13, 13, 13, 0.84), rgba(13, 13, 13, 0.2))",
    clipA: "polygon(8% 54%, 42% 18%, 58% 34%, 20% 84%)",
    shapeB: "linear-gradient(135deg, rgba(255, 255, 255, 0.88), rgba(13, 13, 13, 0.12))",
    clipB: "polygon(52% 20%, 92% 16%, 86% 48%, 58% 54%)",
  },
  {
    bg: "linear-gradient(140deg, #edece5, #cfcdc3)",
    shapeA: "linear-gradient(140deg, rgba(13, 13, 13, 0.9), rgba(13, 13, 13, 0.18))",
    clipA: "polygon(14% 22%, 88% 20%, 72% 36%, 22% 38%)",
    shapeB: "linear-gradient(180deg, rgba(255, 255, 255, 0.94), rgba(255, 255, 255, 0.14))",
    clipB: "polygon(34% 48%, 54% 42%, 74% 88%, 52% 92%)",
  },
  {
    bg: "linear-gradient(145deg, #f0efe8, #d7d4ca)",
    shapeA: "linear-gradient(180deg, rgba(13, 13, 13, 0.86), rgba(13, 13, 13, 0.16))",
    clipA: "polygon(18% 16%, 34% 16%, 42% 88%, 28% 88%)",
    shapeB: "linear-gradient(135deg, rgba(255, 255, 255, 0.92), rgba(13, 13, 13, 0.16))",
    clipB: "polygon(44% 22%, 88% 36%, 74% 54%, 36% 38%)",
  },
  {
    bg: "linear-gradient(145deg, #ecebe3, #d1cec4)",
    shapeA: "linear-gradient(135deg, rgba(13, 13, 13, 0.9), rgba(13, 13, 13, 0.28))",
    clipA: "polygon(12% 16%, 78% 18%, 52% 52%, 14% 52%)",
    shapeB: "linear-gradient(180deg, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.18))",
    clipB: "polygon(54% 48%, 90% 34%, 84% 84%, 52% 74%)",
  },
  {
    bg: "linear-gradient(150deg, #efeee8, #d8d6cc)",
    shapeA: "linear-gradient(180deg, rgba(13, 13, 13, 0.9), rgba(13, 13, 13, 0.18))",
    clipA: "polygon(18% 18%, 82% 14%, 86% 28%, 22% 34%)",
    shapeB: "linear-gradient(135deg, rgba(255, 255, 255, 0.92), rgba(13, 13, 13, 0.12))",
    clipB: "polygon(18% 58%, 44% 46%, 78% 88%, 42% 84%)",
  },
];

const projectMediaBySlug = {
  "after-everyone-left": [
    "after everyone left/1.png",
    "after everyone left/2.png",
    "after everyone left/3.png",
    "after everyone left/4.png",
  ],
  "castellated-re-use": [
    "Castellated RE-USE/1.gif",
    "Castellated RE-USE/2.png",
    "Castellated RE-USE/3.png",
    "Castellated RE-USE/4.gif",
    "Castellated RE-USE/5 (1).jpg",
    "Castellated RE-USE/5 (2).jpg",
    "Castellated RE-USE/6.jpg",
    "Castellated RE-USE/7 (1).jpg",
    "Castellated RE-USE/7 (2).jpg",
    "Castellated RE-USE/7 (3).jpg",
  ],
  "color-atlas": [
    "color atlas/1.gif",
    "color atlas/2.jpg",
    "color atlas/3.jpg",
    "color atlas/4.jpg",
    "color atlas/5.png",
  ],
  "corrrupted-parliment": [
    "Corrupted Parliment/2.png",
    "Corrupted Parliment/corpted 1.png",
    "Corrupted Parliment/corpted 2.png",
    "Corrupted Parliment/kesit.png",
    "Corrupted Parliment/maket.jpg",
    "Corrupted Parliment/post/behance_Çalışma Yüzeyi 1 kopya 2.jpg",
    "Corrupted Parliment/post/behance_Çalışma Yüzeyi 1 kopya 3.jpg",
    "Corrupted Parliment/post/behance-13.jpg",
    "Corrupted Parliment/post/behance-14.jpg",
    "Corrupted Parliment/post/behance-15.jpg",
    "Corrupted Parliment/post/behance-16.jpg",
    "Corrupted Parliment/post/behance-17.jpg",
    "Corrupted Parliment/post/behance-19.jpg",
    "Corrupted Parliment/post/behance-20.jpg",
    "Corrupted Parliment/render.jpg",
    "Corrupted Parliment/render2.jpg",
    "Corrupted Parliment/yakın.jpg",
  ],
  "counter-growth": [
    "Counter Growth/1.jpeg",
    "Counter Growth/2.jpg",
    "Counter Growth/3.png",
    "Counter Growth/4.jpg",
    "Counter Growth/5.jpg",
    "Counter Growth/6.png",
    "Counter Growth/7.png",
  ],
  "fractal-clay": [
    "Fractal Clay/1.png",
    "Fractal Clay/2.png",
    "Fractal Clay/3.png",
    "Fractal Clay/4.png",
    "Fractal Clay/5-2.png",
    "Fractal Clay/5.png",
    "Fractal Clay/6-2.png",
    "Fractal Clay/6.png",
    "Fractal Clay/7-2.png",
    "Fractal Clay/7.png",
    "Fractal Clay/8-2.png",
    "Fractal Clay/8.png",
    "Fractal Clay/9-1.png",
    "Fractal Clay/9-2.png",
    "Fractal Clay/9.png",
    "Fractal Clay/10-1.gif",
    "Fractal Clay/10-2.gif",
    "Fractal Clay/10.png",
  ],
  "hospital-clinic": [
    "hospital clinic/diagram2.jpg",
    "hospital clinic/ViewCapture20260402_225005.png",
    "hospital clinic/ViewCapture20260402_225212.png",
  ],
  "housing-in-kadikoy": [
    "housing in kadıköy/1.png",
    "housing in kadıköy/2.png",
    "housing in kadıköy/3.png",
    "housing in kadıköy/4.jpg",
    "housing in kadıköy/5.jpg",
  ],
  "llum": [
    "llum/1.jpg",
    "llum/2.gif",
    "llum/3.gif",
  ],
  "one-sun": [
    "one sun/Project images/ARoomWithOneSun_cover_image.png",
    "one sun/Project images/ARoomWithOneSun_image_1.png",
    "one sun/Project images/ARoomWithOneSun_image_2.png",
    "one sun/Project images/ARoomWithOneSun_image_3.png",
  ],
  "secondmatter": [
    "second matter/1.gif",
    "second matter/10.png",
    "second matter/11.png",
    "second matter/2.png",
    "second matter/3.jpg",
    "second matter/4.jpg",
    "second matter/5.jpg",
    "second matter/6.jpg",
    "second matter/7.jpg",
    "second matter/8.jpg",
    "second matter/9.jpg",
  ],
  "terraflux": [
    "terraflux/kapak.jpg",
    "terraflux/1.png",
    "terraflux/1.render.jpg",
    "terraflux/2.png",
    "terraflux/2.render.jpg",
    "terraflux/3.png",
    "terraflux/4.png",
    "terraflux/5.png",
    "terraflux/6.png",
    "terraflux/7.png",
    "terraflux/8.png",
    "terraflux/Başlıksız-3.png",
    "terraflux/BDA_Pelinsu_Sahin.jpg",
    "terraflux/buolur2.jpg",
    "terraflux/buolur3.jpg",
    "terraflux/IMG_5884.jpg",
    "terraflux/map.png",
    "terraflux/Model_picture.jpg",
    "terraflux/plan_Çalışma Yüzeyi 1.jpg",
    "terraflux/plan_Çalışma Yüzeyi 1.png",
    "terraflux/post/behance_Çalışma Yüzeyi 1.jpg",
    "terraflux/post/behance-02.jpg",
    "terraflux/post/behance-03.jpg",
    "terraflux/post/behance-04.jpg",
    "terraflux/post/behance-05.jpg",
    "terraflux/post/behance-06.jpg",
    "terraflux/Render1Alt.png",
    "terraflux/Render2Alt.png",
    "terraflux/Render3Alt.png",
    "terraflux/Render4Alt.png",
    "terraflux/yakınçekim.png",
  ],
  "urchin-pavilion": [
    "urchin pavilion/1.png",
    "urchin pavilion/2.png",
    "urchin pavilion/3.gif",
    "urchin pavilion/4.png",
  ],
  "waiting-for-migration": [
    "waiting for migration/Waiting for Migration 02.jpg",
    "waiting for migration/Waiting for Migration.jpg",
  ],
  "wood-joinery": [
    "Wood Joinery/1.jpg",
    "Wood Joinery/2.jpg",
    "Wood Joinery/3.jpg",
    "Wood Joinery/4.jpg",
    "Wood Joinery/5.jpg",
    "Wood Joinery/7.jpg",
  ],
  "workshop-prototype": [
    "workshop prototype/detay facade-01.jpg",
    "workshop prototype/detay facade-022.jpg",
    "workshop prototype/Gemini_Generated_Image_6s877e6s877e6s87.jpg",
    "workshop prototype/Gemini_Generated_Image_7df5u77df5u77df5.jpg",
    "workshop prototype/Gemini_Generated_Image_7df5u77df5u77df53.jpg",
  ],
};

projectMediaBySlug["terraflux"] = [
  "terraflux/kapak.jpg",
  "terraflux/1.png",
  "terraflux/1.render.jpg",
  "terraflux/2.png",
  "terraflux/2.render.jpg",
  "terraflux/3.png",
  "terraflux/4.png",
  "terraflux/5.png",
  "terraflux/6.png",
  "terraflux/7.png",
  "terraflux/8.png",
  "terraflux/Ba\u015fl\u0131ks\u0131z-3.png",
  "terraflux/BDA_Pelinsu_Sahin.jpg",
  "terraflux/buolur2.jpg",
  "terraflux/buolur3.jpg",
  "terraflux/IMG_5884.jpg",
  "terraflux/map.png",
  "terraflux/Model_picture.jpg",
  "terraflux/plan_\u00c7al\u0131\u015fma Y\u00fczeyi 1.jpg",
  "terraflux/plan_\u00c7al\u0131\u015fma Y\u00fczeyi 1.png",
  "terraflux/post/behance_\u00c7al\u0131\u015fma Y\u00fczeyi 1.jpg",
  "terraflux/post/behance-02.jpg",
  "terraflux/post/behance-03.jpg",
  "terraflux/post/behance-04.jpg",
  "terraflux/post/behance-05.jpg",
  "terraflux/post/behance-06.jpg",
  "terraflux/Render1Alt.png",
  "terraflux/Render2Alt.png",
  "terraflux/Render3Alt.png",
  "terraflux/Render4Alt.png",
  "terraflux/yak\u0131n\u00e7ekim.png",
];

function mediaPath(relativePath) {
  return `./projects/${relativePath.split("/").map((segment) => encodeURIComponent(segment)).join("/")}`;
}

const projectWebMediaBySlug = {
  "922-fabricated-surface": [
    "922/for web/1.jpg",
    "922/for web/12.jpg",
    "922/for web/13.jpg",
    "922/for web/14.jpg",
  ],
  "after-everyone-left": [
    "after everyone left/for web/1.jpg",
    "after everyone left/for web/12.jpg",
    "after everyone left/for web/13.jpg",
  ],
  "castellated-re-use": [
    "Castellated RE-USE/for web/1.jpg",
    "Castellated RE-USE/for web/12.jpg",
    "Castellated RE-USE/for web/13.jpg",
    "Castellated RE-USE/for web/14.jpg",
    "Castellated RE-USE/for web/15.jpg",
  ],
  "color-atlas": [
    "color atlas/for web/1.jpg",
    "color atlas/for web/12.jpg",
    "color atlas/for web/13.jpg",
    "color atlas/for web/14.jpg",
  ],
  "corrrupted-parliment": [
    "Corrupted Parliment/for web/1.jpg",
    "Corrupted Parliment/for web/12.jpg",
    "Corrupted Parliment/for web/13.jpg",
    "Corrupted Parliment/for web/14.jpg",
    "Corrupted Parliment/for web/15.jpg",
    "Corrupted Parliment/for web/16.jpg",
  ],
  "hospital-clinic": [
    "hospital clinic/for web/1.jpg",
    "hospital clinic/for web/12.jpg",
  ],
  "housing-in-kadikoy": [
    "housing in kad\u0131k\u00f6y/for web/1.jpg",
    "housing in kad\u0131k\u00f6y/for web/12.jpg",
    "housing in kad\u0131k\u00f6y/for web/13.jpg",
    "housing in kad\u0131k\u00f6y/for web/14.jpg",
    "housing in kad\u0131k\u00f6y/for web/15.jpg",
    "housing in kad\u0131k\u00f6y/for web/16.jpg",
  ],
  "llum": [
    "llum/for web/1.jpg",
    "llum/for web/12.jpg",
    "llum/for web/13.jpg",
    "llum/for web/14.jpg",
    "llum/for web/15.jpg",
  ],
  "one-sun": [
    "one sun/for web/1.jpg",
    "one sun/for web/12.jpg",
    "one sun/for web/13.jpg",
    "one sun/for web/14.jpg",
  ],
  "secondmatter": [
    "second matter/for web/1.jpg",
    "second matter/for web/2.jpg",
    "second matter/for web/3.jpg",
    "second matter/for web/4.jpg",
    "second matter/for web/5.jpg",
    "second matter/for web/6.jpg",
    "second matter/for web/a.jpg",
    "second matter/for web/b.jpg",
    "second matter/for web/c.jpg",
  ],
  "terraflux": [
    "terraflux/for web/behance_\u00c7al\u0131\u015fma Y\u00fczeyi 1.jpg",
    "terraflux/for web/behance-02.jpg",
    "terraflux/for web/behance-03.jpg",
    "terraflux/for web/behance-04.jpg",
    "terraflux/for web/behance-05.jpg",
    "terraflux/for web/behance-06.jpg",
  ],
  "urchin-pavilion": [
    "urchin pavilion/3.gif",
  ],
  "workshop-prototype": [
    "workshop prototype/for web/1.jpg",
    "workshop prototype/for web/12.jpg",
    "workshop prototype/for web/13.jpg",
  ],
};

const projectTextBySlug = {
  "secondmatter": {
    description: "A material research project exploring second-life matter, transformation, and new architectural logics through iterative physical and digital testing.",
  },
  "terraflux": {
    description: "A world-building project connecting territorial reading, environmental forces, and architectural speculation through layered visual and spatial systems.",
  },
  "one-sun": {
    description: "A narrative architectural project structured through a sequence of images, scenes, and spatial moods.",
  },
  "fractal-clay": {
    description: "A fabrication and material study focused on repetition, variation, and the tectonic potential of clay-based systems.",
  },
  "corrrupted-parliment": {
    description: "A speculative institutional project exploring rupture, representation, and civic form through image-making and spatial fragmentation.",
  },
};

function buildProjectText(slug, title, type, category) {
  const custom = projectTextBySlug[slug];
  return {
    description:
      custom?.description ||
      `${title} is presented here as a ${type.toLowerCase()} within ${category.toLowerCase()}. This page gathers selected images, studies, and development frames from the wider project archive.`,
    sections: {
      context: `${title} is organised as an archive of key project moments, gathering the visual, spatial, and research material that shaped the work.`,
      system: `The project is driven by a design system that connects representation, material logic, and architectural intention rather than treating them as separate layers.`,
      process: `The sequence of images traces the project through iterations, drawings, renders, and intermediate studies, making the process legible alongside the final output.`,
      output: `Taken together, these frames position ${title} as both a design proposal and a curated body of visual research.`,
    },
  };
}

const seedProjects = seedProjectRows.map(([title, fileName, year, type, category]) => {
  const slug = title.toLowerCase().replaceAll(" ", "-");
  const coverFileName = title === "Housing in Kadikoy" ? "Housing in kad\u0131k\u00f6y.png" : fileName;
  const thumbnail = `./projects/${coverFileName.split("/").map(encodeURIComponent).join("/")}`;
  const webMedia = (projectWebMediaBySlug[slug] || []).map(mediaPath);
  const media = webMedia.length
    ? slug === "one-sun"
      ? [thumbnail, ...webMedia]
      : webMedia
    : [thumbnail, thumbnail];
  const text = buildProjectText(slug, title, type, category);
  return {
    slug,
    title,
    category: category.toUpperCase(),
    year,
    type,
    tag: type,
    status: "Portfolio",
    thumbnail,
    media,
    description: text.description,
    sections: text.sections,
  };
});

const projectMap = new Map(
  seedProjects.map((project) => {
    if (project.title === "Housing in Kadikoy") {
      return [
        project.title,
        {
          ...project,
          thumbnail: `./projects/${encodeURIComponent("Housing in kadıköy.png")}`,
        },
      ];
    }

    return [project.title, project];
  })
);

projectMap.set("Adaptive Topologies", {
    title: "Adaptive Topologies",
    slug: "adaptive-topologies",
    year: "2026",
    thumbnail: "./thesis/ChatGPT%20Image%20Jun%2026,%202026,%2010_03_01%20PM.png",
    href: "./thesis/index.html"
  });

const projectOrder = [
  "SecondMatter",
  "Adaptive Topologies",
  "One Sun",
  "TerraFlux",
  "Waiting for Migration",
  "922",
  "After Everyone Left",
  "Commune for Elderly",
  "Corrrupted Parliment",
  "Hospital Clinic",
  "Housing in Kadikoy",
  "Color Atlas",
  "Soul Metropolitan Library",
  "Urchin Pavilion",
  "Fractal Clay",
  "Castellated RE-USE",
  "Garden of Redox",
  "Llum",
  "When Things Get Out of Hand",
  "Core Stone Placement Optimization",
  "Wood Joinery",
  "Woodcraft",
  "Workshop Prototype",
];

const housingProject = projectMap.get("Housing in Kadikoy");
if (housingProject) {
  housingProject.thumbnail = `./projects/${encodeURIComponent("Housing in kad\u0131k\u00f6y.png")}`;
}

const projects = projectOrder
  .map((title) => projectMap.get(title))
  .filter(Boolean)
  .sort((a, b) => Number(b.year) - Number(a.year));

const navHomeButton = document.getElementById("nav-home");
const navHomeLink = document.getElementById("nav-home-link");
const navWorksButton = document.getElementById("nav-works");
const navAboutButton = document.getElementById("nav-about");
const navContactButton = document.getElementById("nav-contact");
const navCvLink = document.getElementById("nav-cv");
const overlay = document.getElementById("overlay");
const overlayBackdrop = document.getElementById("overlay-backdrop");
const projectModal = document.getElementById("project-modal");
const aboutPanel = document.getElementById("about-panel");
const cvPanel = document.getElementById("cv-panel");
const contactPanel = document.getElementById("contact-panel");
const modalTitlebar = document.getElementById("modal-titlebar");
const modalContent = document.getElementById("modal-content");

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function lerp(start, end, amount) {
  return start + (end - start) * amount;
}

function easeInOut(amount) {
  return amount < 0.5
    ? 4 * amount * amount * amount
    : 1 - Math.pow(-2 * amount + 2, 3) / 2;
}

function segmentProgress(progress, start, end) {
  return clamp((progress - start) / Math.max(end - start, 0.0001), 0, 1);
}

function placeholderVars(index) {
  const visual = placeholderVisuals[index % placeholderVisuals.length];
  return [
    `--placeholder-bg:${visual.bg}`,
    `--placeholder-shape-a:${visual.shapeA}`,
    `--placeholder-clip-a:${visual.clipA}`,
    `--placeholder-shape-b:${visual.shapeB}`,
    `--placeholder-clip-b:${visual.clipB}`,
  ].join(";");
}

function projectPlaceholderMarkup(index) {
  return `<div class="project-placeholder" style="${placeholderVars(index)}"></div>`;
}

function getMediaFilename(src) {
  const clean = src.split("/").pop() || src;
  return decodeURIComponent(clean);
}

function getMediaGroupKey(src) {
  const fileName = getMediaFilename(src);
  const stem = fileName.replace(/\.[^.]+$/, "");
  return stem
    .replace(/\s+\(\d+\)$/, "")
    .replace(/-\d+$/, "")
    .trim()
    .toLowerCase();
}

function getMediaGroupLabel(src) {
  const fileName = getMediaFilename(src);
  const stem = fileName.replace(/\.[^.]+$/, "");
  return stem
    .replace(/\s+\(\d+\)$/, "")
    .replace(/-\d+$/, "")
    .trim();
}

function groupProjectMedia(media) {
  const groups = [];

  media.forEach((src) => {
    const key = getMediaGroupKey(src);
    const lastGroup = groups[groups.length - 1];

    if (lastGroup && lastGroup.key === key) {
      lastGroup.items.push(src);
      return;
    }

    groups.push({
      key,
      label: getMediaGroupLabel(src),
      items: [src],
    });
  });

  return groups;
}

function renderSecondMatterProject() {
  modalContent.innerHTML = `
    <article class="project-book">
      <header class="book-cover">
        <img src="./projects/second%20matter/booklet/cover.jpg" alt="Three stacked SecondMatter blocks with contrasting strata">
        <div>
          <strong aria-hidden="true">II.</strong>
          <h2>SecondMatter</h2>
          <p>a strata-layered material,<br>object by object</p>
        </div>
      </header>
      <section class="book-spread matter-reverse">
        <div class="matter-copy">
          <h3>manifesto.</h3>
          <p>The modern construction industry operates within a dynamic cycle of building, demolition, and renovation. Yet, architecture remains bound by highly extractive processes, wasteful material cycles, and an overreliance on resource-intensive industrial systems. SecondMatter challenges these paradigms by proposing a novel construction technology that upcycles Construction, Demolition, and Renovation Waste (CDRW) into a wide range of structural and non-structural architectural applications.</p>
          <p>Our construction technology extends the lifespan of contemporary materials by merging ramming “a low-impact compaction technique” with jamming, where irregular aggregates are bound by friction and interlock for stability. Larger pieces of concrete waste are arranged at the center of the rammed element, forming a robust core reinforced with natural fibers. A fine granular mixture of brick and concrete aggregates is rammed around and within this core, providing lateral stability. The compacted particles are then bound by a blend of cement and a binder extracted from renovation waste. The result is a composite material with load-bearing capacity for monolithic walls, while its applications may extend to prefabricated infill panels and blocks, interior tiles, supporting columns, and steel-reinforced beams. Through this hybrid approach, enhanced by robotic optimization and automation, SecondMatter reclaims debris as a dynamic building resource.</p>

        </div>
        <img src="./projects/second%20matter/booklet/debris.jpg" alt="Mixed construction debris at a demolition site" loading="lazy">
      </section>
      <section class="book-spread matter-reverse">
        <div class="matter-copy">
          <h3>how big is the problem?</h3>
          <p>By 2025, global construction waste is projected to reach 2.2 billion tons. Concrete, brick, and asphalt make up the bulk of it by volume. But volume isn’t where the real problem is.</p>
          <p>Recovery rates vary wildly by material. Steel (98%) and asphalt and bitumen (95%) are almost entirely recycled, because established, highvalue supply chains already exist for them. Concrete follows at 85%. But brick is recovered at only 50%, glass at 21%, and gypsum at just 10%, not because these materials are harder to reuse, but because no comparable infrastructure has been built to absorb them.</p>
          <p>That gap is where SecondMatter operates. Our process doesn’t depend on a single, high-purity waste stream. It works with whatever mixed aggregate is available, including concrete, brick, glass and gypsum, compacted and bound as one material. The problem was never that construction waste can’t be recycled. It’s that most of it isn’t, because it doesn’t fit the narrow streams recycling infrastructure was built for.</p>

        </div>
        <img src="./projects/second%20matter/booklet/recovery.jpg" alt="Diagram comparing recovery rates of construction materials" loading="lazy">
      </section>
      <section class="book-spread">
        <div class="matter-copy">
          <h3>about</h3>
          <p>SecondMatter’s material system upcycles Construction and Demolition Recycled Waste (CDRW) into a hybrid, strata-layered material. Each piece is composed of 85% construction waste and only 15% virgin material, resulting in a 7% reduction in carbon emissions compared to conventional alternatives. With a compressive strength of 9 MPa, the material carries real structural load capacity we now put into objects built to last, not only walls built to code.</p>
          <p>Municipal waste management infrastructure is essential to our process. Construction waste management companies already collect, sort, and crush CDRW, and we rely on these existing streams for a consistent supply of raw material.</p>
          <p>Waste, however, is unpredictable in its composition. Compaction is a technique that relies on the mass and volume of particles rather than their chemical behaviour, which gives us the flexibility to work with whatever waste is available.</p>

        </div>
        <img src="./projects/second%20matter/booklet/site.jpg" alt="A yellow frame in a field of crushed construction waste" loading="lazy">
      </section>
      <section class="book-spread">
        <div class="matter-copy">
          <h3>material composition</h3>
          <p>Over more than a dozen experiments, we tested particle size, binder composition, and core reinforcement to arrive at a repeatable recipe: soil, construction sand, graded concrete and brick aggregate, clay powder, and a cement-based binder recovered from renovation waste.</p>
          <p>Binder composition is what shifts the palette. Across trials mixing cement with clay powder, gypsum powder, and hydrated lime in different ratios, we found each combination pulls the color differently. Clay warms it toward ochre and terracotta, gypsum lightens it toward bone and sand, hydrated lime cools it toward grey. None of these choices change what the object is for; they change what it looks like sitting in a room, which is the only performance spec that matters now.</p>
          <img src="./projects/second%20matter/booklet/texture.jpg" alt="Close-up of the compacted material samples" loading="lazy">
        </div>
        <img src="./projects/second%20matter/booklet/samples.jpg" alt="Nine test blocks showing variations in colour and aggregate" loading="lazy">
      </section>
      <section class="book-spread">
        <div class="matter-copy">

          <p>The composition we work from — soil, construction sand, graded concrete and brick aggregate (10–20mm), clay powder, and a cement-based binder — is not a fixed formula, and that’s deliberate. Because the ratio of concrete to brick to gypsum shifts with whatever the waste stream delivers that week, every object carries a slightly different strata, a slightly different color run. The same process, a different cut of the city each time.</p>
          <img src="./projects/second%20matter/booklet/aggregate.jpg" alt="Sorted granular materials ready for mixing" loading="lazy">
        </div>
        <img src="./projects/second%20matter/booklet/mixing.jpg" alt="Mixing the binder in a bucket" loading="lazy">
      </section>
      <section class="book-spread">
        <div class="matter-copy">
          <h3>robotic production</h3>
          <p>Ramming and jamming are, at their core, manual crafts. Compaction by hand, tuned by feel. What we’ve automated is the repeatable part of that craft, not the judgement it depends on. A 6-axis robotic arm delivers ramming force in fixed, measured increments, layer by layer, at a consistency no hand can hold for the length of a full cast. What stays manual is everything that decides how the piece will look: how much brick goes into this batch versus the last, how coarse the aggregate is ground, when a layer is ready for the next on top of it.</p>
          <p>That division is what makes the strata legible. A hand-rammed layer varies in density unevenly, and the resulting bands blur into each other. A robotically rammed layer holds a near-uniform compaction across its full section, so the boundary between one layer and the next stays sharp. A clean line, not a gradient.</p>
          <img src="./projects/second%20matter/booklet/ramming.jpg" alt="Detail of the robotic compaction process" loading="lazy">
        </div>
        <img src="./projects/second%20matter/booklet/arm.jpg" alt="Robotic arm and formwork in the fabrication workshop" loading="lazy">
      </section>
      <section class="book-spread matter-project">
        <div><h3>projects:</h3><img src="./projects/second%20matter/booklet/delivery.jpg" alt="Wrapped prototype strapped to a pallet" loading="lazy"></div>
        <div><h3>IAAC final year exhibition</h3><img src="./projects/second%20matter/booklet/exhibition.jpg" alt="Full-scale arched prototype at the IAAC exhibition" loading="lazy"><p>2025</p></div>
      </section>
      <section class="book-spread matter-project">
        <div><h3>projects:</h3><img src="./projects/second%20matter/booklet/detail.jpg" alt="Close-up of the layered surface" loading="lazy"></div>
        <div><h3>strata chair</h3><img src="./projects/second%20matter/booklet/chair.jpg" alt="Strata chair with a layered back and pale seat" loading="lazy"><p>2026</p></div>
      </section>
      <a href="./projects/second%20matter/booklet/SecondMatter.pdf" target="_blank" rel="noopener">Open the original booklet (PDF) &nearr;</a>
    </article>
  `;
}

function renderOneSunProject() {
  modalContent.innerHTML = `
    <article class="project-book sun-book">
      <header class="sun-cover">
        <h2>A Room With One Sun</h2>
        <img src="./projects/one%20sun/booklet/cover.jpg" alt="The pavilion in front of the Estonian Museum of Architecture at sunset">
        <p>Rotermann Quarter, Tallinn &middot; 2026</p>
      </header>
      <section class="book-spread">
        <div>
          <h3>A Room With One Sun</h3>
          <p>In October in Tallinn, daylight lasts around nine hours and shortens each day. The sun remains low, moving in a shallow arc before setting prior to the end of the working day. Along the pedestrian route between the harbour and the Old Town thousands of people pass through a cold, wind-exposed environment. Opportunities to access warmth along this path are almost entirely commercial. Cafés, restaurants, and interior spaces offer comfort, but only through consumption. In this condition, warmth becomes transactional.</p>
          <p>A Room With One Sun proposes an alternative: a space where environmental comfort is freely available, without exchange.</p>
          <p>The project is a 4 × 4 × 4 metre cubic pavilion positioned within the Rotermann Quarter. Its exterior is clad in charred timber using the shou sugi ban technique, providing durability without additional finishes. The surface is matte black, while the structural timber frame remains exposed and unpolished. From the outside, the pavilion is intentionally quiet and non-expressive, aligning with the industrial character of the site rather than presenting itself as an object of attention.</p>
          <p>A single vertical aperture is placed on the south-west façade, aligned with the surrounding urban grid and the Estonian Museum of Architecture. This opening is precisely calibrated to capture the October sun at its maximum altitude of approximately eighteen degrees above the horizon. Light enters through this narrow slot and is transformed by the interior.</p>
        </div>
        <img src="./projects/one%20sun/booklet/cutaway.png" alt="Cutaway view of the timber frame and enclosure" loading="lazy">
      </section>
      <section class="book-spread">
        <img src="./projects/one%20sun/booklet/interior.png" alt="Visitors resting inside the pavilion beneath a shaft of golden light" loading="lazy">
        <div>
          <p>Inside, all surfaces are lined with hammered, gold-anodised aluminium. The irregular reflective finish disperses incoming light, converting a single beam into a diffuse, ambient glow that fills the entire volume. The result is a warm, luminous interior condition that contrasts sharply with the exterior climate.</p>
          <p>Entry is provided through a narrow opening on the north façade. The pavilion does not prescribe use; it supports simple, passive occupation sitting, resting, or pausing. The experience is defined by light rather than program.</p>
          <p>Material and construction are intentionally minimal. The project focuses its resources on the elements necessary to produce the spatial effect: structure, enclosure, reflective lining, and orientation. No additional systems or commercial functions are introduced.</p>
          <p>Rather than generating new energy, the pavilion redistributes an existing one. Sunlight freely available yet unevenly accessible is captured and amplified to create a shared spatial resource. In doing so, A Room With One Sun challenges the assumption that comfort in the city must be mediated by consumption, proposing instead a space where warmth is simply given.</p>
        </div>
      </section>
      <section class="book-spread sun-views" aria-label="Pavilion and site">
        <img src="./projects/one%20sun/booklet/exterior.png" alt="The dark timber pavilion viewed from the pedestrian path" loading="lazy">
        <img src="./projects/one%20sun/booklet/site.png" alt="Aerial view of the pavilion and surrounding streets" loading="lazy">
      </section>
      <section class="book-spread" aria-label="Construction">
        <img src="./projects/one%20sun/booklet/axonometric.png" alt="Axonometric view of the charred timber panels and exposed frame" loading="lazy">
        <img src="./projects/one%20sun/booklet/assembly.png" alt="Exploded axonometric drawing of the enclosure and structural frame" loading="lazy">
      </section>
      <section class="book-spread" aria-label="Architectural drawings">
        <div><img src="./projects/one%20sun/booklet/plan.png" alt="Plan of the pavilion at two metres" loading="lazy"><p>Plan +2.00</p></div>
        <div><img src="./projects/one%20sun/booklet/section.png" alt="Section through the pavilion showing the path of sunlight" loading="lazy"><p>Section A–A</p></div>
      </section>
    </article>
  `;
}

const iaacBooks = {
  "garden-of-redox": {
    "source": "https://blog.iaac.net/garden-of-redox/",
    "course": "Ecologies of Counter-Growth",
    "team": "Josefina Lo Prete, Pelinsu Şahin, Deniz İpek Karataş, Andrew Cardona, Ritu Vora and Danielle Louise Ferreira Santos",
    "tutors": "Cristina Goberna",
    "pages": [
      {
        "image": "1.png",
        "heading": "The soil remembers, the garden responds",
        "text": "In Barcelona’s Zona Franca, the ground holds a record of the factories that once occupied it. We imagined a garden where visitors could read that history through the soil, the plants and the organisms living among their roots."
      },
      {
        "image": "2.png",
        "heading": "The promise below",
        "text": "Our story begins at the edge of the sea. Adam and Eve arrive in a fertile landscape and mine its roots. As factories replace orchards, hexavalent chromium seeps into the ground."
      },
      {
        "image": "3.png",
        "heading": "The garden of consequence",
        "text": "A second garden grows beside the industrial landscape. Its plants and its inhabitants bear the marks of contamination. The drawings follow the pollution underground, where its effects are harder to see."
      },
      {
        "image": "4.png",
        "heading": "The synthetic forest",
        "text": "In the final scene, the Chromecore Twins take on different parts of the landscape. Abel works with microbes below ground, while Cain tends deep-rooted plants above. Their fictional partnership imagines how a public park might care for contaminated soil over generations."
      }
    ]
  },
  "core-stone-placement-optimization": {
    "source": "https://blog.iaac.net/core-stone-placement-optimization/",
    "course": "Computational Design I · Level 2",
    "team": "Deniz İpek Karataş and Pelinsu Şahin",
    "tutors": "Rodrigo Aguirre and Akshay Madapura",
    "pages": [
      {
        "image": "1.png",
        "heading": "A core for SecondMatter",
        "text": "How can irregular pieces of demolition waste fit together inside a fixed volume? We used Grasshopper and Galapagos to study the shapes of the fragments and the way they settle against one another."
      },
      {
        "image": "2.png",
        "heading": "Jamming and ramming",
        "text": "Larger fragments form the core of the element. Contact between their surfaces creates friction, while the surrounding fine aggregate is compacted in layers. The model isolates the core so we can study the arrangement of the stones."
      },
      {
        "image": "3.jpeg",
        "heading": "Choosing the geometry",
        "text": "We compared variations in stone geometry before testing placement. Changing the shape of a fragment changes its points of contact and the space available to its neighbours."
      },
      {
        "image": "4.gif",
        "heading": "Placing the stones",
        "text": "The search takes place inside a defined boundary. Each iteration rearranges the fragments, letting us compare how tightly they pack and how their shapes interlock."
      }
    ]
  },
  "922": {
    "source": "https://blog.iaac.net/pavillion-922/",
    "course": "Computational Design I · Level 2",
    "team": "Deniz İpek Karataş and Pelinsu Şahin",
    "tutors": "Rodrigo Aguirre and Akshay Madapura",
    "pages": [
      {
        "image": "1.png",
        "heading": "A shaded rooftop",
        "text": "On a sunny student rooftop, a folded canopy creates a place to rest. Its name comes from the 922 distinct pieces that make up the surface."
      },
      {
        "image": "2.png",
        "heading": "Sun and shade",
        "text": "We studied how the position of the sun changes the shadow on the roof. The aim was to give students a comfortable place to pause during the day."
      },
      {
        "image": "3.png",
        "heading": "Finding the form",
        "text": "We tested a series of parametric models, adjusting the openings and the points where the pavilion meets the ground. Each change affected the path of the loads through the surface."
      },
      {
        "image": "4.gif",
        "heading": "From mesh to strips",
        "text": "The digital surface breaks down into individual mesh pieces. Dashed lines mark the folds that shape the strips. At the edges, folded tabs meet and are secured with bolts."
      },
      {
        "image": "5.png",
        "heading": "Inside the canopy",
        "text": "Seen from below, the folds read as a continuous pattern. At close range, each change of direction reveals the seams between individual pieces."
      }
    ]
  },
  "castellated-re-use": {
    "source": "https://blog.iaac.net/castellated-re-use/",
    "course": "Structural Design Essentials",
    "team": "Senem Kaya, Deniz İpek Karataş, Pelinsu Şahin and Andrew Cardona",
    "tutors": "Manja van de Worp and Gabriel Wosiack Teixeira",
    "pages": [
      {
        "image": "1.jpg",
        "heading": "A second life for offcuts",
        "text": "We explored how reclaimed timber could support additions to Alejandro Aravena’s Quinta Monroy housing. The starting point was a pine offcut and a question about how much depth we could gain from a single plank."
      },
      {
        "image": "2.png",
        "heading": "Room to grow",
        "text": "We tested two ways of extending the homes. One makes the roof accessible. The other opens up shared space by replacing parts of the existing walls with a structural frame."
      },
      {
        "image": "3.jpg",
        "heading": "Cut and shift",
        "text": "A repeating cut divides the plank into two complementary edges. Shifting the halves apart creates a deeper beam with a row of openings. We tested several joints before selecting twelve dowels and a small connecting piece."
      },
      {
        "image": "4.jpg",
        "heading": "Modelling the beam",
        "text": "We used Karamba3D to examine how the beam deformed under load. The simulation drew our attention to shear and the risk of cracking near the ends."
      },
      {
        "image": "5.gif",
        "heading": "Load test",
        "text": "In the workshop, the beam cracked and eventually buckled. The physical test recorded a maximum load of 42 kg and a maximum deformation of 3 cm."
      },
      {
        "image": "6.png",
        "heading": "Reading the test",
        "text": "The graph records the response of the physical beam as the load increased. We compared the measured deformation with the digital model to identify where the two behaviours diverged."
      }
    ]
  },
  "urchin-pavilion": {
    "source": "https://blog.iaac.net/urchin-pavilion/",
    "course": "Computational Design I · Level 2",
    "team": "Deniz İpek Karataş and Pelinsu Şahin",
    "tutors": "Rodrigo Aguirre and Akshay Madapura",
    "pages": [
      {
        "image": "1.jpg",
        "heading": "Plaça de Sant Pere",
        "text": "In Barcelona’s Plaça de Sant Pere, the space between the statue and the trees sets the limits of the pavilion. The entrances follow the paths people already take across the square."
      },
      {
        "image": "2.png",
        "heading": "Reading the square",
        "text": "Site photographs trace the edges of the open space. The trees frame the approach, and the statue provides a fixed point from which to map the pavilion."
      },
      {
        "image": "3.png",
        "heading": "Paths and openings",
        "text": "We used the statue as the centre of the plan. Where pedestrian routes cross the perimeter, the surface opens to let people pass through."
      },
      {
        "image": "4.png",
        "heading": "The sea urchin",
        "text": "The segmented shell of a sea urchin offered a way to think about a curved surface made from repeating parts. We studied how openings could vary across that surface."
      },
      {
        "image": "5.png",
        "heading": "Geometry trials",
        "text": "The computational model let us compare patterns of perforation. Changing the size and distribution of openings produced different degrees of enclosure across the shell."
      }
    ]
  }
};

function renderIaacBook(project, book) {
  const folder = "./projects/iaac/" + project.slug + "/";
  const spreads = book.pages.map((page, index) => `
    <section class="book-spread ${index % 2 ? "" : "matter-reverse"}">
      <div>
        <h3>${page.heading}</h3>
        <p>${page.text}</p>
      </div>
      <img src="${folder}${page.image}" alt="${project.title} — ${page.heading}" loading="${index ? "lazy" : "eager"}">
    </section>
  `).join("");

  modalContent.innerHTML = `
    <article class="project-book iaac-book">
      <header><h2>${project.title}</h2><p>IAAC · ${book.course} · ${project.year}</p></header>
      ${spreads}
      <footer>
        <p><strong>Project team</strong> ${book.team}</p>
        <p><strong>Faculty</strong> ${book.tutors}</p>
        <a href="${book.source}" target="_blank" rel="noopener">Read the project on IAAC Blog &nearr;</a>
      </footer>
    </article>
  `;
}

function renderTerraFluxProject() {
  const picture = (name, alt) => {
    const src = mediaPath("terraflux/portfolio/" + name);
    return `<a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${alt}"></a>`;
  };
  modalContent.innerHTML = `
    <article class="project-book terra-book">
      <section class="terra-intro">
        <div>
          <h2>TerraFlux<br><em>The Cloud that Rains</em></h2>
          <p>IAAC · Introductory Studio G3<br>Fall 2024–2025<br>Tutors · Carmelo Zappulla and Sebastian Amorelli</p>
          <p>Group project. All renders and drawings reproduced by Pelinsu Sahin.</p>
          <p>TerraFlux explores a speculative future shaped by rapid technological advancement and the integration of AI into everyday life. The project investigates how architecture might evolve under conditions of continuous data-driven growth and autonomous systems.</p>
          <p>The design was developed through a procedural workflow using Houdini, Blender, and Rhino/Grasshopper. Custom scripts generated clustered spatial systems from an evolving library of materials and geometries.</p>
          <p>The resulting scenarios show how built environments could adapt, expand and reorganise over time in response to changing conditions.</p>
        </div>
        ${picture("cover.webp","TerraFlux industrial structure against a dark background")}
      </section>
      <section class="terra-pair">
        <div><h3>Map of Tarragona</h3>${picture("map.webp","Tarragona site map and landscape collage")}</div>
        <div class="terra-comparison">
          <div><h3>Current situation</h3>${picture("current.webp","Aerial view of the refinery site")}<p>The Repsol oil refinery in Tarragona is the starting point for a transition from industrial production to a landscape shaped by technology.</p></div>
          <div><h3>After singularity</h3>${picture("singularity.webp","The speculative refinery landscape after transformation")}<p>The repurposed refinery becomes a model for urban development where physical, digital and biological systems overlap.</p></div>
        </div>
      </section>
      <section class="terra-pair terra-growth">
        <div>
          <h3>Procedural growth of environmental data in Houdini FX</h3>
          ${picture("growth.gif","Animated environmental data tracing the growth of the site in Houdini")}
          <p>The project begins with an analysis of the site’s existing structures. Every building, tower, pipeline and fragment is documented, catalogued and assessed for its spatial and material potential. We treat this infrastructure as raw data that can be reorganised and repurposed for new functions.</p>
        </div>
        ${picture("detail.webp","Close-up of the TerraFlux structure")}
      </section>
      ${picture("section.webp","Section through the vertical layers of the repurposed refinery")}
      <section>
        <div><h3>Systems</h3>
          <div class="terra-systems">
            <div>${picture("movement.webp","Physical activity system")}<h4>Physical activities</h4><p>Paths, mazes and open spaces encourage movement. Physical activity generates feedback for the system.</p></div>
            <div>${picture("generative.webp","Generative system")}<h4>Generative system</h4><p>Collected data guides creative, agricultural and energy production.</p></div>
            <div>${picture("data.webp","Data collection system")}<h4>Data system</h4><p>Sensors and drones collect real-time environmental data, connecting the systems in a living network.</p></div>
            <div>${picture("water.webp","Water recycling system")}<h4>Water system</h4><p>Clean water from fuel cells cools servers. Wetlands filter greywater for gardens and local ecosystems.</p></div>
          </div>
        </div>
      </section>
      <section>
        <div><h3>Plan</h3>${picture("plan.webp","Site plan showing layers of infrastructure and natural systems")}</div>
      </section>
    </article>
  `;
}

function renderLlumProject() {
  modalContent.innerHTML = `
    <article class="project-book portfolio-book lumen-mine">
      <header>
        <h2>Lumen Mine</h2>
        <p><em>Light as extracted matter.</em></p>
        <p>Each lumen originates from the ground: rare earths, phosphors, silica, lithium, copper. The project turns light back into its material essence. Showing that every glow, every pixel, is the result of a chain of extraction, and refinement.</p>
        <p>The installation enacts a small-scale energy cycle where illumination itself produces, alters, or fabricates material forms.</p>
      </header>
      <div class="lumen-images">
        <img src="./projects/llum/lumen-mine/2-1.gif" width="1313" height="516" alt="Lumen Mine installation, first animation">
        <img src="./projects/llum/lumen-mine/2-2.gif" width="1313" height="516" alt="Lumen Mine installation, second animation">
        <img src="./projects/llum/lumen-mine/0.jpg" width="1080" height="1492" alt="Lumen Mine, first portrait view" loading="lazy">
        <img src="./projects/llum/lumen-mine/0-0.png" width="1080" height="1492" alt="Lumen Mine, second portrait view" loading="lazy">
        <img src="./projects/llum/lumen-mine/1.jpg" width="1080" height="1080" alt="Lumen Mine, first square view" loading="lazy">
        <img src="./projects/llum/lumen-mine/1-1.png" width="1080" height="1080" alt="Lumen Mine, second square view" loading="lazy">
      </div>
    </article>
  `;
}

function renderProjectModal(project) {
  modalTitlebar.textContent = `${project.title} / ${project.year}`;
  modalContent.scrollTop = 0;
  projectModal.scrollTop = 0;
  if (project.slug === "terraflux") {
    renderTerraFluxProject();
    return;
  }
  if (project.slug === "llum") {
    renderLlumProject();
    return;
  }
  if (iaacBooks[project.slug]) {
    renderIaacBook(project, iaacBooks[project.slug]);
    return;
  }
  if (project.slug === "one-sun") {
    renderOneSunProject();
    return;
  }
  if (project.slug === "secondmatter") {
    renderSecondMatterProject();
    return;
  }
  const source = projectWebMediaBySlug[project.slug] || projectMediaBySlug[project.slug] || [];
  const images = source.map(mediaPath);
  const isClay = project.slug === "fractal-clay";
  const isMigration = project.slug === "waiting-for-migration";
  const cover = isMigration ? images.pop() : project.thumbnail;
  const showCover = !images.length || isMigration || isClay || project.slug === "wood-joinery";
  function plate(src, index) {
    return `<a class="portfolio-plate" href="${src}" target="_blank" rel="noopener">
      <img src="${src}" alt="${project.title} — ${index === 0 ? "cover" : "plate " + index}" loading="${index < 2 ? "eager" : "lazy"}">
    </a>`;
  }

  modalContent.innerHTML = `
    <article class="project-book portfolio-book">
      <header>
        <h2>${project.title}</h2>
        <p>${project.type} &middot; ${project.year}</p>
      </header>
      ${showCover ? plate(cover, 0) : ""}
      ${isClay ? `<section class="clay-intro">
        <h3>From hand coiling to robotic extrusion</h3>
        <p>We began by coiling clay by hand and drawing with a continuous strand. The speed of the hand and the spacing between passes changed the texture of the surface.</p>
        <p>For the robotic trials, we fitted an ABB IRB 140 arm with a screw-driven clay extruder. We varied the spacing of the first layer, built up successive layers and introduced a spiral into the toolpath to explore vertical, non-planar printing.</p>
        <p>Introduction to Robotics Fabrication · Group 2 · Master in Advanced Architecture, 2024–25</p>
        <p>Faculty: Ricardo Mayor, Sheikh Rizvi Riaz, Prottay Roy Chowdhury and Thipnatcha Trivatevorakul</p>
      </section>` : ""}
      <div class="portfolio-plates${isClay ? " paired-plates" : ""}">
        ${images.map((src,index)=>plate(src,index+1)).join("")}
      </div>
    </article>
  `;
}

function openOverlay(panel) {
  overlay.classList.remove("is-hidden");
  document.body.classList.add("overlay-open");
  projectModal.classList.add("is-hidden");
  aboutPanel.classList.add("is-hidden");
  cvPanel.classList.add("is-hidden");
  contactPanel.classList.add("is-hidden");
  panel.classList.remove("is-hidden");
}

function closeOverlay() {
  overlay.classList.add("is-hidden");
  document.body.classList.remove("overlay-open");
  projectModal.classList.add("is-hidden");
  aboutPanel.classList.add("is-hidden");
  cvPanel.classList.add("is-hidden");
  contactPanel.classList.add("is-hidden");
}

function openProject(slug) {
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) return;
  if (project.href) {
    window.location.assign(project.href);
    return;
  }
  renderProjectModal(project);
  openOverlay(projectModal);
}

function scrollToWorks() {
  scrollToTop();
}

function scrollToTop() {
  projectBrowser.displayWheel();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handlePortfolioRoute(hashValue) {
  const route = (hashValue || window.location.hash || "").replace(/^#/, "");

  if (!route) {
    return;
  }

  if (route === "works" || route === "projects-section") {
    window.setTimeout(scrollToWorks, 40);
    return;
  }

  if (route === "about") {
    window.setTimeout(() => openOverlay(aboutPanel), 40);
    return;
  }

  if (route === "cv") {
    window.setTimeout(() => openOverlay(cvPanel), 40);
    return;
  }

  if (route === "contact") {
    window.setTimeout(() => openOverlay(contactPanel), 40);
    return;
  }

  if (route === "home") {
    window.setTimeout(scrollToTop, 40);
  }
}

navHomeButton.addEventListener("click", scrollToTop);
navHomeLink.addEventListener("click", scrollToTop);
navWorksButton.addEventListener("click", scrollToWorks);
navAboutButton.addEventListener("click", () => openOverlay(aboutPanel));
navContactButton.addEventListener("click", () => openOverlay(contactPanel));
navCvLink.addEventListener("click", (event) => {
  event.preventDefault();
  openOverlay(cvPanel);
});

overlayBackdrop.addEventListener("click", closeOverlay);
document.querySelectorAll("[data-close-overlay]").forEach((button) => {
  button.addEventListener("click", closeOverlay);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeOverlay();
  }
});

window.addEventListener("hashchange", () => {
  handlePortfolioRoute(window.location.hash);
});

function setupProjectWheel() {
  const gallery = document.querySelector(".wheel-gallery");
  const track = gallery.querySelector(".wheel-track");
  const title = document.getElementById("wheel-title");
  const year = document.getElementById("wheel-year");
  const narrow = window.matchMedia("(max-width: 650px)");
  const count = projects.length;
  let selected = 0;
  let position = 0;
  let target = 0;
  let frame = 0;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let snapTimer;
  let touchStart = null;
  let swiped = false;

  const filters = document.querySelector(".work-filters");
  const arrows = document.querySelector(".category-arrows");
  const groups = projects.map(project => {
    if (project.type === "Competition Project") return "Competitions";
    if (project.type === "Professional Work") return "Professional";
    if (project.type?.includes("Research") || ["secondmatter", "adaptive-topologies"].includes(project.slug)) return "Research";
    return "Academy";
  });
  let matches = [];
  let originalPosition = 0;
  let lastStep = -Infinity;

  function wrap(value) {
    return ((value % count) + count) % count;
  }

  function goToCard(index) {
    const distance = wrap(index - target + count / 2) - count / 2;
    select(target + distance);
  }

  function clearCategory() {
    if (!matches.length) return;
    matches = [];
    arrows.hidden = true;
    filters.querySelectorAll("button").forEach(button => button.setAttribute("aria-pressed", "false"));
    cards.forEach(card => card.classList.remove("is-match", "is-frosted"));
    goToCard(wrap(originalPosition));
  }

  function step(direction) {
    if (!matches.length) return select(Math.round(target) + direction);
    const current = matches.indexOf(wrap(Math.round(target)));
    goToCard(matches[(current + direction + matches.length) % matches.length]);
  }

  for (const name of ["Competitions", "Professional", "Academy", "Research"]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = name;
    button.setAttribute("aria-pressed", "false");
    filters.append(button);
    button.onclick = () => {
      if (button.getAttribute("aria-pressed") === "true") return clearCategory();
      if (!matches.length) originalPosition = Math.round(target);
      matches = [];
      groups.forEach((group, index) => {
        const match = group === name;
        if (match) matches.push(index);
        cards[index].classList.toggle("is-match", match);
        cards[index].classList.toggle("is-frosted", !match);
      });
      for (const item of filters.children) item.setAttribute("aria-pressed", String(item === button));
      arrows.hidden = matches.length < 2;
      goToCard(matches.includes(selected) ? selected : matches[0]);
    };
  }

  arrows.firstElementChild.onclick = () => step(-1);
  arrows.lastElementChild.onclick = () => step(1);
  document.addEventListener("click", event => {
    if (!swiped && !event.target.closest(".work-filters, .wheel-card, .wheel-selection, .overlay")) clearCategory();
  });
  document.addEventListener("keydown", event => {
    if (!overlay.classList.contains("is-hidden")) return;
    if (event.key === "Escape") clearCategory();
    if (!matches.length && !gallery.contains(event.target)) return;
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    step(event.key === "ArrowLeft" ? -1 : 1);
  });

  const cards = projects.map((project, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "wheel-card";
    card.setAttribute("aria-label", project.title);
    const image = new Image();
    image.alt = "";
    image.src = project.thumbnail;
    card.append(image);
    track.append(card);
    card.addEventListener("click", () => {
      if (swiped || (matches.length && !matches.includes(index))) return;
      if (index === selected) openProject(project.slug);
      else select(position + Number(card.style.getPropertyValue("--offset")));
    });
    return card;
  });

  function moveTo(destination) {
    target = destination;
    if (reducedMotion.matches) {
      position = target;
      renderWheel();
    } else if (!frame) {
      let previous = performance.now();
      function animate(now) {
        const elapsed = Math.max(1, now - previous);
        previous = now;
        position += (target - position) * (1 - Math.exp(-elapsed / 42));
        const settled = Math.abs(target - position) < 0.002;
        if (settled) position = target;
        renderWheel();
        frame = settled ? 0 : requestAnimationFrame(animate);
      }
      frame = requestAnimationFrame(animate);
    }
  }

  function select(index) {
    clearTimeout(snapTimer);
    moveTo(index);
  }

  function renderWheel() {
    const nearest = Math.round(position);
    const focusOnCover = track.contains(document.activeElement);
    selected = wrap(matches.length ? Math.round(target) : nearest);
    cards.forEach((card, i) => {
      const half = count / 2;
      const offset = (((i - position + half) % count) + count) % count - half;
      const visible = Math.abs(offset) <= (narrow.matches ? 1 : 4);
      const outerSteps = Math.max(0, Math.abs(offset) - 1);
      const angle = offset * 21 - Math.sign(offset) * outerSteps * 4;
      card.style.setProperty("--angle", angle + "deg");
      card.style.setProperty("--offset", offset);
      card.style.zIndex = String(100 - Math.round(Math.abs(offset) * 8));
      const prominence = Math.max(0, 1 - Math.abs(offset));
      card.style.setProperty("--scale", (1 + prominence * (narrow.matches ? 0.25 : 0.68)) * (card.classList.contains("is-match") ? 1.12 : 1));
      card.setAttribute("aria-hidden", String(!visible));
      card.tabIndex = i === selected ? 0 : -1;
    });
    if (focusOnCover && document.activeElement !== cards[selected]) cards[selected].focus({ preventScroll: true });
    if (title.textContent !== projects[selected].title) {
      title.textContent = projects[selected].title;
      year.textContent = projects[selected].year;
    }
  }

  title.onclick = () => openProject(projects[selected].slug);
  track.addEventListener("pointerdown", event => {
    swiped = false;
    touchStart = [event.clientX, event.clientY];
  });
  track.addEventListener("pointercancel", () => { touchStart = null; });
  track.addEventListener("pointerup", event => {
    if (!touchStart) return;
    const dx = event.clientX - touchStart[0];
    const dy = event.clientY - touchStart[1];
    touchStart = null;
    if (Math.abs(dx) < 35 || Math.abs(dx) < Math.abs(dy)) return;
    swiped = true;
    step(dx < 0 ? 1 : -1);
    setTimeout(() => { swiped = false; }, 0);
  });
  window.addEventListener("wheel", event => {
    if (event.ctrlKey || !overlay.classList.contains("is-hidden")) return;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (!delta) return;
    event.preventDefault();
    if (matches.length) {
      if (performance.now() - lastStep > 200) {
        step(Math.sign(delta));
        lastStep = performance.now();
      }
      return;
    }
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
    moveTo(target + Math.max(-3, Math.min(3, delta * unit / 85)));
    clearTimeout(snapTimer);
    snapTimer = setTimeout(() => select(Math.round(target)), 85);
  }, { passive: false });
  narrow.addEventListener("change", () => select(Math.round(target)));
  renderWheel();
  return { displayWheel() { clearCategory(); select(0); } };
}

const projectBrowser = setupProjectWheel();
handlePortfolioRoute(window.location.hash);
