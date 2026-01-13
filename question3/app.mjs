import { readFileSync, unlinkSync } from "fs";
import { appendFile } from "fs/promises";
import os from "os";
console.log(os.freemem())
console.log(os.totalmem())

appendFile("./Readme.md","This is second line")

const reading = readFileSync("./Readme.md","utf-8");
console.log(reading);

unlinkSync("./Readme.md")
console.log("deleted");