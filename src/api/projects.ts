import api, { type APICallResult, type RequestError, handleError } from ".";
import type { UserAndRole } from "../components/SearchInput.vue";
import type { TaskWithNames } from "./tasks";

export interface Project {
  creation_date: number,
  internal_number: string,
  last_action_date: number,
  name: string,
  project_id: number,
  project_status: number,
  short_name: string,
}

export interface ProjectWithCounts extends Project {
  team_count: number,
  tasks_count: number,
  tasks_done_count: number
}

type AllProjects = { status: "OK", res: ProjectWithCounts[] } | RequestError
export async function getAllProjects(sort_by?: string, page?: number, limit?: number): Promise<AllProjects> {
  try {
    const response = await api.get("/projects", { params: { sort_by, page, limit } })
    return {
      status: "OK",
      res: response.data
    }
  } catch (error) {
    return handleError(error)
  }
}

type AddProject = { status: "OK", res: { project_id: number } } | RequestError
export async function createProject(internal_number: string, name: string, short_name: string, users: UserAndRole[], project_id?: number): Promise<AddProject> {
  try {
    const response = await api.post("/projects", { name, short_name, internal_number, members: users, project_id })
    return {
      status: "OK",
      res: response.data
    }
  } catch (error) {
    return handleError(error)
  }
}


export type ProjectInfo = {
  role: -1,
  project: Project,
} | {
  role: 0 | 1 | 2,
  project: Project,
  users: UserAndRole[],
  tasks: TaskWithNames[]
}

export async function getProjectInfo(project_id: number): Promise<{ status: "OK", res: ProjectInfo } | RequestError> {
  try {
    const response = await api.get(`/projects/${project_id}`);
    return {
      status: "OK",
      res: response.data
    }
  } catch (error) {
    return handleError(error)
  }
}

export async function archive(project_id:number): APICallResult<{ project_id: number }> {
  try {
    const response = await api.post(`/projects/${project_id}/archive`)
    return {
      status: "OK",
      res: response.data
    }
  } catch (error) {
    return handleError(error)
  }
}

export async function unarchive(project_id:number): APICallResult<{ project_id: number }> {
  try {
    const response = await api.post(`/projects/${project_id}/unarchive`)
    return {
      status: "OK",
      res: response.data
    }
  } catch (error) {
    return handleError(error)
  }
}

export async function deleteProject(project_id: number) {
  try {
    await api.delete(`/projects/${project_id}`)
    return true
  } catch (error) {
    return false
  }
}
