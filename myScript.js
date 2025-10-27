function mouseOver() {
    document.getElementById("button").style.color = "black";
}
function mouseOut() {
    document.getElementById("button").style.color = "white";
}

sessionStorage.setItem("name", "Dea Arifi");
document.getElementById("demo").innerHTML = sessionStorage.getItem("name");
