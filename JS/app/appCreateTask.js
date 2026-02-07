let starNamberDt = 0;
starNumber(0)
function newTask(){
	newTaskCreate.querySelector(".settingData__titleCont").textContent = `Создать задачу`;
	newTaskCreate.querySelector(".newTaskCreate__close").style.display = "block";
	document.querySelector(".cteateTaskBtn").textContent = `Создать!`;

	const typeNewTask = document.querySelector(".typeTask__txt").textContent.trim();
	const dateNewTask = document.querySelector(".inpDataTask").value;
	const textNewTask = document.querySelector(".textTaskData").value.trim();
	const timeNewTask = document.querySelector(".inpTimeData").value;

	if (typeNewTask !== "Выбирите тип" && timeNewTask !== "" && dateNewTask !== "" && textNewTask.length >= 10 && starNamberDt !== 0) {
		const dataDateNewTask = dataDateTask(dateNewTask);
		const dataTimeNewTask =	timeTaskFun(timeNewTask);
		const dataContentNewTask = textNewTask;
		let dateTypeNewTask = undefined;
		if (typeNewTask !== "Заметка") {
			dateTypeNewTask = true;
		} else{
			dateTypeNewTask = false;
		}
		let newTaskData = {};
		newTaskData.type = dateTypeNewTask;
		newTaskData.content = dataContentNewTask;
		newTaskData.dateDate = dataDateNewTask;
		newTaskData.dateTime = dataTimeNewTask;
		newTaskData.id = arrayTasks.length;
		newTaskData.completed = false;
		newTaskData.star = starNamberDt;
		newTaskData.advanced = dateCreateTask();

		arrayTasks.push(newTaskData);
		const a = checkLocalStorageAndAdd("contentKalendar", JSON.stringify(arrayTasks));
		if (a !== true) {
			modalWindow()
			return
		}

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
		styleNewTask(document.querySelector(".modalWindowStyle"), document.querySelector(".newTaskCreate"));

		document.querySelector(".typeTask > p").style.color = "#696969";
		document.querySelector(".timeTask > p").style.color = "#696969";
		document.querySelector(".dateTask > p").style.color = "#696969";
		document.querySelector(".textNewtaskData").style.color = "#696969";

		const starimpotanT = document.querySelector(".star-impotant").children;
		for (let i = 0; i < starimpotanT.length; i++) {
			starimpotanT[i].src = `SVG/star-regular.svg`;
		}
		document.querySelector(".star-numbers").textContent = `Не указан`;
	} else {
		if (typeNewTask == "Выбирите тип") {
			document.querySelector(".typeTask > p").style.color = "red";
		} 
		if (timeNewTask == "") {
			document.querySelector(".timeTask > p").style.color = "red";
		}
		if(dateNewTask == ""){
			document.querySelector(".dateTask > p").style.color = "red";
		}
		if(textNewTask.length <= 10){
			document.querySelector(".textNewtaskData").style.color = "red";
		}
	}
	function dateCreateTask() {
		const toDayData = new Date();
    	const toDayDate = toDayData.getDate() + "/" + (toDayData.getMonth() + 1) + "/" + toDayData.getFullYear();
    	const toDayTime = toDayData.getHours() + ":" + toDayData.getMinutes();

    	return [toDayDate, toDayTime];
	}
	function dataDateTask(str){
		
		let array = str.split("-");

		for (let i = 0; i < array.length; i++) {
	        if (array[i][0] === "0") {
	            array[i] = array[i].substring(1);
	        }
	    }
		array = array.reverse();
		array = array.join("/");

		return array;
	}

	function timeTaskFun(str){
		return str.trim()
	}
}
const setTaskBtn = document.querySelector(".cteateTaskBtn");
setTaskBtn.addEventListener("click", newTask);

