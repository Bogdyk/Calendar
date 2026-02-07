const searchInput = document.querySelector("#searchInp");
const resultsContainer = document.querySelector("#results");

searchInput.addEventListener("input", ()=>{
	resultsContainer.innerHTML = "";
    resultsContainer.style.display = "block";

	let textSearch = ((searchInput.value).toLowerCase()).trim();
	let results = [];

	for (let elem of arrayTasks) {
		let textElem = ((elem.content).toLowerCase()).trim();
		if (textElem.includes(textSearch)) {
			results.push(elem)
		}
	}

	if (results.length != 0) {
		for (let elem of results) {
			let task = new Task(elem);

			task.create();
			task.taskAppend(resultsContainer);
			task.taskClassType(new Date());
		}
	} else if (results.length == 0) {
		resultsContainer.innerHTML = "<div class=`.noneRezult`>Таких заданий нет</div>";
	}
	console.log(textSearch, results);
});

document.addEventListener("click", (e) => {
    if (e.target !== searchInput) {
        resultsContainer.style.display = "none";
    }
});