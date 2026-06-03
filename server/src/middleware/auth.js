import jwt from 'jsonwebtoken';

/**
 * Verifies the Bearer JWT and attaches the decoded payload to req.user.
 * Protects admin-only routes (menu writes, listing reservations/messages).
 */
export function protect(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    res.status(401);
    return next(new Error('Not authorised — no token provided'));
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch {
    res.status(401);
    return next(new Error('Not authorised — invalid or expired token'));
  }
}
