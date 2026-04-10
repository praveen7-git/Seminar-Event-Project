import axios from "axios";

export const processResume = (text) => {
  return axios.post("http://localhost:8080/api/process", {
    resumeText: text
  });
};