import api, { type RequestError, handleError } from ".";

export interface Project {
  creation_date: number,
  internal_number: string,
  last_action_date: number,
  name: string,
  project_id: number,
  project_status: number,
  short_name: string
}

type AllProjects = {status: "OK", res: Project[]} | RequestError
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