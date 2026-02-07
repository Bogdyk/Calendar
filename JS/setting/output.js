// const outputDefoult = document.querySelector("#outputStandart");
// const outputImportant = document.querySelector("#outputImportant");
// const outputTime = document.querySelector("#outputTime");
// const outputActive = document.querySelector("#outputActive");

const outputImpFilter = document.querySelector(".thisDate__importantBody");
const outputTimeFilter = document.querySelector(".thisDate__timeBody");
const outputActiveFilter = document.querySelector(".thisDate__activeBody");


document.addEventListener("DOMContentLoaded", () => {
    let dayOutput = document.querySelectorAll(".case");
	
    outputDay(dayOutput);
});

function outputDay(dayOutput) {
	if (settingKalendar.output == "standart") {
		dayOutput.forEach((elem)=>{
			elem.style.order = 0;
		})
	} else if(settingKalendar.output == "important"){
		let a = [0, 5, 4, 3, 2, 1]
		// outputImportant.setAttribute("checked", "true");

		dayOutput.forEach((elem)=>{
			elem.style.order = a[elem.children[1].children.length];
		})
	}else if (settingKalendar.output == "time") {
		// outputTime.setAttribute("checked", "true");
	    let a = [];

	    dayOutput.forEach((elem) => {
	        let b = {
	            element: elem,
	            time: elem.children[2].textContent
	        };

	        a.push(b);
	    });

	    a.sort((x, y) => {
	        let [hoursX, minutesX] = x.time.split(":").map(Number);
	        let [hoursY, minutesY] = y.time.split(":").map(Number);

	        let timeX = hoursX * 60 + minutesX;
	        let timeY = hoursY * 60 + minutesY;

	        return timeX - timeY;
	    });

	    for (let i = 0; i < a.length; i++) {
	    	a[i].element.style.order = i + 1;
	    }
	}else if (settingKalendar.output == "active") {
		dayOutput.forEach((elem)=>{
			elem.style.order = 0;
		})

		dayOutput.forEach((elem)=>{
			if (elem.classList.contains("activeTask")) {
				elem.style.order = +elem.style.order + 1;
			}else{
				elem.style.order = +elem.style.order + 2;
			}
		})
	}
}

//Эти скрипты для фильтра в разделе настройки(отключено)
// outputDefoult.addEventListener("click", ()=>{
// 	settingKalendar.output = "standart";
// 	localStorage.setItem("settingKalendar", JSON.stringify(settingKalendar));

// 	outputDay(document.querySelectorAll(".case"));
// });
// outputImportant.addEventListener("click", ()=>{
// 	settingKalendar.output = "important";
// 	localStorage.setItem("settingKalendar", JSON.stringify(settingKalendar));

// 	outputDay(document.querySelectorAll(".case"));
// });
// outputTime.addEventListener("click", ()=>{
// 	settingKalendar.output = "time";
// 	localStorage.setItem("settingKalendar", JSON.stringify(settingKalendar));

// 	outputDay(document.querySelectorAll(".case"));
// });
// outputActive.addEventListener("click", ()=>{
// 	settingKalendar.output = "active";
// 	localStorage.setItem("settingKalendar", JSON.stringify(settingKalendar));

// 	outputDay(document.querySelectorAll(".case"));
// });

outputImpFilter.addEventListener("click", ()=>{
	if (settingKalendar.output !== "important") {
		settingKalendar.output = "important";

		styleOutFilter("thisDate__importantBody", `<img src="SVG/close.svg" alt="#" height="16" width="16">
					                    Важность`);
	} else if(settingKalendar.output == "important"){
		settingKalendar.output = "standart";

		styleOutFilter("thisDate__importantBody", `<img src="SVG/star-regular.svg" alt="#" height="16" width="16">
					                    Важность`);
	}

	outputDay(document.querySelectorAll(".case"));
});
outputTimeFilter.addEventListener("click", ()=>{
	if (settingKalendar.output !== "time") {
		settingKalendar.output = "time";

		styleOutFilter("thisDate__timeBody", `<img src="SVG/close.svg" alt="#" height="16" width="16">
					                    Время`);
	} else if(settingKalendar.output == "time"){
		settingKalendar.output = "standart";

		styleOutFilter("thisDate__timeBody", `<img src="SVG/time.png" alt="#" height="16" width="16">
					                    Время`);
	}

	outputDay(document.querySelectorAll(".case"));
});
outputActiveFilter.addEventListener("click", ()=>{
	if (settingKalendar.output !== "active") {
		settingKalendar.output = "active";

		styleOutFilter("thisDate__activeBody", `<img src="SVG/close.svg" alt="#" height="16" width="16">
					                    Активное`);
	} else if(settingKalendar.output == "active"){
		settingKalendar.output = "standart";

		styleOutFilter("thisDate__activeBody", `⏰
					                    Активное`);
	}

	outputDay(document.querySelectorAll(".case"));
});