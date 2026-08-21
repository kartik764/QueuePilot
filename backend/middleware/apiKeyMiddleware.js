const prisma = require("../config/prisma");
const bcrypt = require("bcryptjs");

const authenticateApiKey = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // 1. Check Authorization header
    if (!authHeader) {
      return res.status(401).json({
        message: "Authentication token required",
      });
    }

    // 2. Check Bearer format
    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Invalid authentication format",
      });
    }

    // 3. Extract API key
    const apiKey = authHeader.split(" ")[1];

    if (!apiKey) {
      return res.status(401).json({
        message: "API key not provided",
      });
    }

    // 4. Get all stored API keys
    const apiKeys = await prisma.apiKey.findMany();

    // 5. Find matching API key
    let matchedKey = null;

    for (const key of apiKeys) {
      const isMatch = await bcrypt.compare(apiKey, key.keyHash);

      if (isMatch) {
        matchedKey = key;
        break;
      }
    }

    // 6. No matching key
    if (!matchedKey) {
      return res.status(401).json({
        message: "Invalid API key",
      });
    }

    // 7. Attach verified key to request
    req.apiKey = matchedKey;

    // 8. Continue to the next middleware/route
    next();

  } catch (err) {
    console.error("API key authentication error:", err);

    return res.status(500).json({
        message: "Internal server error",
    });
  }
};

module.exports = authenticateApiKey;
