import api, { handleError, type RequestError } from ".";

export async function createTask(
  project_id: number, title: string, performer_id: number,
  author_id: number, end_date: Date, description?: string
) : Promise<RequestError | {status: "OK", res: {task_id: number}}> {
  try{
    const response = await api.post('/tasks',  {
      project_id,
      title,
      performer_id,
      author_id,
      end_date: end_date.getTime() / 1000,
      description,
    })
    return {
      status: "OK", 
      res: response.data
    }
  } catch (err){
    return handleError(err);
  }
}