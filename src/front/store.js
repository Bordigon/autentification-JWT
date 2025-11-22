export const initialStore = () => {
  try {
    const token = localStorage.getItem("jwt-token");
    const refreshToken = localStorage.getItem("jwt-refresh-token");
    const userData = localStorage.getItem("user-data");
    const listaTask = localStorage.getItem("user-tasks");
    const authData = {
      user: userData ? JSON.parse(userData) : null,
      token: token,
      refreshToken: refreshToken,
      tasks: listaTask ? JSON.parse(listaTask) : [],
    };
    return { ...authData };
  } catch (error) {
    console.error("Error loading data from localStorage:", error);
    localStorage.removeItem("jwt-token");
    localStorage.removeItem("jwt-refresh-token");
    localStorage.removeItem("user-data");
    return { user: null, token: null, refreshToken: null };
  }
};

export default function storeReducer(state, action) {
  switch (action.type) {
    case "LOGIN_SUCCESS": {
      const { user, token, refresh_token, tasks } = action.payload;

      localStorage.setItem("jwt-token", token);
      localStorage.setItem("jwt-refresh-token", refresh_token);
      localStorage.setItem("user-data", user);
      localStorage.setItem("user-tasks", JSON.stringify(tasks));

      return {
        ...state,
        user,
        token,
        refresh_token,
        tasks,
      };
    }
    case "LOGOUT": {
      localStorage.removeItem("jwt-token");
      localStorage.removeItem("jwt-refresh-token");
      localStorage.removeItem("user-data");
      localStorage.removeItem("user-tasks");
      return {
        user: null,
        token: null,
        refresh_token: null,
        tasks: [],
      };
    }
    default:
      return state;
  }
}
