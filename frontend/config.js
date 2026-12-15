// Centralized API Configuration (Local Deployment)
const LOCAL_URL = "http://localhost:3000";

export const API_BASE_URL =
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") &&
  window.location.port === "3000"
    ? window.location.origin
    : LOCAL_URL;

console.log("DSA BUILDER: API Base URL set to", API_BASE_URL);
