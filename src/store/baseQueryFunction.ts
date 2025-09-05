import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseQueryFunction = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_BASE_URL 
});
