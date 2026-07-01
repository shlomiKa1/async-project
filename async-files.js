const fs = require("fs");

// Mission 1
fs.readFile("input.txt", "utf8", (err, data) => {
  if (err) return console.error("Error with reading file:", err);
  console.log("Detail file:");
  console.log(data);
});
