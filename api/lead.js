import { lead } from "../lib/core.js";
import { responder } from "./_vercel.js";

export default (req, res) => responder(lead, req, res);
