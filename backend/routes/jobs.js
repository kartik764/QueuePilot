const express = require("express");
const router = express.Router();

const authenticateApiKey = require("../middleware/apiKeyMiddleware");
const jobQueue = require("../queues/jobQueue");
const prisma = require("../config/prisma");

router.post("/", authenticateApiKey, async (req, res) => {
  const { type, payload } = req.body;

  if (!type || !payload) {
    return res.status(400).json({
      message: "Missing type or payload",
    });
  }

  const job = await jobQueue.add(type, payload);

  const dbJob = await prisma.job.create({
    data:{
      queueJobId: job.id,
      type,
      payload,
      userId: req.apiKey.userId,
    },
  });

  console.log("Job Added:", {
    jobId: job.id,
    type,
    payload,
  });

  return res.status(202).json({
    message: "Job accepted",
    jobId: job.id,
    status: "queued",
  });
});

router.get("/:jobId", authenticateApiKey, async (req, res) => {
  const { jobId } = req.params;

  const dbJob = await prisma.job.findUnique({
    where:{
      queueJobId: jobId,
    },
  });

  const job = await jobQueue.getJob(jobId);

  if (!job) {
    return res.status(404).json({
      message: "Job not found",
    });
  }

  if(dbJob.userId !== req.apiKey.userId){
    return res.status(403).json({
      message: "You dont have access to this job",
    });
  }

  const status = await job.getState();

  return res.status(200).json({
    jobId: job.id,
    status,
  });
});

module.exports = router;
