// Вычисляем дни
const dayMonth = document.querySelectorAll(".dayDate");
const dayName = new Date().getDay();
let taskClassData = new Map();

let typeTaskFilter = "all";

function dayMonthFun() {
    dayMonth.forEach((elem) => {
        elem.classList.remove("active");
    });

    const arrayNameDay = [1, 2, 3, 4, 5, 6, 0]; // Массив дней недели (Понедельник начинается с 1)

    let currentDay = arrayNameDay.indexOf(dayName);
    let currentDayActiv = dayMonth[currentDay];
    
    // Проверка на случай, если сегодня воскресенье
    if (dayName == 0) {
        dayMonth[dayMonth.length - 1].classList.add("active");
        return;
    }
    currentDayActiv.classList.add("active");
}
dayMonthFun();

const abc = localStorage.getItem("arrayTasks");

function setTask(startDate, endDate) {
    var filteredTasks = arrayTasks.filter(task => {
        const taskDate = new Date(task.dateDate.replace(/(\d+)\/(\d+)\/(\d+)/, '$3-$2-$1'));
        return taskDate >= startDate && taskDate <= endDate;
    });

    console.log(filteredTasks, "filterTask");

    for (const elem of filteredTasks) {
        const day = document.querySelectorAll(".dataDate");
        const task = new Task(elem, arrayTasks);
        if (!taskClassData.has(task.id)) {
		    taskClassData.set(task.id, task);
		}



        function parseDate(input) {
            const parts = input.split('/');
            return new Date(parts[2], parts[1] - 1, parts[0]);
        }

        function getDayName(dayIndex) {
            const daysOfWeek = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
            if (dayIndex >= 0 && dayIndex < daysOfWeek.length) {
                return daysOfWeek[dayIndex];
            }
            return false;
        }

        const dateObject = parseDate(elem.dateDate);
        const dayOfWeekIndex = dateObject.getDay();
        const dayOfWeekName = getDayName(dayOfWeekIndex);

        // console.log(`Дата ${elem.dateDate} будет ${dayOfWeekName}`, dayOfWeekIndex);
        task.create();
        task.taskClassType(new Date());

        if (dayOfWeekIndex !== 0) {
            task.taskAppend(day[dayOfWeekIndex - 1]);
        } else {
            task.taskAppend(day[day.length - 1]);
        }
    }
    kalendarIndexTask();
    outputDay(document.querySelectorAll(".case"));
    getFindDate();

    if (typeTaskFilter == "task") {
        filterElem(thisDate__task, allTask);
        setToDay(new Date().getDate() + "/" + (new Date().getMonth() + 1) + "/" + new Date().getFullYear());
    } else if(typeTaskFilter == "note"){
        filterElem(thisDate__note, allTask);
        setToDay(new Date().getDate() + "/" + (new Date().getMonth() + 1) + "/" + new Date().getFullYear());
    }
}

function setToDay(toDate) {
    const filteredTasks = arrayTasks.filter(task => {
    	// console.log(task.dateDate, toDate);
    	return task.dateDate == toDate;
    });

    console.log("filteredTasks:", filteredTasks, "arrayTasks", arrayTasks)
    if (filteredTasks.length === 0) {
        document.querySelector(".myMeble__dataContent").innerHTML = "<span class='notContent'>Ничего нет!</span>";
        document.querySelector(".myTask__dataContent").innerHTML = "<span class='notContent'>Ничего нет!</span>";
        return;
    }

    filteredTasks.forEach((elem) => {
        const task = new Task(elem, arrayTasks);
        if (!taskClassData.has(task.id)) {
		    taskClassData.set(task.id, task);
		}


        task.create();
        task.taskClassType(new Date());

        if (!elem.type) {
            task.taskAppend(document.querySelector(".myMeble__dataContent"));
        } else {
            task.taskAppend(document.querySelector(".myTask__dataContent"));
        }
    });

    if (document.querySelector(".myMeble__dataContent").textContent.trim() === "") {
        document.querySelector(".myMeble__dataContent").innerHTML = "<span class='notContent theme-colorDark'>Ничего нет!</span>";
    }
    if (document.querySelector(".myTask__dataContent").textContent.trim() === "") {
        document.querySelector(".myTask__dataContent").innerHTML = "<span class='notContent'>Ничего нет!</span>";
    }
}

setToDay(new Date().getDate() + "/" + (new Date().getMonth() + 1) + "/" + new Date().getFullYear());

const findOfDateBtn = document.querySelector(".filterBtn");
findOfDateBtn.addEventListener("click", getFindDate);

