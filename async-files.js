const fs = require("fs");

// Mission 1
function mission1(filename) {
  fs.readFile(filename, "utf8", (err, data) => {
    if (err)
      return console.error(`Error with reading file '${filename}':`, err);
    console.log(`Detail at file '${filename}':\n`, data);
  });
}
mission1("input.txt");

// Mission 2
function mission2(filename, data) {
  fs.writeFile(filename, data, (err) => {
    if (err) return console.err(`Error to write at file ${filname}:`, err);
    console.log(`File ${filename} wrote successfully`);
  });
}
mission2("output.txt", "נכתב בהצלחה על ידי Node.js!");