"use client";
import { request } from "@/lib/axios";

export const checkTheUser = async (identifier:string) => {
  const response = await request(
    "POST",
    "/auth/send-otp",
    {
      email:identifier,
    },
  );
  return response;
};

export const verifyOtp = async (identifier:string, otp:string) => {
  const response = await request(
    "POST",
    "/auth/verify-otp",
    {
      email:identifier,
      otp:otp,
    },
  );
  return response;
} 