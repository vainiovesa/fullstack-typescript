import axios from "axios";
import { type Entry, type NewEntry } from "../types";

const baseUrl = "http://localhost:3000/api/diaries";

const getAll = () => {
  return axios.get<Entry[]>(baseUrl).then((response) => response.data);
};

const create = (object: NewEntry) => {
  return axios.post<Entry>(baseUrl, object).then((response) => response.data);
};

export default { getAll, create };