function starNumber(starAr){
	let starElem = Array.from(document.querySelectorAll(".star"));
	const starSolid = "SVG/star-solid.svg";
	const starRegular = "SVG/star-regular.svg";	
	const colors = ["green", "#9ACD32", "#FFD700", "orange", "red"];


	if (starAr) {
		for (var y = 0; y < starElem.length; y++) {
			starElem[y].src = starRegular;
		}
		for (let u = 0; u < starAr; u++) {
			starElem[u].src = starSolid;
		}
	}else{
		for (var y = 0; y < starElem.length; y++) {
			starElem[y].src = starRegular;
		}
	}
	// console.log(starAr)
	let starI = 0;
	starElem.forEach((elem) => {
		if (elem.src.includes(starSolid)) {
			starI++
		}
	});
	if (starI > 0) {
		document.querySelector(".star-numbers").textContent = starI;
		document.querySelector(".star-numbers").style.color = colors[starI - 1];
		starNamberDt = starI;
		return ;
	}
	starElem.forEach((elem) => {
		elem.onclick = (event) =>{
			let index = starElem.indexOf(event.target);

			for (var i = 0; i < starElem.length; i++) {
				starElem[i].src = starRegular;
			}

			for (let i = 0; i <= index; i++) {
				starElem[i].src = starSolid;
			}

			starNamberDt = index + 1;
			document.querySelector(".star-numbers").textContent = index + 1;
			document.querySelector(".star-numbers").style.color = colors[index];
		}
	});
}
function styleNewTask(elem1, elem2){
		const style = document.createElement('style');
		style.innerHTML = `
		    @keyframes rotate {
		        from { transform: rotate(0deg); }
		        to { transform: rotate(360deg); }
		    }
		    .rotate {
		        animation: rotate 1.5s linear infinite;
		    }
		`;
		document.head.appendChild(style);

		// Создаем элемент и добавляем SVG с анимацией
		let newStyleAnim = document.createElement("div");
		newStyleAnim.innerHTML = ``;
		newStyleAnim.innerHTML = `
		    <div style = "display: flex; justify-content: center; 	position: relative;">
		        <svg class="Xy rotate" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
		            <path d="M13.85 22.25h-3.7c-.74 0-1.36-.54-1.45-1.27l-.27-1.89c-.27-.14-.53-.29-.79-.46l-1.8.72c-.7.26-1.47-.03-1.81-.65L2.2 15.53c-.35-.66-.2-1.44.36-1.88l1.53-1.19c-.01-.15-.02-.3-.02-.46 0-.15.01-.31.02-.46l-1.52-1.19c-.59-.45-.74-1.26-.37-1.88l1.85-3.19c.34-.62 1.11-.9 1.79-.63l1.81.73c.26-.17.52-.32.78-.46l.27-1.91c.09-.7.71-1.25 1.44-1.25h3.7c.74 0 1.36.54 1.45 1.27l.27 1.89c.27.14.53.29.79.46l1.8-.72c.71-.26 1.48.03 1.82.65l1.84 3.18c.36.66.2 1.44-.36 1.88l-1.52 1.19c.01.15.02.3.02.46s-.01.31-.02.46l1.52 1.19c.56.45.72 1.23.37 1.86l-1.86 3.22c-.34.62-1.11.9-1.8.63l-1.8-.72c-.26.17-.52.32-.78.46l-.27 1.91c-.1.68-.72 1.22-1.46 1.22zm-3.23-2h2.76l.37-2.55.53-.22c.44-.18.88-.44 1.34-.78l.45-.34 2.38.96 1.38-2.4-2.03-1.58.07-.56c.03-.26.06-.51.06-.78s-.03-.53-.06-.78l-.07-.56 2.03-1.58-1.39-2.4-2.39.96-.45-.35c-.42-.32-.87-.58-1.33-.77l-.52-.22-.37-2.55h-2.76l-.37 2.55-.53.21c-.44.19-.88.44-1.34.79l-.45.33-2.38-.95-1.39 2.39 2.03 1.58-.07.56a7 7 0 0 0-.06.79c0 .26.02.53.06.78l.07.56-2.03 1.58 1.38 2.4 2.39-.96.45.35c.43.33.86.58 1.33.77l.53.22.38 2.55z"></path>
		            <circle cx="12" cy="12" r="3.5"></circle>
		        </svg>
		    </div> <br> Подождите...`;

		if (document.querySelector("#darkTheme")) {
			newStyleAnim.children[0].children[0].classList.add("svgTheme");
		}
		elem1.style.display = "flex";
		elem2.style.display = "none";
		elem1.append(newStyleAnim)
		setTimeout(() => {
			elem1.style.display = "none";
			dataDateMain.style.display = "-webkit-box";
			newStyleAnim.remove();
		}, 1000);
		
	}
function checkLocalStorageAndAdd(key, value) {
    try {
        localStorage.setItem(key, value);
        console.log("Данные успешно добавлены");
        return true;

    } catch (e) {
        if (e.name === "QuotaExceededError") {
            console.error("LocalStorage переполнен!");
            console.log("Содержимое localStorage:", localStorage);
        } else {

            console.error("Ошибка при добавлении в localStorage:", e);
        }
        return false;
    }
}
function modalWindow() {
	let a = document.createElement("div");
	a.style = "text-align: center; position: absolute; top: 50px; width: 100%; display: flex; justify-content:center; transition: opacity 1s;opacity:1;";

	let b = document.createElement("div");
	b.style = "width: 400px; text-align: center; font-size: 20px; background: #fff; box-shadow: inset 0 0 10px rgba(0, 0, 0, 0.5); z-index: 99; padding: 5px 10px";
	b.textContent = "Хранилище переполненно. Освободитее место в памяти."

	a.append(b);
	document.body.append(a);

	setTimeout(()=>{
		a.style.opacity = 0;
		setTimeout(()=>{
			a.remove();
		}, 1000)
	}, 3000)
}