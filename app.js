let box = document.getElementById("me")
let x = 0
let  y = 0
function left() {
 x -= 20;
    box.style.left = x + "px";
}
function right() {
 x += 20;
    box.style.left = x + "px";
}
function up() {
 y -= 20;
    box.style.top = y + "px";
}
function down() {
 y += 20;
    box.style.top = y + "px";
}


