import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:1337/api",
});

export const getProjets = async () => {
  const res = await api.get("/projets?populate=*");
  return res.data.data;
};

export const getClients = async () => {
  const res = await api.get("/clients");
  return res.data.data;
};

export const getCompetences = async () => {
  const res = await api.get("/competences");
  return res.data.data;
};

export const getProfil = async () => {
  const res = await api.get("/profil?populate=*");
  return res.data.data;
};
