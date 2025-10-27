import { io } from "socket.io-client";

const BACKEND_URL = "http://10.145.191.7:5000"; // your PC's local IP


export const socket = io(BACKEND_URL, {
  autoConnect: false,
});
