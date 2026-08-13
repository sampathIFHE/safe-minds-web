import axios from "axios";

export const request = async (
  method: string,
  url: string,
  data?: any,
) => {
  
const token = sessionStorage.getItem("token");
  const response = await axios({
    method,
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    url,
    data,
    headers: {
      "Content-Type": "application/json",
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
    },
  });

  return response.data;
};