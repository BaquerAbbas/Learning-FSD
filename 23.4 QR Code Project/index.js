/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/

import inquirer from "inquirer";
import * as qr from 'qr-image';
import * as fs from 'fs';
var userURL;

inquirer.prompt([
    {
        name: 'URL',
        type: 'input',
        message: "Enter a URL:",
    }
]).then(function (url) {

    userURL = url.URL;
    var urlqr = qr.image(userURL);
    urlqr.pipe(fs.createWriteStream('URL_QR.png'));
    strInput();
})

function strInput() {
  fs.writeFile('userInput.txt', userURL, (err) => {
  if (err) throw err;
  console.log('The file has been saved!');
});
}