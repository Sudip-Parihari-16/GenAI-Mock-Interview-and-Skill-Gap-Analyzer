import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || (
    import.meta.env.DEV
        ? "http://localhost:3000"
        : "https://genai-mock-interview-and-skill-gap.onrender.com"
)

const api = axios.create({
    baseURL,
    withCredentials: true,
})