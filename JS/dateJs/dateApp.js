const thisDate = document.querySelector(".thisDateDataContent");
const arrayDay = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
const arrayMonth = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
let nameDate = "";

function timeToday() {
    const date = new Date();
    let dateData = "";
    dateData += date.getDate() + "-" + (date.getMonth() + 1) + "-"
     + date.getFullYear()
     +`  ${arrayDay[date.getDay()]}  ${arrayMonth[date.getMonth()]}`
     + `  ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
    thisDate.innerText = dateData;

    nameDate = arrayDay[date.getDay()];
}

setInterval(() => {
    timeToday();
}, 1000);

timeToday();
setTimeout(()=>{
    if (nameDate == "Воскресенье") {
        document.querySelector(".thisDate__icon1").click();
    }
}, 100);

function setCalendarDate(date) {
    const arrColum = document.querySelectorAll(".numDay");

    let item_day = date.getDate();
    let year_Month = date.getFullYear() + "-" + (+(date.getMonth()) + 1);

    let nameOneDay = new Date(`${year_Month}-1`).getDay() - 1;

    let numColum = 1;
    for (var i = nameOneDay; i < arrColum.length; i++) {
        if (new Date(`${year_Month}-${numColum}`) != "Invalid Date") {
            arrColum[i].innerText = `${numColum}`;
            numColum++;

            if (`${year_Month}-${numColum}` == `${year_Month}-${item_day + 1}`) {
                arrColum[i].classList.add("active")
            }
        }
    }
}
setCalendarDate(new Date())