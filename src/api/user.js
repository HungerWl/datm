import { post } from "@/utils/request";

export const userLogin = async (data) => {
  return post(
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    },
    "/login",
    data
  );
};
