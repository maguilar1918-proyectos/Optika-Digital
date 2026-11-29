import { estado } from "../../lib/core.js";
import { responder } from "../../lib/cf.js";

export const onRequest = (contexto) => responder(estado, contexto);
