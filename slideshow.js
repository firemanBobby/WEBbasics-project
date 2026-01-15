var firstSlider = document.getElementsByClassName("slide1__pic");
var x = 0;
firstSlider[x].style.display = "block";
function firstSlide(i) {
    firstSlider[x].style.display = "none";
    x += i;
    if (x >= firstSlider.length) {
        x = 0;
    }
    else if (x < 0) {
        x = firstSlider.length - 1;
    }
    firstSlider[x].style.display = "block";
    let title = firstSlider[x].getAttribute("alt")
    document.getElementById("slide1").innerHTML = title;
};

var secondSlider = document.getElementsByClassName("slide2__pic");
var y = 0;
secondSlider[y].style.display = "block";
function secondSlide(i) {
    secondSlider[y].style.display = "none";
    y += i;
    if (y >= secondSlider.length) {
        y = 0;
    }
    else if (y < 0) {
        y = secondSlider.length - 1;
    }
    secondSlider[y].style.display = "block";
    let title = secondSlider[y].getAttribute("alt")
    document.getElementById("slide2").innerHTML = title;
};

