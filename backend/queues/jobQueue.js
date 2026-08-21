//Create a queue called queuepilot-jobs and use the Redis server running at localhost:6379

const { Queue } = require("bullmq");

const jobQueue = new Queue("queuepilot-jobs", {
    connection: {
        host: "localhost",
        port: 6379, 
    },
});

module.exports = jobQueue;