export const avonexProject = {
  _id: "avonex-featured-project",
  title: "AVONEX – Verified Smart Ride-Sharing Platform",
  description:
    "A verified carpooling platform for employees and students with secure authentication, organization verification, driver approval, ride creation, seat booking, and booking management.",
  image: "https://res.cloudinary.com/dqbzv0bgw/image/upload/v1795933851/main-sample.png",
  githubLink: "https://github.com/Vinay99199/ride-share",
  liveLink: "https://avonex-ivory.vercel.app",
  featured: true,
  featuredOrder: 3,
  displayOrder: 3,
};

export function ensureAvonexProject(projects) {
  const hasAvonex = projects.some((project) =>
    project.title?.toLowerCase().includes("avonex")
  );

  if (!hasAvonex) return [...projects, avonexProject];

  return projects.map((project) => {
    if (!project.title?.toLowerCase().includes("avonex")) return project;

    return {
      ...project,
      image: avonexProject.image,
      liveLink: project.liveLink || avonexProject.liveLink,
    };
  });
}
