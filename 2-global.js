// globals  - NO WINDOW !!!

//  __dirname - path to the current directory 
// __filename - file name 
// require - function to use modules (CommonJS)
// module  - info about the current module(file)
// process  - info abbout the env where the project is being executed


console.log(__dirname)

setInterval( () => {
    console.log('Hello world')
}, 1000)