import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import apiInstance from "./index";
import type { ILogin, IRegistr } from "../types";

export const registerUser = () => {
  return useMutation({
    mutationFn: (data: IRegistr) => apiInstance.post("auth/register", data),
    onSuccess: (response) => {
      console.log("Ответ после POST", response);
    },
  });
};

export const loginUser = () => {
  return useMutation({
    mutationFn: (data: ILogin) => apiInstance.post("auth/login", data),
    onSuccess: (response) => {
      console.log(response);
      if (response.data && response.data.access) {
        localStorage.access_token = response.data.access_token;
        localStorage.access_refresh = response.data.access_refresh;
      }
    },
  });
};

export const getUserData = () => {
  return useQuery({
    queryKey: ["user"],
    queryFn: () =>
      apiInstance.get("auth/users/profile", {
        headers: {
          Authorization: `Bearer ${localStorage.access_token}`,
        },
      }),
      select: (response) => response.data
  });
};


