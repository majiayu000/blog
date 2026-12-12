import { handleRide } from "../../../lib/ride/server.js";

export function onRequest({ request, env }) {
  return handleRide(request, env.RIDE_DB);
}
