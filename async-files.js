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
