const settingObj = {
	theme: "day",
	output: "standart"
}

const themeImg = document.querySelector(".themeImg");

const darkTheme = document.querySelector("#night-theme");
const dayTheme = document.querySelector("#day-theme");
let settingKalendar;
if (localStorage.getItem("settingKalendar")) {
	settingKalendar = JSON.parse(localStorage.getItem("settingKalendar"));
}else{
	localStorage.setItem("settingKalendar", JSON.stringify(settingObj));
	settingKalendar = JSON.parse(localStorage.getItem("settingKalendar"));
}

if (settingKalendar.theme == "day") {
	let linkStyle = document.createElement("link");
	linkStyle.rel = "stylesheet";
	linkStyle.href = "CSS/darkTheme.css";
	linkStyle.id = "darkTheme";

	document.head.append(linkStyle);
	
	darkTheme.setAttribute("checked", "true");

	themeImg.src = "SVG/sun.png";
} else {
	if (document.querySelector("#darkTheme")) {
		document.querySelector("#darkTheme").remove();
	}
	dayTheme.setAttribute("checked", "true");

	themeImg.src = "SVG/moon.png";
}

darkTheme.addEventListener("input", ()=>{ theme("CSS/darkTheme.css"); 
	themeImg.src = "SVG/sun.png";
 });
dayTheme.addEventListener("input", ()=>{ 
	if (document.querySelector("#darkTheme")) {
		document.querySelector("#darkTheme").remove();
	}
	let setting = JSON.parse(localStorage.getItem("settingKalendar"));

	setting.theme = "dark";
	localStorage.setItem("settingKalendar", JSON.stringify(setting));
	themeImg.src = "SVG/moon.png";

});


themeImg.addEventListener("click", () => {
  themeImg.classList.add("fade-out");

  setTimeout(() => {
    // Меняем тему: определяем текущую
    const isSun = themeImg.src.includes("SVG/sun.png");

    // Меняем изображение
    themeImg.src = isSun ? "SVG/moon.png" : "SVG/sun.png";

    // Меняем тему
    if (!isSun) {
      theme("CSS/darkTheme.css");
      darkTheme.checked = true;
    } else {
      if (document.querySelector("#darkTheme")) {
        document.querySelector("#darkTheme").remove();
      }
      let setting = JSON.parse(localStorage.getItem("settingKalendar"));
      setting.theme = "dark";
      localStorage.setItem("settingKalendar", JSON.stringify(setting));
      dayTheme.checked = true;
    }
  }, 300); // Пауза перед сменой src

  themeImg.onload = () => {
    themeImg.classList.remove("fade-out");
  };
});


function theme(themeSrc) {
	if (document.querySelector("#darkTheme")) {
		return ;
	}
	let linkStyle = document.createElement("link");
	linkStyle.rel = "stylesheet";
	linkStyle.href = themeSrc;
	linkStyle.id = "darkTheme";

	document.head.append(linkStyle);

	let setting = JSON.parse(localStorage.getItem("settingKalendar"));

	setting.theme = "day";
	localStorage.setItem("settingKalendar", JSON.stringify(setting));
}