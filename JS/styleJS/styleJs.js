"use stric"

//Загрузка страницы
let windowHeight = window.innerHeight;
let windowWidth = window.innerWidth;

const animationLoad = document.querySelector(".animationLoad");
const animationIcon = document.querySelector(".animationIcon");
animationLoad.style = "z-index: 99; display:flex;"
let data_body = document.querySelector(".data-body");


window.addEventListener("load", function() {
    let animationIcon = document.querySelector(".animationIcon");

    animationIcon.style.width = "150px";
    animationIcon.style.height = "150px";
    animationIcon.style.transition = "width 1.5s, height 1.5s";

    setTimeout(function() {
        animationIcon.style.width = "200px";
        animationIcon.style.height = "200px";
    }, 100);

    setTimeout(function() {
        animationLoad.style.display = "none";
        data_body.style.display = "block";
    }, 1600);
});

animationLoad.style.width = `${windowWidth}px`;
animationLoad.style.height = `${windowHeight}px`;

 

let data_product = document.querySelector(".data-product");
let bodyPageData = document.querySelector(".bodyPageData");
let dataCalendar = document.querySelector(".dataCalendar");


// const caseElem = document.querySelectorAll(".case");
// caseElem.forEach((elem) =>{
// 	const random = Math.floor(Math.random() * 4);

// 	if (random === 1) {
// 		elem.style.background = "green";
// 		elem.style.color = "#fff";
// 	} else if (random === 2) {
// 		elem.style.background = "orange";
// 		elem.style.color = "#000";
// 	} else if (random === 3) {
// 		elem.style.background = "black";
// 		elem.style.color = "#fff";
// 	} if (random === 0) {
// 		elem.style.background = "blue";
// 		elem.style.color = "#fff";
// 	}
// })


data_product.style.height = windowHeight-10 + "px";

data_body.style.height = windowHeight-10 + "px";

//Сворачивание елемента что сегодня
const dataThisDate = document.querySelector(".dataThisDate");
const svgElem = document.querySelector(".GfYBMd");
const bekThisDate = document.querySelector(".bekThisDate");

function closeThisDate() {
    dataThisDate.style.width = "0px";
    let children = dataThisDate.children;
    for (let i = 0; i < children.length; i++) {
        children[i].style.display = "none";
    }

    setTimeout(() => {
        dataThisDate.style.display = "none";
        bekThisDate.style.display = "flex";
    }, 500);
}


function bekThDt() {
	dataThisDate.style.display = "block";
	dataThisDate.style.width = 50 + "%";
	bekThisDate.style.display = "none";

	let children = dataThisDate.children;
    for (let i = 0; i < children.length; i++) {
    	if (i === 0) {
    		children[i].style.display = "flex";
    		continue;
    	}
        children[i].style.display = "block";
    }
}
svgElem.onclick = () =>{
	closeThisDate();
}
bekThisDate.onclick = () =>{
	bekThDt();
} 

const ruleUsed = document.querySelector(".ruleUsed");
ruleUsed.addEventListener("click", (event) => {
    event.preventDefault();
});

const typeTask = document.querySelector(".typeTask__choice");
const typesvg = document.querySelector(".svg");
typeTask.onclick = (e) => {
    e.stopPropagation(); // Остановим всплытие, чтобы не закрывалось тут же
    const elem = document.querySelector(".typeTask__elem");
    const arrow = document.querySelector(".typeTask__svg");

    const isVisible = elem.style.display === "block";
    elem.style.display = isVisible ? "none" : "block";
    arrow.style.transform = isVisible ? "rotate(0deg)" : "rotate(90deg)";
};

// Один глобальный обработчик, добавляется один раз
document.addEventListener("click", (e) => {
    const elem = document.querySelector(".typeTask__elem");
    const arrow = document.querySelector(".typeTask__svg");
    const typeTaskContainer = document.querySelector(".typeTask__choice");

    if (!typeTaskContainer.contains(e.target)) {
        elem.style.display = "none";
        arrow.style.transform = "rotate(0deg)";
    }
});

function styleOutFilter(active, content) {
    document.querySelector(".thisDate__importantBody > img").src = "SVG/star-regular.svg";
    document.querySelector(".thisDate__timeBody > img").src = "SVG/time.png";
    document.querySelector(".thisDate__activeBody").innerHTML = `⏰
                                        Активное`;

    document.querySelector(`.${active}`).innerHTML = content;
}

const typeElem = Array.from(document.querySelectorAll(".elem"));

for (let i = 0; i < typeElem.length; i++) {
	typeElem[i].onclick = () =>{
		document.querySelector(".typeTask__txt").innerText = typeElem[i].textContent;
        document.querySelector(".typeTask__elem").style.display= "none";

        document.querySelector(".typeTask__svg").style.transform = "rotate(0deg)";
	}
}

// console.log([String(8 / 4).split(".")].length, String(8 / 4).split("."), String(8 / 5))
function elementStyleW(element, value) {
    element.style.width = value + "%";
}
function getprocent(num1, num2) {
    return num1 * 100 / num2;
}
function newTextCont(elem, text) {
    elem.textContent = text;
}