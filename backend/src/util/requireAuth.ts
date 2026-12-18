/*
 * MIDDLEWARE requireAuth
 * ----------------------
 * Protege las rutas de la API. Se pone delante de cada router en server.ts.
 *   - Lee la cookie de sesión del request y le pregunta a Better Auth si es válida.
 *   - Si no hay sesión → 401 y el request no sigue.
 *   - Si hay sesión → guarda el usuario en req.user y llama a next().
 *
 * Gracias a esto, los controllers pueden usar `req.user!.id` con seguridad
 * para leer/escribir solo los datos de ese usuario.
 * (El tipo de req.user se declara en types/express.d.ts.)
 */
import { auth } from "../auth/auth.js";
import type { NextFunction, Request, Response } from "express";
import { fromNodeHeaders } from "better-auth/node";

export const requireAuth = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // fromNodeHeaders convierte los headers de Express al formato que espera Better Auth.
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });

  if (!session) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }

  req.user = session.user

  next();
};
