const fs = require("fs");
const path = require("path");

const sourceDir = process.argv[2];
const targetDir = process.argv[3];

if (!sourceDir || !targetDir) {
  console.log("Usage: node syncDirs.js <sourceDir> <targetDir>");
  process.exit(1);
}

fs.readdir(sourceDir, (err, sourceFiles) => {
  if (err) {
    console.error("Error reading source directory:", err.message);
    return;
  }

  fs.readdir(targetDir, (err, targetFiles) => {
    if (err) {
      console.error("Error reading target directory:", err.message);
      return;
    }

    sourceFiles.forEach(file => {
      if (!targetFiles.includes(file)) {
        const srcPath = path.join(sourceDir, file);
        const destPath = path.join(targetDir, file);

        fs.copyFile(srcPath, destPath, (err) => {
          if (err) { 
            console.error(`Error copying ${file}:`, err.message);
            return;
          }
          console.log(`Synced: ${file}`);
        });
      }
    });
  });
});
