const fs = require("fs");
const readline = require("readline");

const logFile = process.argv[2];

if (!logFile) {
  console.log("Usage: node logAnalyzer.js <logfile>");
  process.exit(1);
}

let errorCount = 0;
let warnCount = 0;
let infoCount = 0;

// Create a readable stream
const stream = fs.createReadStream(logFile);

// readline helps read file line-by-line
const rl = readline.createInterface({
  input: stream,
  crlfDelay: Infinity
});

rl.on("line", (line) => {
  if (line.includes("ERROR")) errorCount++;
  else if (line.includes("WARN")) warnCount++;
  else if (line.includes("INFO")) infoCount++;
});

rl.on("close", () => {
  console.log("📊 Log Summary Report");
  console.log("--------------------");
  console.log("Errors :", errorCount);
  console.log("Warnings :", warnCount);
  console.log("Info :", infoCount);
});
