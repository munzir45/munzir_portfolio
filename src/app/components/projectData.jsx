import ProjectsSection from './ProjectsSection';

// FETCH DATA WITH AN API ON THE SERVER
const getData = async () => {
  try {
    const res = await fetch("https://myportfolio-lyart-five.vercel.app/post/", {
      next: { revalidate: 3600 } // Revalidate data every hour
    });

    if (!res.ok) {
      throw new Error("Something went wrong fetching data");
    }
    return res.json();
  } catch (error) {
    console.error(error);
    return []; // Return an empty array on error to prevent crashes
  }
};

const ProjectPage = async () => {
  // Fetch data on the server
  const posts = await getData();
 
  return (
    <div>
      <ProjectsSection projectsData={posts} />
    </div>
  );
};

export default ProjectPage;