function getFindDate(){
    const start = document.querySelector(".findOfDate__startDate > input").value;
    const end = document.querySelector(".findOfDate__endDate > input").value;

    if (document.querySelector("#darkTheme")) {
        document.querySelector(".findOfDate__startDate").style.color = "#bbb";
        document.querySelector(".findOfDate__endDate").style.color = "#bbb"; 
    } else {
        document.querySelector(".findOfDate__startDate").style.color = "#555";
        document.querySelector(".findOfDate__endDate").style.color = "#555"; 
    }

    if (!start && !end) {
        document.querySelector(".findOfDate__startDate").style.color = "red";
        document.querySelector(".findOfDate__endDate").style.color = "red";

        return;
    }

    document.querySelector(".findOfDate__container").innerHTML = `<span class="theme-colorDark">Результаты поиска:</span>`

    findOfDate(new Date(start), new Date(end), document.querySelector(".findOfDate__container"));
}
function findOfDate(start, end, conteiner) {
    var filteredTasks = arrayTasks.filter(task => {
        const taskDate = new Date(task.dateDate.replace(/(\d+)\/(\d+)\/(\d+)/, '$3-$2-$1'));
        if (start == "Invalid Date") {
            return taskDate <= end;
        } else if (end == "Invalid Date") {
            return taskDate >= start;
        }
        return taskDate >= start && taskDate <= end;
    });

    if (filteredTasks.length) {
        filteredTasks.forEach((objectTask)=>{
            let task = new Task(objectTask);

            task.create();
            task.taskClassType(new Date());
            task.taskAppend(conteiner) 
        });
    } else {
        document.querySelector(".findOfDate__container").innerHTML = `<span class="theme-colorDark">Результаты поиска:</span>
        <div class="theme-colorDark notContent">Ничего нет</div>
        `
    }
}

function newIdForTask(){
	for (var i = 0; i < arrayTasks.length; i++) {
		arrayTasks[i].id = i;
	}

	document.querySelectorAll(".case").forEach((elem)=>{
		elem.remove();
	});

	if (document.querySelectorAll(".notContent").length > 0){
		document.querySelectorAll(".notContent").forEach((elem)=>{
			elem.remove();
		});
	}
	setTask(startDate, endDate);
	setToDay(new Date().getDate() + "/" + (new Date().getMonth() + 1) + "/" + new Date().getFullYear());
}


const thisDate__task = document.querySelector(".thisDate__task");
const thisDate__note = document.querySelector(".thisDate__note");
allTask = document.querySelectorAll(".caseData");
allNote = document.querySelectorAll(".meble");
const iconTask = "SVG/list_tasks_to_do_notes_clipboard_icon_188622.svg";
const iconNote = "SVG/notebook-with-text-stroke-symbol-for-interface-tool_icon-icons.com_57788.svg";
const iconGalca = "SVG/galochkaElem.svg";

thisDate__task.addEventListener("click", function() {
    filterElem(this, allTask);

    typeTaskFilter = "task";
    console.log(this, allTask)
});

thisDate__note.addEventListener("click", function() {
    filterElem(this, allNote);

    typeTaskFilter = "note";

    console.log(this, allNote)

});

function filterElem(elem, str) {
    let imgSvg = elem.querySelector('img');
    let allElem;
    allTask = document.querySelectorAll(".caseData");
    allNote = document.querySelectorAll(".meble");
    let imgSvgTask = thisDate__task.querySelector('img');
    let imgSvgNote = thisDate__note.querySelector('img');

    if (thisDate__task === elem) {
        allElem = document.querySelectorAll(".meble");
        allElem = Array.from(allElem);
        imgSvg.src = imgSvg.src.includes(iconTask) ? iconGalca : iconTask;
    } else if (thisDate__note === elem) {
        allElem = document.querySelectorAll(".caseData");
        allElem = Array.from(allElem);

        imgSvg.src = imgSvg.src.includes(iconNote) ? iconGalca : iconNote;
    }
    if (imgSvgTask.src.includes(iconTask) && imgSvgNote.src.includes(iconNote)) {
    	allNote.forEach(elem => elem.style.display = "block");
        allTask.forEach(elem => elem.style.display = "block");
    }else if(imgSvgTask.src.includes(iconGalca) && imgSvgNote.src.includes(iconGalca)){
    	allNote.forEach(elem => elem.style.display = "block");
        allTask.forEach(elem => elem.style.display = "block");
    }else if(imgSvgTask.src.includes(iconGalca) && imgSvgNote.src.includes(iconNote)){
    	allNote.forEach(elem => elem.style.display = "none");
        allTask.forEach(elem => elem.style.display = "block");
    }else if(imgSvgTask.src.includes(iconTask) && imgSvgNote.src.includes(iconGalca)){
    	allNote.forEach(elem => elem.style.display = "block");
        allTask.forEach(elem => elem.style.display = "none");
    }
}
function scaliOfStat() {
    document.querySelector(".actScali").style.width = "0px";
    document.querySelector(".notactScali").style.width = "0px";
    document.querySelector(".completedScali").style.width = "0px";
    document.querySelector(".allScali").style.width = "0px";
}
function getStatistic() {
    const now = new Date();
    const daysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const formatDate = (date) => {
        const day = date.getDate();
        const month = date.getMonth() + 1;
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };

    const startDate = daysAgo;
    const endDate = now;

    const arrayTasksStat = arrayTasks.filter(task => {
        const [day, month, year] = task.dateDate.split('/').map(Number);
        const taskDate = new Date(year, month - 1, day);
        return taskDate >= startDate && taskDate <= endDate;
    });

    drawChart(arrayTasksStat);

    let tasksType = Task.taskActiveDate(arrayTasksStat, arrayTasks);
    
    console.log({
        completed: arrayTasksStat.filter(el => el.completed),
        dontActive: tasksType.notActiveEl,
        active: tasksType,
        all: arrayTasksStat.length
    })

    return {
        completed: arrayTasksStat.filter(el => el.completed),
        dontActive: tasksType.notActiveEl,
        active: tasksType.activeEl,
        all:  tasksType.notActiveEl + tasksType.activeEl
    };
}

