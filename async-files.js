const fs = require("fs");

// Mission 1
fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) return console.error(err);
    console.log(data);
});

