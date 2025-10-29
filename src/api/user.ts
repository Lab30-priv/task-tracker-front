import { isAxiosError } from "axios";
import api from ".";

interface LoginReturnOK {
  token: string,
  id: number
}
type RequestError = {
  status: "error",
  res: {
    code: number,
    error: string
  }
}
type LoginReturn = { status: "OK", res: LoginReturnOK } | RequestError


function handleError(error: any): RequestError {
  if (isAxiosError(error)) {
    return {
      status: "error",
      res: {
        code: error.status!,
        error: error.response?.data.error
      }
    }
  }
  return {
    status: "error",
    res: {
      code: 0,
      error: String(error)
    }
  }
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

export async function info(id: number) {
  try {
    const response = await api.get(`/users/${id}`);
    return { status: "OK", res: response.data }
  } catch (error){
    return handleError(error)
  }
}