const fs = require('fs') //module name

console.log('Starting file reading');

fs.readFile('greetings.txt', 'utf-8', (err, data) => { //to read the greetings file
      if (err){
        console.error('Error reading the file', err)
      }
      console.log('File content loaded', data);

      fs.writeFile('output.txt', 'utf-8', (err, data) => {
        if (err) {
            console.log('Error writing the content', err)
        }
        console.log('Content written successfully in output.txt');
      });
}) ;