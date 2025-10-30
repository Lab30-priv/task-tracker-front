import api, { handleError, type RequestError } from ".";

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
    const response = await api.post("/login", { login, password });
    console.log(response);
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
  } catch (error){
    return handleError(error)
  }
}

export async function getAllUsers(): Promise<RequestError | { status: "OK"; res: User[]; }> {
  try {
    const response = await api.get(`/users`);
    return {status: "OK", res: response.data}
  } catch (error){
    return handleError(error)
  }
}
