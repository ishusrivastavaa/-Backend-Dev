const fs = require("fs");
const path = require("path");

// process.argv contains command-line arguments
// Example: node fileManager.js read test.txt
const command = process.argv[2];
const fileName = process.argv[3];
const extra = process.argv[4];

switch (command) {
  case "read":
    fs.readFile(fileName, "utf8", (err, data) => {
      if (err) {
        console.error("Error reading file:", err.message);
        return;
      }
      console.log("File Content:\n", data);
    });
    break;

  case "write":
    fs.writeFile(fileName, extra || "", (err) => {
      if (err) {
        console.error("Error writing file:", err.message);
        return;
      }
      console.log("File written successfully");
    });
    break;

  case "copy":
    const dest = extra;
    fs.copyFile(fileName, dest, (err) => {
      if (err) {
        console.error("Error copying file:", err.message);
        return;
      }
      console.log("File copied successfully");
    });
    break;

  case "delete":
    fs.unlink(fileName, (err) => {
      if (err) {
        console.error("Error deleting file:", err.message);
        return;
      }
      console.log("File deleted successfully");
    });
    break;

  case "list":
    fs.readdir(fileName || ".", (err, files) => {
      if (err) {
        console.error("Error listing directory:", err.message);
        return;
      }
      console.log("Directory Contents:");
      files.forEach(file => console.log(file));
    });
    break;

  default:
    console.log(`
Usage:
node fileManager.js read <file>
node fileManager.js write <file> <content>
node fileManager.js copy <source> <destination>
node fileManager.js delete <file>
node fileManager.js list <directory>
`);
}
