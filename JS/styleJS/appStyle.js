const settingBtn = document.querySelector(".settingsData");
const settingDataContent = document.querySelector(".settingDataContent");
const newTaskCreate = document.querySelector(".newTaskCreate");

const dataDateMain = document.querySelector(".dataDateMain");
const openTask = document.querySelector(".openTask");



settingBtn.addEventListener("click", ()=>{
        newTaskCreate.style.display = "none";
        statisticsBody.style.display = "none";

        dataDateMain.style.display = "none";

        settingDataContent.style.display = "block";
        scaliOfStat()

        // openTask.style.display = "none";

        if (dataThisDate.style.display !== "none") {
            dataThisDate.style.width = "50%";
            settingDataContent.style.width = "100%"
        } else {
            dataThisDate.style.display = "none";
            settingDataContent.style.width = "100%";
            bekThisDate.style.display = "flex";
        }

        if (document.querySelector(".openTask") !== null) {
            document.querySelector(".openTask").remove();
        }

    }
);

const calendarData = document.querySelector(".calendarData");

calendarData.addEventListener("click", ()=>{
    scaliOfStat()
    dataDateMain.style.display = "-webkit-box";
    statisticsBody.style.display = "none";

    newTaskCreate.style.display = "none";

    settingDataContent.style.display = "none";

    // openTask.style.display = "none";

    if (dataThisDate.style.display !== "none") {
        dataThisDate.style.width = "50%";
    } else {
        dataThisDate.style.display = "none";
        bekThisDate.style.display = "flex";
    }
    if (document.querySelector(".openTask") != null) {
            document.querySelector(".openTask").remove();
    }
});

const settingData__close = document.querySelector(".settingData__close").onclick = ()=>{
    settingDataContent.style.display = "none";

    newTaskCreate.style.display = "none";
    statisticsBody.style.display = "none";

    dataDateMain.style.display = "-webkit-box";

    // openTask.style.display = "none";

     if (dataThisDate.style.display !== "none") {
        dataThisDate.style.width = "50%";
    } else {
        dataThisDate.style.display = "none";
        bekThisDate.style.display = "flex";
    }

    if (document.querySelector(".openTask") !== null) {
            document.querySelector(".openTask").remove();
    }
}

const statisticsData__close = document.querySelector(".statisticsData__close");
const statisticsBody = document.querySelector(".statisticsBody");
const statisticsData = document.querySelector(".statisticsData");

statisticsData__close.addEventListener("click", ()=>{
    statisticsBody.style.display = "none";

    dataDateMain.style.display = "-webkit-box";
})

statisticsData.addEventListener("click", ()=>{
    document.querySelector("#chartContainer").innerHTML = "";
    scaliOfStat()
    statisticsBody.style.display = "block";

    settingDataContent.style.display = "none";
    
    dataDateMain.style.display = "none";
    settingDataContent.style.display = "none";

    if (document.querySelector(".openTask") !== null) {
            document.querySelector(".openTask").remove();
    }

    statistic();
});

const newTask__btn = document.querySelector(".newTask__btn");

newTask__btn.addEventListener("click", function(){
    scaliOfStat()
    statisticsBody.style.display = "none";

    settingDataContent.style.display = "none";

    newTaskCreate.style.display = "block";

    dataDateMain.style.display = "none";

    // openTask.style.display = "none";

     if (dataThisDate.style.display !== "none"){
        dataThisDate.style.width = "50%";
    } else {
        dataThisDate.style.display = "none";
        bekThisDate.style.display = "flex";
    }

    if (document.querySelector(".openTask") !== null) {
            document.querySelector(".openTask").remove();
    }

    document.querySelector(".typeTask__txt").textContent = "Выбирите тип";
    document.querySelector(".inpDataTask").value = "";
    document.querySelector(".textTaskData").value = "";
    document.querySelector(".inpTimeData").value = "";
});

const newTaskCreate__close = document.querySelector(".newTaskCreate__close").onclick = () => {
    settingDataContent.style.display = "none";

    newTaskCreate.style.display = "none";

    dataDateMain.style.display = "-webkit-box";
}

const today = new Date().toISOString().split('T')[0];
document.querySelector('.inpDataTask').setAttribute('min', today);

const currentTime = new Date().toTimeString().slice(0, 5);
document.querySelector('.inpTimeData').setAttribute('min', currentTime);


const itemThisDate = document.querySelector(".itemThisDate");
itemThisDate.addEventListener("click", ()=>{
    document.querySelector(".thisDateContainer").style.transform = "translateX(0%)";
    document.querySelector(".findOfDate").style.transform = "translateX(100%)";
    document.querySelector(".allCalendar").style.transform = "translateX(100%)";

    document.querySelector(".activeMenuit").classList.remove("activeMenuit");

    itemThisDate.classList.add("activeMenuit");
});

const itemFindOfDate = document.querySelector(".itemFindOfDate");
itemFindOfDate.addEventListener("click", ()=>{
    document.querySelector(".thisDateContainer").style.transform = "translateX(100%)";
    document.querySelector(".findOfDate").style.transform = "translateX(0%)";
    document.querySelector(".allCalendar").style.transform = "translateX(100%)";
    
    document.querySelector(".activeMenuit").classList.remove("activeMenuit");

    itemFindOfDate.classList.add("activeMenuit");
});

const itemAllCalendar = document.querySelector(".itemAllCalendar");
itemAllCalendar.addEventListener("click", ()=>{
    document.querySelector(".thisDateContainer").style.transform = "translateX(100%)";
    document.querySelector(".findOfDate").style.transform = "translateX(100%)";
    document.querySelector(".allCalendar").style.transform = "translateX(0%)";

    document.querySelector(".activeMenuit").classList.remove("activeMenuit");

    itemAllCalendar.classList.add("activeMenuit");
});