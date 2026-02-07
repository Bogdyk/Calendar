let arrHistory = new Array("none");

let funLoad = loadHistoryData();
funLoad.then((arrHistoryLoad) => {
	arrHistory = arrHistoryLoad;
	console.log(arrHistory)
});

console.log(arrHistory);