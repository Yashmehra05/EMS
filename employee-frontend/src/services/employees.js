import api from "../api";

 export const getEmployees = () => api.get("/api/employees");
 export const getHighest = () => api.get("/api/employees/highest-salary");
 export const addManager = (data) => api.post("/api/managers", data);
 export const addDeveloper = (data) => api.post("/api/developers", data);
 export const deleteEmployee = (id) => api.delete(`/api/employees/${id}`);