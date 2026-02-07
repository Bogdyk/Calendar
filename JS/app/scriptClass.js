// let arrayTasks = [{
//     type: true,
//     content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur laboriosam saepe quisquam molestiae earum quibusdam id quo hic non ad? Assumenda, ipsum laudantium. Hic ea necessitatibus ipsa autem, ex veniam?",
//     dateDate: "20/1/2025",
//     dateTime: "15:02",
//     id: 0,
//     star: 1,
//     completed: false,
//     advanced: ["2/12/2024", "11:22"]
// },{
//     type: true,
//     content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur laboriosam saepe quisquam molestiae earum quibusdam id quo hic non ad? Assumenda, ipsum laudantium. Hic ea necessitatibus ipsa autem, ex veniam?",
//     dateDate: "19/1/2025",
//     dateTime: "16:02",
//     id: 1,
//     star: 1,
//     completed: true,
//     advanced: ["23/11/2024", "11:22"]
// }, {
//     type: false,
//     content: "Помыть посуду, сделать уроки: Алгебра, Геометрия, Биология, Укр мова, Физика, Химия, Английский",
//     dateDate: "22/1/2025",
//     dateTime: "18:02",
//     id: 2,
//     star: 2,
//     completed: false,
//     advanced: ["29/11/2024", "11:22"]
// }, {
//     type: true,
//     content: "Помыть посуду, сделать уроки: Алгебра, Геометрия, Биология, Укр мова, Физика, Химия, Английский",
//     dateDate: "23/1/2025",
//     dateTime: "19:02",
//     id: 3,
//     star: 3,
//     completed: false,
//     advanced: ["23/11/2024", "11:22"]
// }, {
//     type: false,
//     content: "Помыть пол",
//     dateDate: "24/1/2025",
//     dateTime: "22:58",
//     id: 4,
//     star: 4,
//     completed: false,
//     advanced: ["23/11/2024", "11:22"]
// }, {
//     type: true,
//     content: "Lorem ipsum dolor sit amet consectetur https://classroom.google.com/c/NTM4NTA0NDM0OTM5/a/NzM0NTI4NTk1NjQx/details adipisicing elit. Consequatur laboriosam saepe quisquam molestiae earum quibusdam id quo hic non ad? Assumenda, https://classroom.google.com/c/NTM4NTA0NDM0OTM5/a/NzM0NTI4NTk1NjQx/details ipsum laudantium. Hic ea necessitatibus ipsa autem, ex veniam? https://classroom.google.com/c/NTM4NTA0NDM0OTM5/a/NzM0NTI4NTk1NjQx/details",
//     dateDate: "26/1/2025",
//     dateTime: "19:49",
//     id: 5,
//     star: 5,
//     completed: false,
//     advanced: ["23/11/2024", "11:22"]
// }];

class Task {
    constructor(task) {
        this.type = task.type;
        this.content = task.content;
        this.dateTime = task.dateTime;
        this.dateDate = task.dateDate;
        this.ParentElem = document.querySelector(".dataCalendar");
        this.taskOpen;
        this.typeNameTask;
        this.typeTimeTask = "";
        this.id = task.id;
        this.arrayTasks = arrayTasks;
        this.star = task.star;
        this.completed = task.completed;
        this.advanced = task.advanced;
        this.textContainer = undefined;
    }

