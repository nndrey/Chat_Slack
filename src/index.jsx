import ReactDOM from "react-dom/client";
import { socket } from "./socket.js";

import init from "./init.jsx";

const app = async () => {
  const root = ReactDOM.createRoot(document.querySelector("#chat"));

  root.render(await init(socket));
};

app();
