"use client";
import { request } from "@/lib/axios";

const checkTheUser = async (identifier:string) => {
  const response = await request(
    "POST",
    "/auth/send-otp",
    {
      identifier,
    },
  );
  return response;
};