import axios from "axios";
import { Config } from "./config";
import { getAccessToken } from "../store/dataStore";

export const request = (url = "", method = "get", data = {}) => {
  const access_token = getAccessToken();
  return axios({
    url: Config.base_url + url,
    method: method,
    data: data,
    headers: {
      Authorization: "Bearer " + access_token,
      // Authorization: access_token ? `Bearer ${access_token}` : "",
    },
  })
    .then((res) => {
      return res.data;
    })
    .catch((err) => {
      console.log(err);
      return false;
    });
};
