if (!localStorage.getItem("settingKalendar")) {
    localStorage.setItem("settingKalendar", JSON.stringify({"theme": "day", "output": "standart", "avatar" : ""}));
}
if (!localStorage.getItem("contentKalendar")) {
	localStorage.setItem("contentKalendar", JSON.stringify([]));
}
let arrayTasks =  JSON.parse(localStorage.getItem("contentKalendar"));

const dateStat = document.querySelector(".date1");
const dateEnd = document.querySelector(".date2");

let a = dateThisMonth(new Date());
console.log(a)
let startDate = new Date(a[0]);
let endDate = new Date(a[1]);

const nextWeek = document.querySelector(".thisDate__icon2");
const backWeek = document.querySelector(".thisDate__icon1");


nextWeek.addEventListener("click", () => {
	const daysElements = document.querySelectorAll(".dayDate");
    startDate.setDate(startDate.getDate() + 7);
    endDate.setDate(endDate.getDate() + 7);

    const startFormatted = formatDate(startDate);
    const endFormatted = formatDate(endDate);

    document.querySelector(".date1").innerHTML = startFormatted;
    document.querySelector(".date2").innerText = endFormatted;

    const tempDate = new Date(startDate);
    daysElements.forEach((dayElement) => {
        tempDate.setDate(tempDate.getDate() + 1);

        dayElement.textContent = tempDate.getDate();

        const dateStr = `${tempDate.getDate()}-${tempDate.getMonth() + 1}-${tempDate.getFullYear()}`;

        const parentEl = dayElement.parentElement.parentElement;

        parentEl.querySelector(".dataDate").setAttribute("date", dateStr);
    });

    const caseData = document.querySelectorAll(".case");
	caseData.forEach((elem)=>{
		elem.remove();
	});

	const notContent = document.querySelectorAll(".notContent");
	if (notContent.length > 0){
		notContent.forEach((elem)=>{
			elem.remove();
		});
	}
    setTask(startDate, endDate);
    setToDay(new Date().getDate() + "/" + (new Date().getMonth() + 1) + "/" + new Date().getFullYear());

});

backWeek.addEventListener("click", () => {
	const daysElements = document.querySelectorAll(".dayDate");
    

    startDate.setDate(startDate.getDate() - 7);
    endDate.setDate(endDate.getDate() - 7);

    const startFormatted = formatDate(startDate);
    const endFormatted = formatDate(endDate);


    document.querySelector(".date1").innerHTML = startFormatted;
    document.querySelector(".date2").innerText = endFormatted;

    const tempDate = new Date(startDate);
    daysElements.forEach((dayElement) => {
        tempDate.setDate(tempDate.getDate() + 1);

        dayElement.textContent = tempDate.getDate(); 
    });

    const caseData = document.querySelectorAll(".case");
	caseData.forEach((elem)=>{
		elem.remove();
	});

	const notContent = document.querySelectorAll(".notContent");
	if (notContent.length > 0){
		notContent.forEach((elem)=>{
			elem.remove();
		});
	}
    setTask(startDate, endDate);
    setToDay(new Date().getDate() + "/" + (new Date().getMonth() + 1) + "/" + new Date().getFullYear());
});

document.addEventListener("DOMContentLoaded", function() {
    let dateStatContent = dateStat.textContent.split(".");
    dateStatContent[0] = document.querySelector(".dayDateStart").textContent;

    let dateEndContent = dateEnd.textContent.split(".");
    dateEndContent[0] = document.querySelector(".dayDateEnd").textContent;

    dateStat.textContent = dateStatContent.join(".");
    dateEnd.textContent = dateEndContent.join(".");

    const startDateStr = document.querySelector(".date1").textContent.split(".").reverse().join("-");

    setTask(startDate, endDate);

    document.querySelector(".date1").innerHTML = a[0];
    document.querySelector(".date2").innerText = a[1];
});

function dateThisMonth(date) {
    const dayNum = date.getDay(); // День недели (0 - воскресенье, 6 - суббота)
    let startMonthNum = date.getMonth();
    let startYear = date.getFullYear();
    let dateStartDay = date.getDate();

    for (let i = dayNum; i > 0; i--) {
        dateStartDay--;
        if (dateStartDay <= 0) {
            startMonthNum--;
            if (startMonthNum < 0) {
                startMonthNum = 11;
                startYear--;
            }
            dateStartDay = new Date(startYear, startMonthNum + 1, 0).getDate();
        }
    }

    let endMonthNum = date.getMonth();
    let endYear = date.getFullYear();
    let endDay = date.getDate();

    for (let i = 7 - dayNum; i > 0; i--) {
        endDay++;
        const daysInMonth = new Date(endYear, endMonthNum + 1, 0).getDate();
        if (endDay > daysInMonth) {
            endDay = 1;
            endMonthNum++;
            if (endMonthNum > 11) {
                endMonthNum = 0;
                endYear++;
            }
        }
    }

    return [formatDate(new Date(startYear, startMonthNum, dateStartDay)), formatDate(new Date(endYear, endMonthNum, endDay))];
}

// Вспомогательная функция для форматирования дат в "YYYY-MM-DD"
function formatDate(date) {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const day = date.getDate().toString().padStart(2, "0");
    return `${year}-${month}-${day}`;
}