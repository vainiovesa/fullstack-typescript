import axios from "axios";
import { type Entry } from "../types";

const baseUrl = "http://localhost:3000/api/diaries";

const getAll = () => {
  return axios.get<Entry[]>(baseUrl).then((response) => response.data);
};

export default { getAll };
