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

export const getCounsellors = async () =>{
  const response = await request(
    "GET",
    '/counsellor'
  )
  return response
}

export const getCounsellorAvailability = async (counsellorId:string)=>{
const response =  await request(
  "GET",
  `/sessions/getCounsellorAvailability/${counsellorId}`
)
return response
}

export const slotBooking = async (data:any)=>{
  const response = await request(
    "POST",
    `/sessions`,
    data
  )
  return response
}

export const getSessionDetails = async (id:string)=>{
const response = await request(
  "GET",
  `/sessions/getSessionDetails/${id}`
)
return response
}

export const rescheduleSession = async (id:string, data:any)=>{
  const response = await request(
    "PATCH",
    `/sessions/rescheduleSession/${id}`,
    data
  )
  return response;
}

export const cancelSession = async (id:string, data:any)=>{
const response = await request(
  "PATCH",
  `/sessions/cancelSession/${id}`,
  data
)
return response;
}

export const getClientSessions = async (id:string)=>{
  const response = await request(
    "GET",
    `/sessions/allSections/${id}`
  )
  return response
}