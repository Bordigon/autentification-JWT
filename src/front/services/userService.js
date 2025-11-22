import { Profiler } from "react";
import { authFetch } from "./authService";
export const api = import.meta.env.VITE_BACKEND_URL;

export const userRegister = async (body) => {
  try {
    const response = await fetch(`${api}/api/register`, {
      method: "POST",
      body: JSON.stringify(body),
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log(response.ok);
    console.log(response.status);
    const data = await response.json();
    console.log(data);
    return { data: data, httpcode: 201 };
  } catch (err) {
    console.error(`la cagaste ${err}`);
  }
};

export const userLogin = async (body) => {
  try {
    const response = await fetch(`${api}/api/login`, {
      method: "POST",
      body: JSON.stringify(body),
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log(response.ok);
    console.log(response.status);
    const data = await response.json();
    console.log(data);
    localStorage.setItem("jwt-token", data.token);
    localStorage.setItem("jwt-refresh-token", data.refresh_token);
    return data;
  } catch (err) {
    console.error(`la cagaste en ${err}`);
  }
};

export const userProfile = async () => {
  const data = await authFetch(`api/profile`);
  console.log(data);
  return data;
};
