export function requireAdminKey(req, res, next) {
  const configured = process.env.ADMIN_API_KEY;
  const provided = req.header('x-admin-key');
  if (!configured || configured === 'replace-with-a-long-random-secret') {
    return res.status(503).json({ message: 'Admin access is not configured. Set ADMIN_API_KEY in server/.env.' });
  }
  if (!provided || provided !== configured) return res.status(401).json({ message: 'Invalid admin key.' });
  next();
}
