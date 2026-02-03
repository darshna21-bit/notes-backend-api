let requestTimes = [];

function rateLimiter(req, res, next) {
  const now = Date.now();

  // keep only last 1 minute requests
  requestTimes = requestTimes.filter(
    time => now - time < 60 * 1000
  );

  if (requestTimes.length >= 5) {
    return res.status(429).json({
      message: "Too many notes created. Please try again later."
    });
  }

  requestTimes.push(now);
  next();
}

module.exports = rateLimiter;