    create() {
	    this.el = document.createElement("div");
	    this.textContainer = document.createElement("div");
	    let starContainer = document.createElement("div");
	    let timeContainer = document.createElement("div");

	    starContainer.className = "starContainer";

	    let i = 0;
	    while (i < this.star) {
	        let a = document.createElement("img");
	        a.src = "SVG/star-solid.svg";
	        starContainer.append(a);
	        i++;
	    }
	    if (this.content.length >= 50) {
	    	let newStr = "";
	    	for (let y = 0; y < 60; y++) {
	    		if (String(y / 16).split(".").length == 1 && y !== 0) {
	    			newStr += `${this.content[y]}<br>-`;
	    			continue ;
	    		}
	    		newStr += this.content[y];
	    	}
	    	newStr += "...";
	    	this.textContainer.innerHTML = newStr;
	    	this.el.append(this.textContainer, starContainer)
	    }else{
	    	let newStr = "";
	    	for (let y = 0; y < this.content.length; y++) {
	    		if (String(y / 16).split(".").length == 1 && y !== 0) {
	    			newStr += `${this.content[y]}<br>-`;
	    			continue ;
	    		}
	    		newStr += this.content[y];
	    	}
	    	this.textContainer.innerHTML = newStr;
	    	this.el.append(this.textContainer, starContainer);
	    }

	    timeContainer.textContent = this.dateTime;
	    timeContainer.style.fontSize = 12 + "px"
	    this.el.append(timeContainer);

	    this.el.onclick = this.openTask.bind(this);

        this.el.addEventListener("mousedown", (e) => {
            if (e.button === 0 && this.el.parentElement != document.querySelector(".findOfDate__container")) {
                this.el.style.position = "absolute";
                this.el.style.left = e.clientX - 50 + "px";
                this.el.style.top = e.clientY - 50 + "px";

                const moveHandler = (e) => {
                    this.el.style.left = e.clientX + "px";
                    this.el.style.top = e.clientY + "px";

                    const elementUnderMouse = document.elementFromPoint(e.clientX, e.clientY);
                    

                    const target = elementUnderMouse.closest(".dataDate");
                    if (target) {
                        this.newdateADay = target.getAttribute("date");
                    }


                    if (!document.querySelector("#styleSelect")) {
                        let styleSelect = document.createElement("style");

                        styleSelect.innerHTML = `* {
                          user-select: none;
                          -webkit-user-select: none; /* Chrome, Safari */
                          -moz-user-select: none;    /* Firefox */
                          -ms-user-select: none;     /* Internet Explorer/Edge */
                        }
                        .dataDate:hover{
                            box-shadow: inset 0 0 10px blue;
                        }`

                        document.head.append(styleSelect);
                        styleSelect.id = "styleSelect";
                    }
                };

                // Навешиваем слушатель движения мыши
                document.addEventListener("mousemove", moveHandler);

                const upHandler = () => {
                    document.removeEventListener("mousemove", moveHandler);
                    document.removeEventListener("mouseup", upHandler);

                    this.el.style.position = "static";

                    if (document.querySelector("#styleSelect") !== null) { document.querySelector("#styleSelect").remove(); }

                    console.log(this.newdateADay)


                    let dateFormat = this.newdateADay.split("-").join("/");

                    this.dateDate = dateFormat;
                    let elem = arrayTasks.find(elem => elem.id == this.id);
                    elem.dateDate = dateFormat;

                    localStorage.setItem("contentKalendar", JSON.stringify(arrayTasks));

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

                };

                // Удаляем обработчики при отпускании кнопки
                document.addEventListener("mouseup", upHandler);
            }
        });

        // this.el.addEventListener("mouseup", (e) => {
        //     this.el.click();
        // })

        this.el.addEventListener("contextmenu", (e) => {
            e.preventDefault();

            if (document.querySelector(".newContexEl")) {
                document.querySelector(".newContexEl").remove();
            }

            let newContexEl = document.createElement("div");
            newContexEl.className = "newContexEl no-select";

            let removeTask = document.createElement("div");
            removeTask.innerText = "Удалить";

            let completedTaskEl = document.createElement("div");
            completedTaskEl.innerText = "Отметить как выполненное";
            
            completedTaskEl.addEventListener("click", ()=>{
                this.taskOpen = document.createElement("div");
                document.querySelector(".dataDateMain ").style.display = "none";

                setTimeout(()=>{
                    document.querySelector(".dataDateMain ").style.display = "webik-box";
                }, 1000)

                this.completedTask();
            })


            removeTask.addEventListener("click", ()=>{
                this.taskOpen = document.createElement("div");

                this.deleteTask();

                newContexEl.remove();
            });

            newContexEl.style.top = e.clientY + "px";
            newContexEl.style.left = e.clientX + "px";

            document.addEventListener("click", (e) => {
                newContexEl.remove();
            });

            newContexEl.append(removeTask);
            if (!this.completed) {
                newContexEl.append(completedTaskEl);
            }

            document.body.append(newContexEl);


        });


	}


