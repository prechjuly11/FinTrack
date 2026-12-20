import { supabase, createUserClient } from "../config/supabase.js";

export async function requireAuth(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication required."
    });
  }

  const token = authorization.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Missing access token."
    });
  }

  try {
    const { data, error } = await supabase.auth.getUser(token);

    if (error) {
      const invalidAuthentication =
        [400, 401, 403, 422].includes(error.status);

      return res.status(invalidAuthentication ? 401 : 503).json({
        message: invalidAuthentication
          ? "Invalid or expired access token."
          : "Authentication service unavailable."
      });
    }

    if (!data.user) {
      return res.status(401).json({
        message: "Invalid access token."
      });
    }

    req.user = data.user;

    req.db = createUserClient(token);

    next();

  } catch {
    return res.status(503).json({
      message: "Unable to verify authentication."
    });
  }
}