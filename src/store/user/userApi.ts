import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryFunction } from "../baseQueryFunction";

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNo: string;
  address: string;
  zipCode: string;
  gender: string;
}
export const createUserApi = createApi({
  reducerPath: "createUserApi",
  baseQuery: baseQueryFunction,
  endpoints: (builder) => ({
    // get
    getUserList: builder.query<User[], any>({
      query: (params) => ({
        url: "/users",
        method: "GET",
        params: params,
      }),
      keepUnusedDataFor: 0,
    }),

    // post
    addUser: builder.mutation<User, any>({
      query: (Credential) => ({
        url: "/users",
        method: "POST",
        body: Credential,
      }),
    }),

    // delete
    deleteUser: builder.mutation({
      query: (id: string) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
    }),

    // patch
    editUser: builder.mutation<User, any>({
      query: ({ id, ...body }) => ({
        url: `/users/${id}`,
        method: "PATCH",
        body,
      }),
    }),

    // get
    getSingleUSer: builder.query<User, string>({
      query: (id) => ({
        url: `/users/${id}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetUserListQuery,
  useAddUserMutation,
  useDeleteUserMutation,
  useEditUserMutation,
  useGetSingleUSerQuery,
} = createUserApi;
