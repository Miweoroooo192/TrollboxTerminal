const readline = require('node:readline');
const he = require("he")
const io = require("socket.io-client");
const socket = io("https://www.windows93.net:8088", {
	forceNew: true,
	transportOptions: {
		polling: {
			extraHeaders: {
				"Accept": "*/*",
				"Accept-Encoding": "identity",
				"Accept-Language": "*",
				"Cache-Control": "no-cache",
				"Connection": "keep-alive",
				"Cookie": "",
				"Host": "www.windows93.net",
				"Origin": "http://www.windows93.net",
				"Pragma": "no-cache",
				"Referer": 'http://www.windows93.net/trollbox/index.php',
				"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/83.0.4103.61 Safari/537.36"
			}
		}
	}
});

        
function barbie() {
rl.setPrompt('');
rl.prompt()
function rlsend(input) { 
    try {
        socket.send(input);  
    } catch (error) {
        console.error('Error:', error.message);
    }
}
rl.on('line', (input) => {
        rlsend(input.trim()); 
        rl.prompt();
    });
socket.on("message", function(data){
    var myDate = new Date( data.date);
    console.log(data.date + `(${myDate.toLocaleString()})` +" | " + he.decode(data.nick) + ": " + he.decode(data.msg))
})}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
rl.question("Put name and color and make sure its separated by a space: ", names => {
    let lname = names.split(" ")
    console.log(typeof(lname))
    socket.emit("user joined", lname[0], lname[1], "", "");
    barbie()
    
});
