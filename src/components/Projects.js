import { ProjectCard } from "./ProjectCard";
import { ScrollReveal } from "./ScrollReveal";

const projects = [
  {
    title: "syan Website",
    description: "Design & Development",
    imgUrl: "/assets/img/syan.webp",
    url: "https://sayan.pro/",
  },
  {
    title: "Takamol Holding",
    description: "live project",
    imgUrl: "/assets/img/takamol-holding.jpg",
    url: "https://takamolholding.com/en",
  },
  {
    title: "Takamol Mobility",
    description: "live project",
    imgUrl: "/assets/img/takamol-mobility.jpg",
    url: "https://takamolmobility.com.sa/en",
  },
  {
    title: "Takammul sa",
    description: "live project",
    imgUrl: "/assets/img/takammul-sa.png",
    url: "https://tkamol.sa/",
  },
  {
    title: "Madar 360",
    description: "live project",
    imgUrl: "/assets/img/madar360.jpg",
    url: "https://madar360.app/",
  },
  {
    title: "Madar 360 Dashboard",
    description: "live project",
    imgUrl: "/assets/img/madar360-dashboard.png",
    url: "https://madar360.app/",
  },
  {
    title: "MIA Dynamics USA Website",
    description: "live project",
    imgUrl: "/assets/img/mia.webp",
    url: "https://miadynamicsusa.com/",
  },
  {
    title: "Arcadia Website",
    description: "live project",
    imgUrl: "/assets/img/arcadia2.webp",
    url: "https://arcadia-nine-gamma.vercel.app/",
  },
  {
    title: "Boliveer Website",
    description: "Live project",
    imgUrl: "/assets/img/boliver3.webp",
    url: "https://boliver.vercel.app/",
  },
  {
    title: "ZEE GROUP",
    description: "live project",
    imgUrl: "/assets/img/zee-group.webp",
    url: "http://zee-group.com/",
  },
  {
    title: "Tonsetech tecnology",
    description: "live project",
    imgUrl: "/assets/img/tonsetech3.webp",
    url: "https://www.tonsetech.com/",
  },
  {
    title: "Organicstore Book",
    description: "Design & Development",
    imgUrl: "/assets/img/organic.webp",
    url: "https://new-organic-store.vercel.app/",
  },
  {
    title: "Tadafuq Website",
    description: "live project",
    imgUrl: "/assets/img/tadafuq3.webp",
    url: "https://tadauq.vercel.app/",
  },
  {
    title: "4Z Software",
    description: "live project",
    imgUrl: "/assets/img/4z-software.webp",
    url: "https://4-z-4l4z.vercel.app/",
  },
  {
    title: "Medicate Website",
    imgUrl: "/assets/img/medicate.webp",
    url: "https://ahmed-mahmoud-medictate.netlify.app/",
  },
];

export const Projects = () => {
  return (
    <section className="project" id="projects">
      <div className="container">
        <ScrollReveal animation="reveal-fade-up">
          <div className="project-header">
            <h2>Projects</h2>
            <p>Websites and products you can open live.</p>
          </div>
        </ScrollReveal>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};
