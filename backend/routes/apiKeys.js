const express = require("express");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");

const prisma = require("../config/prisma");
const authenticateUser = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authenticateUser, async (req, res) => {
  try {
    const { name } = req.body;
    const userId = req.user.userId;

    if(!name){
        return res.status(400).json({
            message: "API Key name is required",
        });
    }

    //Generate API Key
    const rawKey = crypto.randomBytes(32).toString("hex");
    const APIKey = `qp_live_${rawKey}`;

    //Hash API key before storing
    const keyHash = await bcrypt.hash(APIKey, 10);

    //Stored hashed key
    const apiKey = await prisma.apiKey.create({
      data:{
        name,
        keyHash,
        userId,
      },
    });

    return res.status(201).json({
        message: "API key generated successfully",
        APIKey,
    });

  } catch (error) {
    console.error("API key generation error:", error);

    return res.status(500).json({
        message: "Internal server error",
    });
  }
});

module.exports = router;
