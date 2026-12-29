export const setAccessToken = (value) => {
  localStorage.setItem("access_token", value);
};

export const getAccessToken = () => {
  return localStorage.getItem("access_token");
};

export const setData = (value) => {
  localStorage.setItem("data", value);
};

export const getData = () => {
  return localStorage.getItem("data");
};
