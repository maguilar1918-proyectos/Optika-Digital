import { chat } from "../lib/core.js";
import { responder } from "./_vercel.js";

export default (req, res) => responder(chat, req, res);
