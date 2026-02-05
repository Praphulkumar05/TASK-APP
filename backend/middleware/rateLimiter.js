function rateLimit(delay) {
  let lastCall = 0;

  return function (req, res, next) {
    const now = Date.now();

    if (now - lastCall < delay) {
      return res
        .status(429)
        .json({ message: "Too many requests. Try later." });
    }

    lastCall = now;
    next();
  };
}

module.exports = rateLimit;
