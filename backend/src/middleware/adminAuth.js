const verifyAdmin = (req, res, next) => {
  const apiKeyHeader = req.headers['x-api-key'];
  const authHeader = req.headers['authorization'];
  const bearerToken =
    authHeader && authHeader.startsWith('Bearer ')
      ? authHeader.split(' ')[1]
      : null;

  const providedKey = apiKeyHeader || bearerToken;

  if (!providedKey) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Missing admin API key.',
    });
  }

  if (providedKey !== process.env.ADMIN_API_KEY) {
    return res.status(403).json({
      success: false,
      message: 'Forbidden: Invalid admin API key.',
    });
  }

  next();
};

module.exports = { verifyAdmin };