    taskClassType(currentDate) {
        const currentTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        const day = currentDate.getDate();
		const month = currentDate.getMonth() + 1;
		const year = currentDate.getFullYear();
		const myDate = this.dateDate.split("/");
		// console.log(day , myDate[0], month , myDate[1] ,year , myDate[2], this.dateDate)
        if (this.completed) {
        	this.el.classList.add("case", "completedTask");
        	this.textContainer.append("✔");
        	this.typeTimeTask = "taskComplitedType";
        	return ;
        }
        if (day < myDate[0] && month == myDate[1] && year == myDate[2]) {
                this.class = "activeTask";
                this.el.classList.add("case", "activeTask");
            
        } else if(day < myDate[0] && month < myDate[1] && year < myDate[2]){
        	this.class = "activeTask";
            this.el.classList.add("case", "activeTask");
        } else if(day < myDate[0] && month < myDate[1] && year == myDate[2]){
        	this.class = "activeTask";
            this.el.classList.add("case", "activeTask");
        }else if(day > myDate[0] && month < myDate[1] && year == myDate[2]){
			this.class = "activeTask";
            this.el.classList.add("case", "activeTask");
        } else if (day == myDate[0] && month == myDate[1] && year == myDate[2]) {
        	// console.log(day, myDate[0], "bt", month, myDate[1], "br", year, myDate[2])
        	if (currentTime < this.dateTime) {
                this.class = "activeTask";
                this.el.classList.add("case", "activeTask");
            } else {
                this.class = "dontActive";
                this.el.classList.add("case", "dontTask");
            }
        } else {
            this.class = "dontActive";
            this.el.classList.add("case", "dontTask");
        }

        if (this.type === true) {
            this.el.classList.add("caseData");
        } else {
            this.el.classList.add("meble");
        }

        if (this.el.classList.contains("activeTask")) {
        	this.textContainer.append("⏰");
        } else if(!this.el.classList.contains("activeTask")){
        	this.textContainer.append("❌");
        }
        if (this.el.classList[1] == "activeTask") {
        	this.typeTimeTask = "taskActiveType";
        }else{
        	this.typeTimeTask = "notActiveType";
        }
    }

    taskAppend(day) {
        day.append(this.el);
    }

    deleteTask() {
        this.taskOpen.remove();
        this.el.remove();
        document.querySelector(".dataDateMain").style.display = "-webkit-box";

        const index = arrayTasks.findIndex(task => task.id === this.id);
        if (index > -1) {
            arrayTasks.splice(index, 1);
        }
		localStorage.setItem("contentKalendar", JSON.stringify(arrayTasks));

        newIdForTask()
        console.log('Task removed:', arrayTasks);
    }

    remainingTime(){
    	const toDayData = new Date();
    	const toDayDate = toDayData.getDate() + "/" + (toDayData.getMonth() + 1) + "/" + toDayData.getFullYear();
    	const toDayTime = toDayData.getHours() + ":" + toDayData.getMinutes();

    	const dateThis = this.dateDate.split("/");

    	const remainingTimeElem = document.querySelector(".openTask__remaining-timeData > span");
    	if (this.completed) {
    		remainingTimeElem.textContent = `Выполнено`;
    		return;
    	}
    	if (toDayDate == this.dateDate) {
    		if (toDayTime < this.dateTime) {
    			let time1 = toDayTime.split(":");
    			let time2 = this.dateTime.split(":");
    			remainingTimeElem.textContent = `${time2[0] - time1[0]}ч:${time2[1] - time1[1]}мин`;
    			remainingTimeElem.style.color = "green";
    			return false;
    		} else if(this.el.className.includes("dontTask")){
    			remainingTimeElem.textContent = `Просрочено`;
    			remainingTimeElem.style.color = "red";
    			return false;
    		}
    	}else if (this.el.className.includes("dontTask")) {
    		remainingTimeElem.textContent = `Просрочено`;
    		remainingTimeElem.style.color = "red";
    	}else if(dateThis[2] >= toDayData.getFullYear() && dateThis[1] >= toDayData.getMonth() + 1 && toDayData.getDate() < dateThis[0]){
    		let time1 = toDayTime.split(":");
			let time2 = this.dateTime.split(":");
			remainingTimeElem.textContent = `${toDayData.getDate() - dateThis[0]}д:${time1[0] - time2[0]}ч:${time1[1] - time2[1]}мин`;
			remainingTimeElem.style.color = "green";
    	} else if(dateThis[2] >= toDayData.getFullYear() && dateThis[1] <= toDayData.getMonth() + 1 && toDayData.getDate() < dateThis[0]);
    }

