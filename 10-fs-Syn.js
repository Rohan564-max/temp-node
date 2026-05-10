const { readFileSync , writeFileSync } = require('fs')

const first = readFileSync('./content/first.txt','utf8')
const second = readFileSync('./content/second.txt','utf8')

console.log( first, second )

// to have to file combined 
writeFileSync(
    './content/result-sync.txt', 
    `here is the result : ${first} , ${second}` ,
    { flag: 'a' }
) 

// the syn FS works like a callback function means like in js we addEventListener when a button is clicked  

