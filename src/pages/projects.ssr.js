import Navbar from "../components/Navbar";

export default function Projects({ projects }) {
  return (
    <>
      <Navbar />

      <h1>Projects</h1>

      {projects.map((project) => (
        <div key={project.id}>
          <h2>{project.title}</h2>
        </div>
      ))}
    </>
  );
}

export async function getServerSideProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");

  const projects = await res.json();

  return {
    props: {
      projects,
    },
  };
}
