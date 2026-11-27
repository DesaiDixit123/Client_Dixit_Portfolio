import api from "../../api/client";
import fallbackProjects from "../../data/projects.json";

export const fetchProjects = async () => {
  try {
    const res = await api.get("/projects");
    if (res.data?.data) {
      return { data: res.data.data };
    }
    return { data: fallbackProjects };
  } catch (error) {
    console.warn("Falling back to static projects.json:", error.message);
    return { data: fallbackProjects };
  }
};

export const fetchProjectsById = async (id) => {
  try {
    const res = await api.get(`/projects/${id}`);
    if (res.data?.data) {
      return { data: res.data.data };
    }
    return { data: fallbackProjects.find((p) => p._id === id) || null };
  } catch (error) {
    console.warn("Falling back to static project lookup:", error.message);
    const project = fallbackProjects.find((p) => p._id === id) || null;
    return { data: project };
  }
};