    completedTask(){
        this.completed = true;
        styleNewTask(document.querySelector(".modalWindowStyle"), this.taskOpen);
        const index = arrayTasks.findIndex(task => task.id === this.id);
        arrayTasks[index].completed = true;
        localStorage.setItem("contentKalendar", JSON.stringify(arrayTasks));
        this.el.classList.add(`completedTask`);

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
    
        setTimeout(() => {
            this.taskOpen.remove();
        }, 1000);
    }

    openTask() {
        if (document.querySelector(".openTask") !== null) {
            document.querySelector(".openTask").remove();
        }
        document.querySelector(".dataDateMain").style.display = "none";
        document.querySelector(".statisticsBody").style.display = "none";

        if (this.type === false) {
            this.typeNameTask = "Заметка";
        } else {
            this.typeNameTask = "Задача";
        }
        this.taskOpen = document.createElement("div");
        this.taskOpen.classList.add(`openTask`, this.typeTimeTask);
        this.taskOpen.classList.add(`theme-colorDark`, this.typeTimeTask);
        this.taskOpen.classList.add(`theme-bkDark`, this.typeTimeTask);

        this.taskOpen.innerHTML = `
            <div class='openTask__title settingData__title theme-bkCard'>
                <div class='openTask__titleData settingData__titleCont'>
                    ${this.typeNameTask}
                </div>
                <div class='openTask__titleMenu'>
                	<div class='openTask__completed' title='Отметить как выполненное'>
						<img class="imgTheme" src='SVG/galochkaElem.svg' alt='#'>
					</div>
                    <div class='openTask__delete' title='удалить'>
                        <img class="imgTheme" src='SVG/delete.svg' alt='#'>
                    </div>
                    <div class='openTask__edit' title='изменить'>
                        <img class="imgTheme" class='pensilDataSv' src='SVG/pensil.svg' alt='#' width='19' height='19'>
                    </div>
                    <div class='openTask__close' title='закрыть'>
                        <svg viewBox='0 0 24 24' class='openTask__cl svgTheme' fill='black'>
                            <polygon points='19,6.4 17.6,5 12,10.6 6.4,5 5,6.4 10.6,12 5,17.6 6.4,19 12,13.4 17.6,19 19,17.6 13.4,12 '></polygon>
                        </svg>
                    </div>
                </div>
            </div>
            <div class='openTask__body'>
                <div class='openTask__content'>
                    <div class='openTask__contentData'><span class='typeOpenTask'>${this.typeNameTask}: </span>${this.content}</div>
                </div>
                <div class='openTask__time'>
                    <div class='openTask__timeData'>
                         Время выполнения: <span>${this.dateTime}</span>
                    </div>
                </div>
                <div class='openTask__date'>
                    <div class='openTask__dateData'>
                        Дата выполнения: <span>${this.dateDate.split("/").join(".")}</span>
                    </div>
                </div>
                <div class = "openTask__remaining-time">
                	<div class = "openTask__remaining-timeData">
                		Время до конца выполнения: <span></span>
                	</div>
                </div>
                <div class = "openTask__impotantStar">
                	<div class = "openTask__impotantStarData">
                		Важность: <span>${this.star}</span>
                	</div>
                </div>
                <div class = "advanced theme-bkDark">
                	<div class = "titleAdvanced theme-bkCard">
                		<h1>Дополнительно:</h1>
                	</div>
			    	<div class="advancedData theme-bkDark">
			    		<div class="dateCreate">Создано: <span>Дата:${this.advanced[0]} Время: ${this.advanced[1]}</span></div>
			    		<div class="taskLinks">Ссылки: </div>
			    		<div class="taskLevelStar">Важность выполнения: <span>Средняя</span></div>
			    	</div>  	
			    </div>
            </div>`;

        this.ParentElem.prepend(this.taskOpen);
        document.querySelector(".dataDateMain").style.display = "none";
        document.querySelector(".newTaskCreate").style.display = "none";
        document.querySelector(".settingDataContent").style.display = "none";

        if (this.completed) {
        	document.querySelector(".openTask__completed").remove();
        	document.querySelector(".openTask__edit").remove()
        }

		if (document.querySelector(".openTask__completed")) {
            document.querySelector(".openTask__completed").addEventListener("click", this.completedTask.bind(this));
		}

        document.querySelector(".openTask__close").onclick = () => {
            this.taskOpen.remove();
            document.querySelector(".dataDateMain").style.display = "-webkit-box";
        };

        this.taskOpen.querySelector(".openTask__delete").onclick = () => {
            this.deleteTask();
        };

        if (document.querySelector(".openTask__edit")) {
        	document.querySelector(".openTask__edit").addEventListener("click", ()=>{ 
	        	this.taskOpen.remove();
	        	this.deleteTask();
	        	changeTask(this.type, this.dateTime, this.dateDate, this.content, this.star);
	        });
        }
        
        const wordContent = this.content.split(" ");
        for (let i = 0; i <  wordContent.length; i++) {
        	if (wordContent[i].includes("http")) {
        		let a = document.createElement("a");
        		a.href = wordContent[i];
        		a.target = "_blank"
        		a.textContent = wordContent[i];
        		document.querySelector(".taskLinks").append(a, document.createElement("br"))
        	}
        }

        if (document.querySelector(".taskLinks").textContent.length <= 18) {
        	document.querySelector(".taskLinks").textContent = "Ссылки: Нет прикреплённых ссылок";
        }

        let taskLevelStar = "";
        if (this.star == 1) {
        	taskLevelStar = `Низкая, ${this.star}`;
        	this.taskOpen.querySelector(".taskLevelStar > span").style.color = "green";
        }else if(this.star > 1 && this.star <= 4){
        	this.taskOpen.querySelector(".taskLevelStar > span").style.color = "orange";
        	taskLevelStar = `Средняя, ${this.star}`;
        }else if(this.star == 5){
        	this.taskOpen.querySelector(".taskLevelStar > span").style.color = "red";
        	taskLevelStar = `Высокая, ${this.star}`;
        }
        this.taskOpen.querySelector(".taskLevelStar > span").innerText = taskLevelStar;
        this.remainingTime();


    }
    static taskOfDate(endDate, allTask) {
        const end = new Date(endDate.split('/').reverse().join('/'));
        let rezult = [];

        for (let elem of allTask) {
            const taskDate = new Date(elem.advanced[0].split('/').reverse().join('/'));
            if (taskDate >= end) {
                rezult.push(elem);
            }
        }

        return rezult;
    }
    static taskActiveDate(allTaskStat, allTask) {
        const now = new Date();
        const currentDate = new Date(now.getFullYear(), now.getMonth(), now.getDate()); // обнуляем время

        let activeEl = 0;
        let notActiveEl = 0;

        for (let task of allTask) {
            let taskProto = new Task(task);

            taskProto.create();
            taskProto.taskClassType(new Date());

            if (taskProto.class == "activeTask" && !this.completed) {
                activeEl++; // назначено на сегодня или будущее
            }
        }

        for (let task of allTaskStat) {
            let taskProto = new Task(task);

            taskProto.create();
            taskProto.taskClassType(new Date());

            if (taskProto.class !== "activeTask" && !this.completed) {
                notActiveEl++; // назначено на сегодня или будущее
            }
        }

        return {
            activeEl,
            notActiveEl
        };
    }


}


const task = new Task({
    type: true,
    content: "Помыть посуду",
    dateDate: "2024-06-07", // Изменено на ISO 8601
    dateTime: "2024-06-07T11:20:00" // Изменено на ISO 8601
});

task.create();
task.taskClassType(new Date());


// const request = new XMLHttpRequest();
// request.open("GET", "http://localhost/index.php");
// request.send();
// request.addEventListener("load", function(){
// 	console.log(request.responseText)
// })