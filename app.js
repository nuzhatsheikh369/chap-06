// (ASSIGMENT 06)
document.writeln(`<h3>Chapter 6 Assignment</h3>`);
// Problem 1
document.writeln(`<h3>Problem 1</h3>`);
document.writeln(`Result<br>`);
let a = 10;
let inc = ++a;
let prein = ++a;
let dec = --a;
let predec = a--;
let laspre = a--;

document.writeln(`The value of a is: ${a} <br>`);
document.writeln(`........................ <br><br>`);
document.writeln(`The value of ++a is: ${inc} <br>`);
document.writeln(`Now the value of a is: ${inc} <br><br>`);
document.writeln(`The value of ++a is: ${inc} <br>`);
document.writeln(`Now the value of a is: ${prein} <br><br>`);
document.writeln(`The value of --a is: ${dec} <br>`);
document.writeln(`Now the value of a is: ${dec} <br><br>`);
document.writeln(`The value of a-- is: ${predec} <br>`);
document.writeln(`Now the value of a is: ${laspre} <br><br>`);

// Problem 2
document.writeln(`<h3>Problem 2</h3>`);
let aa = 2;
let bb = 1;
let result = --aa - --bb + ++bb + bb--; 

document.writeln(`a is: ${aa} <br>`);
document.writeln(`b is: ${bb} <br>`);
document.writeln(`result is: ${result} <br><br>`);

// Problem 3
let yourname = prompt(`What is your name? `);
document.writeln(`<h3> Problem 3 </h3>`);
alert(`Welcome to the website, ${yourname}`);
document.writeln(`Welcome to the website, ${yourname}`);

// Problem 4
document.writeln(`<h3> Problem 4 </h3>`);
let table = Number (prompt(`Which Table you want`));
if(table === 0){
    table = 5;
}else{
    table = table;
}
 
document.writeln(`${table} x 1 = ${table*1}<br>`);
document.writeln(`${table} x 2 = ${table*2}<br>`);
document.writeln(`${table} x 3 = ${table*3}<br>`);
document.writeln(`${table} x 4 = ${table*4}<br>`);
document.writeln(`${table} x 5 = ${table*5}<br>`);
document.writeln(`${table} x 6 = ${table*6}<br>`);
document.writeln(`${table} x 7 = ${table*7}<br>`);
document.writeln(`${table} x 8 = ${table*8}<br>`);
document.writeln(`${table} x 9 = ${table*9}<br>`);
document.writeln(`${table} x 10 = ${table*10}<br><br>`);

// Problem 6
document.writeln(`<h1>Problem 6 </h1>`);
let sub1 = prompt(`Write subject 1 name`);
let sub2 = prompt(`Write subject 2 name`);
let sub3 = prompt(`Write subject 3 name`);
let total = 100;
let totalmark = total*3;


let sub1mark = Number (prompt(`Write subject 1 marks`));
let sub2mark = Number (prompt(`Write subject 2 marks`));
let sub3mark = Number (prompt(`Write subject 3 marks`));

let totalnum = sub1mark + sub2mark + sub3mark;
let percentage = (totalnum/totalmark)*100;

document.writeln(`<h5>Subject Total Marks Obtained Marks Percentage</h5><br>`);
document.writeln(`${sub1} ${total} ${sub1mark} ${sub1mark}% <br>`);
document.writeln(`${sub2} ${total} ${sub2mark} ${sub2mark}% <br>`);
document.writeln(`${sub3} ${total} ${sub3mark} ${sub3mark}% <br>`);

document.writeln(`${totalmark} ${totalnum} ${percentage}%`);