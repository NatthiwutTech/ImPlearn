import axios from "axios";

export const listContent = async () => {
  return axios.get("http://localhost:5000/api/contents");
};

export const createContent = async (token, files) => {
  return axios.post(
    "http://localhost:5000/api/contents",
    { files },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const deleteContent = async (token, id) => {
  return axios.delete(`http://localhost:5000/api/contents/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
