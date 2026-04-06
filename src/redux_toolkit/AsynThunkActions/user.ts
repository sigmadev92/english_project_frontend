import { createAsyncThunk } from "@reduxjs/toolkit";
import { usersURL } from "../../constants/urls/backend";
import type { User } from "../../types/user";

const fetchLoginStatus = createAsyncThunk("fetchLoginStatus", async () => {
  const response = await fetch(`${usersURL}/auth`, {
    method: "GET",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(`Error ${response.statusText}`);
  }
  const data: { user: User } = await response.json();
  return data;
});

const userThunkActions = { fetchLoginStatus };

export default userThunkActions;
