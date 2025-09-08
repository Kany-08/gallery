// import { HARVARD_API_BASE_URL, HARVARD_API_KEY } from "@/slices/shared/config";
import axios from "axios";
import { HARVARD_API_BASE_URL, HARVARD_API_KEY } from "../config";
import { APIObjectCriteria, APIObjectResponse } from "../model/api";

const client = axios.create({
  baseURL: HARVARD_API_BASE_URL,
  params: {
    apikey: HARVARD_API_KEY,
  },
});

export const HarvardAPI = {
  async getObjects(criteria: APIObjectCriteria) {
    const { data } = await client.get<APIObjectResponse>("object", {
      params: criteria,
    });
    return data;
  },
};
