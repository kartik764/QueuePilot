const { Worker } = require("bullmq");

const worker = new Worker(
  "queuepilot-jobs",
  async (job) => {
    console.log("Processing job:", job.id);
    console.log("Job data:", job.data);

    await new Promise((resolve) => setTimeout(resolve, 5000));

    console.log("Background work finished!");
  },
  {
    connection: {
      host: "localhost",
      port: 6379,
    },
  },
);

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed successfully`);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed with error:`, err.message);
});

console.log("QueuePilot job worker is running and listening for jobs...");
