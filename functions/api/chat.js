import { chat } from "../../lib/core.js";
import { responder } from "../../lib/cf.js";

export const onRequest = (contexto) => responder(chat, contexto);
