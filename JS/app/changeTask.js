function changeTask(type, time, date, content, star) {
	const mainData = document.querySelector(".dataDateMain");
	mainData.style.display = "none";

	const newTaskCreate = document.querySelector(".newTaskCreate");
	newTaskCreate.style.display = "block";

	newTaskCreate.querySelector(".settingData__titleCont").textContent = `Изменить задачу`;
	newTaskCreate.querySelector(".newTaskCreate__close").style.display = "none";

	let createTaskBtn = document.querySelector(".cteateTaskBtn");
	createTaskBtn.textContent = `Сохранить`;

	let arrDate = date.split("/").reverse();
	let arrDuble = [];
	arrDate.forEach((elem)=>{
		if (elem.length == 1) {
			elem = `0${elem}`;
		}
		arrDuble.push(elem);
	})

	document.querySelector(".typeTask__txt").textContent = type === true ? "Задача" : "Заметка";
	document.querySelector(".inpDataTask").value = arrDuble.join("-");
	document.querySelector(".textTaskData").value = content;
	document.querySelector(".inpTimeData").value = time;

	document.querySelector(".star-numbers").textContent = "";

	console.log(document.querySelector(".inpDataTask").value, arrDate.join("-"));
	// const starimpotant = document.querySelector(".star");
	// for (var y = 0; y < starElem.length; y++) {
	// 	starElem[y].src = starRegular;
	// }
	// for (let u = 0; u < star; u++) {
	// 	starimpotant[u].src = `SVG/star-solid.svg`;
	// }
	starNumber(star);
}