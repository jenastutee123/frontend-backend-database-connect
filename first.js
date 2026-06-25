const fs = require("fs");

console.log("kg coding is the best");

fs.writeFile("output.txt", "file writing", (err) => {
    if (err) console.log("error occured");
    else console.log("file written successfully");
});
