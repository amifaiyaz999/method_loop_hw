let user_name = `kamrul_Islam_shikkhok`;

for(let i = 0; i< 10; i++){
    document.writeln(user_name, i);
    document.writeln(`<br>`);
};

let x = 0;
while(x<10){
    document.writeln(`scholars`,x);
    document.writeln(`<br>`);
    x++
}
let my_str =`i love diddy`;
document.writeln(my_str.toUpperCase());
document.writeln(`<br>`);
document.writeln(my_str.toLowerCase());
document.writeln(`<br>`);
document.writeln(my_str.startsWith(``));

document.getElementById(`p1`).innerHTML = Math.floor(Math.random()*100)