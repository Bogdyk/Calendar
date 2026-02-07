const request = new XMLHttpRequest();

request.open("GET", `https://dummyjson.com/products`);
request.send();

request.addEventListener("load", function(){
	const respnse = JSON.parse(this.responseText);
	let elemPrice = 0;

	for(const elem of respnse.products){
		elemPrice += elem.price;
	}

	elemPrice = elemPrice / respnse.products.length;

	console.log(elemPrice)
});

