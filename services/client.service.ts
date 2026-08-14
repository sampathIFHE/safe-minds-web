import { request } from "@/lib/axios"

export const getUserData = async(id:string)=>{
const response  = await request(
    "GET",
    `/client/dashboard/${id}`,
  );
  return response;
}

export const updateSession = async (id:string,sessionData:any)=>{
  const response  = await request(
      "PATCH",
        `/sessions/${id}`,
        sessionData
  );
  return response;
}