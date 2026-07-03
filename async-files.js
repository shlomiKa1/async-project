const fs = require("fs");
const fsPromises = require("fs").promises;

// Mission 1
function mission1(filename) {
  fs.readFile(filename, "utf8", (err, data) => {
    if (err)
      return console.error(`Error with reading file '${filename}':`, err);
    console.log(`Detail at file '${filename}':\n`, data);
  });
}

// Mission 2
function mission2(filename, data) {
  fs.writeFile(filename, data, (err) => {
    if (err) return console.error(`Error to write at file ${filname}:`, err);
    console.log(`File ${filename} wrote successfully`);
  });
}

// Mission 3
function mission3() {
  inputFile = "input.txt";
  outputFile = "output-upper.txt";

  fs.readFile(inputFile, "utf-8", (err, data) => {
    if (err)
      return console.error(
        `Error: Failed to reading file '${inputFile}': `,
        err,
      );

    const dataUpper = data.toUpperCase();

    return fs.writeFile(outputFile, dataUpper, (err) => {
      if (err)
        return console.error(
          `Error: Failed write to file '${outputFile}': `,
          err,
        );

      console.log("All finish successfully");
    });
  });
}

// Mission 4
async function mission4(filename) {
  try {
    const data = await fsPromises.readFile(filename, "utf-8");
    console.log(`I read with Promise: ${data}`);
  } catch (err) {
    console.error(`Error: ${err}`);
  }
}

// Mission 5
function mission5(inputFile, outputFile) {
  fsPromises
    .readFile(inputFile, "utf-8")
    .then((data) => {
      return fsPromises.writeFile(outputFile, data.toUpperCase(), "utf-8");
    })
    .then(() => console.log("All finish successfully"))
    .catch((err) => console.error(`Error: ${err}`));
}
// function mission5(inputFile, outputFile) {
//     try {
//         const dataRead = await fsPromises.readFile(inputFile, "utf-8");
//         const data = await fsPromises.writeFile(outputFile, dataRead.toUpperCase(), "utf-8");
//         console.log("All finish successfully");
//     } catch (err) {
//         console.error(`Error: ${err}`);
//     }
// }

// Bonus
function readPromiseAll(inputfile, outputFile) {
  Promise.all([
    fsPromises.readFile(inputfile, "utf-8"),
    fsPromises.readFile(outputFile, "utf-8"),
  ])
    .then((results) => {
      results.forEach((data) => {
        console.log(`Length of file '${inputfile}': ${data.length}`);
      });
      return;
    })
    .catch((err) => console.error(`Error: ${err}`));
}

/* Activation functions: */
// mission1("input.txt");
// mission2("output.txt", "נכתב בהצלחה על ידי Node.js!");
// mission3();
// mission4("input.txt");
// mission5("input.txt", "output-upper.txt");
// readPromiseAll("input.txt", "output.txt");

/**
 * 1. fs.readFile מקבל callback, Promise לא מקבל הוא אבל משתמשים ב- then/catch.
 * 2. כי יש פה חוסר ביכולת להשטח ב callback, כלומר אם נרצה להוסיף אז נצטרך לעשות קינון נוסף כי CALLBACK לא מחזירה ערך.
 * 3. then/catch קל לדבג את המתודה, יותר קריא וגם אפשרי לתפוס דברים.
 * 4. ה then לא יהיה תקוע, כלומר הוא ישאר באותו then שהוא היה.
 */
