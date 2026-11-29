import { estado } from "../lib/core.js";
import { responder } from "./_vercel.js";

export default (req, res) => responder(estado, req, res);
