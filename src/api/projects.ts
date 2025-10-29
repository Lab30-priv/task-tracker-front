import api, { type RequestError, handleError } from ".";
import type { UserAndRole } from "../components/SearchInput.vue";

export interface Project {
  creation_date: number,
  internal_number: string,
  last_action_date: number,
  name: string,
  project_id: number,
  project_status: number,
  short_name: string
}

export interface ProjectWithCounts extends Project {
  team_count: number
}

type AllProjects = {status: "OK", res: ProjectWithCounts[]} | RequestError
export async function getAllProjects(sort_by?: string, page?: number, limit?: number): Promise<AllProjects>{
  try{
    const response = await api.get("/projects", {params: {sort_by, page, limit}})
    return {
      status: "OK",
      res: response.data
    }
  } catch (error){
    return handleError(error)
  }
}

type AddProject = {status: "OK", res: {project_id: number}} | RequestError
export async function createProject(internal_number: string, name: string, short_name: string, users: UserAndRole[]): Promise<AddProject>{
  try{
    const response = await api.post("/projects", {name, short_name, internal_number, members: users})
    return {
      status: "OK",
      res: response.data
    }
  } catch (error) {
    return handleError(error)
  }
}