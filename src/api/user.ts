import api, { handleError, type APICallResult, type RequestError } from ".";
import type { ProjectWithCounts } from "./projects";
import type { TaskWithNames } from "./tasks";

interface LoginReturnOK {
  token: string,
  id: number
}

type LoginReturn = { status: "OK", res: LoginReturnOK } | RequestError

export interface User {
  archived: number,
  first_name: string,
  last_name: string,
  login: string,
  user_id: number
}

export async function login(login: string, password: string): Promise<LoginReturn> {
  try {
    const response = await api.post("/users/login", { login, password });
    // console.log(response);
    return {
      status: "OK",
      res: {
        token: response.data.token,
        id: response.data.id
      }
    }
  } catch (error) {
    return handleError(error)
  }
}

export async function info(id: number): Promise<RequestError | { status: "OK", res: User }> {
  try {
    const response = await api.get(`/users/${id}`);
    return { status: "OK", res: response.data }
  } catch (error) {
    return handleError(error)
  }
}

export async function getAllUsers(returnArchived?: boolean): Promise<RequestError | { status: "OK"; res: User[]; }> {
  try {
    const response = await api.get(`/users`, {params: {'archived': returnArchived ? 'true' : 'false'}});
    return { status: "OK", res: response.data }
  } catch (error) {
    return handleError(error)
  }
}

export interface ProjectWithCountsRole extends ProjectWithCounts {
  role_id: number
}
export async function getUserProjects(
  user_id: number, show_archived?: boolean, sort_by?: string, limit?: number, page?: number
): APICallResult<ProjectWithCountsRole[]> {
  try {
    const response = await api.get(`/projects/user/${user_id}`, { params: { page, limit, sort_by, show_archived } });
    return { status: "OK", res: response.data }
  } catch (error) {
    return handleError(error)
  }
}

export interface TaskWithNamesProjetRole extends TaskWithNames {
  project_id: number,
  short_name: string,
  internal_number: string,
  role_id: 0 | 1 | 2,
}
export async function getUserTasks(user_id: number, show_done?: boolean, show_archived?: boolean): APICallResult<TaskWithNamesProjetRole[]> {
  try {
    const response = await api.get(`/tasks/user/${user_id}`, {params: {show_done, show_archived}});
    return { status: "OK", res: response.data }
  } catch (error) {
    return handleError(error)
  }
}

export async function endAllSessions(): APICallResult<{message: string}>{
  try{
    const response = await api.get('/users/end_all_sessions');
    return { status: "OK", res: response.data }
  } catch (error) {
    return handleError(error)
  }
}

export async function createUser(
  first_name: string, last_name: string, login: string, password: string
): APICallResult<{user_id: string}>{
  try{
    const response = await api.post('/users', {first_name, last_name, login, password});
    return { status: "OK", res: response.data }
  } catch (error) {
    return handleError(error)
  }
}

export async function editUser(
  user_id: number, first_name: string, last_name: string, login: string, password: string
): APICallResult<{user_id: string}>{
  try{
    const response = await api.post('/users', {first_name, last_name, login, password, user_id});
    return { status: "OK", res: response.data }
  } catch (error) {
    return handleError(error)
  }
}

export async function adminAuth(password: string, topt: string): APICallResult<{token: string}>{
  try{
    const response = await api.post('/admin/auth', {password, topt});
    return { status: "OK", res: response.data }
  } catch (error) {
    return handleError(error)
  }
}

export async function checkAdminAuth(): Promise<boolean>{
  try{
    await api.get('/admin/check');
    return true
  } catch (error) {
    // console.log("error");
    return false
  }
}

export async function archiveUser(user_id: number): APICallResult<boolean>{
  try{
    const response = await api.post(`/users/archive/${user_id}`);
    return { status: "OK", res: response.data }
  } catch (error) {
    return handleError(error)
  }
}

export async function unarchiveUser(user_id: number): APICallResult<boolean>{
  try{
    const response = await api.post(`/users/unarchive/${user_id}`);
    return { status: "OK", res: response.data }
  } catch (error) {
    return handleError(error)
  }
}