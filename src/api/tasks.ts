import api, { handleError, type APICallResult, type RequestError } from ".";


export interface Task {
  author_id: number,
  description?: string,
  end_date: number,
  performer_id: number,
  project_id: number,
  report_link?: string,
  report_text?: string,
  start_date: number,
  task_id: number,
  task_status_id: number,
  title: string
}

export interface TaskWithNames extends Task {
  author_name: string,
  performer_name: string,
}

export async function createTask(
  project_id: number, title: string, performer_id: number,
  author_id: number, end_date: Date, description?: string, task_id?: number
): Promise<RequestError | { status: "OK", res: { task_id: number } }> {
  try {
    const response = await api.post('/tasks', {
      project_id,
      title,
      performer_id,
      author_id,
      end_date: end_date.getTime() / 1000,
      description,
      task_id
    })
    return {
      status: "OK",
      res: response.data
    }
  } catch (err) {
    return handleError(err);
  }
}

export async function compliteTask(task_id: number, report_link?: string, report_text?: string): APICallResult<{ message: string }> {
  try {
    const response = await api.put(`/tasks/${task_id}/done`, { report_link, report_text })
    return {
      status: "OK",
      res: response.data
    }
  } catch (error) {
    return handleError(error)
  }
}

export async function removeReport(task_id: number): APICallResult<{ message: string }> {
  try {
    const response = await api.post(`/tasks/${task_id}/revoke`)
    return {
      status: "OK",
      res: response.data
    }
  } catch (error) {
    return handleError(error)
  }
}

export async function deleteTask(task_id: number): APICallResult<{ deleted_task_id: number }> {
  try {
    const response = await api.delete(`/tasks/${task_id}`)
    return {
      status: "OK",
      res: response.data
    }
  } catch (error) {
    return handleError(error)
  }
}

export async function taskInfo(task_id: number): APICallResult<Task> {
  try {
    const response = await api.get(`/tasks/${task_id}`)
    return {
      status: "OK",
      res: response.data
    }
  } catch (error) {
    return handleError(error)
  }
}