function statistic() {
    let statisticData = getStatistic();

    let scail = document.querySelectorAll(".scali");

    if (scaliOfStat()) {
        scaliOfStat();
    }

    setTimeout(() => {
        elementStyleW(document.querySelector(".actScali"), getprocent(statisticData.active, statisticData.all));
        elementStyleW(document.querySelector(".notactScali"), getprocent(statisticData.dontActive, statisticData.all));
        elementStyleW(document.querySelector(".completedScali"), getprocent(statisticData.completed.length, statisticData.all));
        elementStyleW(document.querySelector(".allScali"), getprocent(statisticData.all, statisticData.all));

        newTextCont(document.querySelector(".statistic_actNm"), `${statisticData.active}(${Math.floor(getprocent(statisticData.active, statisticData.all))}%)`);
        newTextCont(document.querySelector(".statistic_notactNm"), `${statisticData.dontActive}(${Math.floor(getprocent(statisticData.dontActive, statisticData.all))}%)`);
        newTextCont(document.querySelector(".statistic_completedNm"), `${statisticData.completed.length}(${Math.floor(getprocent(statisticData.completed.length, statisticData.all))}%)`);
        newTextCont(document.querySelector(".statistic_allNm"), `${statisticData.all}(${Math.floor(getprocent(statisticData.all, statisticData.all))}%)`);
    }, 100);
}

statistic() 
function drawChart(tasks) {
    const grouped = groupTasksByDay(tasks);
    const ranges = getDateRangesForChartColumns();
    const chartContainer = document.querySelector("#chartContainer");
    let arrGrouped = [];

    let numTaskOnDays = {};

    ranges.forEach((elem) => {
        numTaskOnDays[elem.start + "-" + elem.end] = 0;
    });
    numTaskOnDays = Object.entries(numTaskOnDays).sort((a, b) => a[1] - b[1]);

    numTaskOnDays.forEach((elem)=>{
        let num = numTaskADays(tasks, elem[0]);

        elem[1] = num;
    });

    numTaskOnDays.forEach((elem)=>{
        let max = maxNumATask(numTaskOnDays) + 1;
        let a = document.createElement("div");
        let heigthProc = getprocent(elem[1], max) || 3;

        a.className = "chartElem";
        setTimeout(()=>{
            a.style.height = heigthProc + "%";

        }, 100)

        chartContainer.append(a);
    })

    // console.log(grouped, ranges, numTaskOnDays)
}
function numTaskADays(tasks, dateRange) {
    let num = 0;
    let [startStr, endStr] = dateRange.split("-");

    function parseDate(str) {
        const [day, month, year] = str.split("/").map(Number);
        return new Date(year, month - 1, day);
    }

    const start = parseDate(startStr);
    const end = parseDate(endStr);

    tasks.forEach((task) => {
        const taskDate = parseDate(task.dateDate);
        if (taskDate >= start && taskDate <= end) {
            num++;
        }
    });

    return num;
}

function maxNumATask(elements) {
    let max = 0;

    elements.forEach((elem)=>{
        if (elem[1] > max) {
            max = elem[1];
        }
    });

    return max;
}
function groupTasksByDay(tasks) {
    const grouped = {};

    tasks.forEach(task => {
        const date = task.dateDate; // "д/м/г"
        if (!grouped[date]) grouped[date] = 0;
        grouped[date]++;
    });

    return grouped;
}
function getDateRangesForChartColumns() {
    const now = new Date();
    const startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000); // 30 дней назад

    const ranges = [];
    const totalDays = 30;
    const columns = 7;
    const daysPerColumn = Math.floor(totalDays / columns);

    let currentStart = new Date(startDate);

    function formatDate(date) {
        const d = String(date.getDate());
        const m = String(date.getMonth() + 1);
        const y = date.getFullYear();
        return `${d}/${m}/${y}`;
    }

    for (let i = 0; i < columns; i++) {
        let currentEnd = new Date(currentStart);
        currentEnd.setDate(currentEnd.getDate() + daysPerColumn - 1);

        if (i === columns - 1) {
            currentEnd = new Date(now); // последний интервал до сегодняшнего дня
        }

        ranges.push({
            start: formatDate(currentStart),
            end: formatDate(currentEnd)
        });

        // переход к следующему интервалу
        currentStart.setDate(currentStart.getDate() + daysPerColumn);
    }

    return ranges;
}
