function profilInit() {
    let profil = {
        name: "Мой профиль"
    }

    if (!localStorage.getItem("profil")) {
        localStorage.setItem("profil", JSON.stringify(profil));
    }
    const profilStorage = JSON.parse(localStorage.getItem("profil"));

    const inputName = document.querySelector("#name_value");
    inputName.textContent = profilStorage.name;
    document.querySelector("#titleNameProfilUser").textContent = profilStorage.name;


    inputName.addEventListener("input", ()=>{
        if (inputName.value.length > 30) {
            inputName.value = inputName.value.slice(0, 30);
            return
        } else if(inputName.value.length <= 0){
            inputName.value = "Мой профиль"
        }
        profil.name = inputName.value;
        document.querySelector("#titleNameProfilUser").textContent = inputName.value;
        localStorage.setItem("profil", JSON.stringify(profil));
    })

    function storageInit(engaged, all, procent) {
        document.querySelector(".engagedData").textContent = `Занято: ${engaged}KB`;
        document.querySelector(".all-size").textContent = `Всего доступно: ${all}MB`;

        document.querySelector(".engagedSize").style.width = procent + "%";
    }
    function getByteSize(str) {
        return new Blob([str]).size;
    }

    let sizeInBytes = getByteSize(localStorage.getItem("contentKalendar"));
    let sizeInKB = sizeInBytes / 1024;
    const maxSize = 10485760;

    storageInit(sizeInKB.toFixed(2), 10, sizeInBytes * 100 / maxSize)
    console.log(`Размер массива в localStorage: ${sizeInBytes} байт (${sizeInKB.toFixed(2)} KB)`);
    console.log(`${(sizeInBytes * 100 / maxSize).toFixed(2)}% занято в хранилище`);

}

const avatar_item = document.querySelector(".accountData");
const profil_data = document.querySelector("#profil-data");

avatar_item.addEventListener("click", (e)=>{
    profil_data.style.display = "block";
    profilInit();
    e.stopPropagation();
})
profil_data.addEventListener("click", (e) => {
    e.stopPropagation();
});

document.addEventListener("click", (e) => {
    if (e.target !== profil_data && e.target !== avatar_item) {
        profil_data.style.display = "none";
    }
});
function clearOldTask(date) {
    let endMonthNum = date.getMonth() + 1;
    let endYear = date.getFullYear();
    let endDay = date.getDate();

    var filteredTasks = arrayTasks.filter(task => {
        const taskDate = new Date(task.dateDate.replace(/(\d+)\/(\d+)\/(\d+)/, '$3-$2-$1'));
        return taskDate <= new Date(`${endDay}/${endMonthNum}/${endYear}`.split("/").reverse().join("-"));
    });

    filteredTasks.forEach((elem)=>{
        const index = arrayTasks.findIndex(task => task.id === elem.id);
        if (index > -1) {
            arrayTasks.splice(index, 1);
        }
    });
    console.log(filteredTasks, arrayTasks);

    localStorage.setItem("contentKalendar", JSON.stringify(arrayTasks));

}
function clearAllStorage() {
    arrayTasks = [];
    localStorage.setItem("contentKalendar", JSON.stringify(arrayTasks));
}

const openControl = document.querySelector("#openControl");
const controlStorageBody = document.querySelector(".controlStorageBody");

openControl.addEventListener("click", ()=>{
    profil_data.style.zIndex = "0";
    controlStorageBody.style.display = "block";
})

document.addEventListener("click", (e) => {
    if (!e.target.closest(".controlStorage")) {
        controlStorageBody.style.display = "none";
        profil_data.style.zIndex = "60";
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
    }
});


function startProgressBar(containerId, barId, callback) {
    const container = document.getElementById(containerId);
    const bar = document.getElementById(barId);

    container.style.display = "block";
    bar.style.width = "0%";
    bar.textContent = "0% — Готовимся...";

    let progress = 0;
    const interval = setInterval(() => {
        progress += 2;
        bar.style.width = progress + "%";

        if (progress < 40) {
            bar.textContent = `${progress}% — Подготовка...`;
        } else if (progress < 75) {
            bar.textContent = `${progress}% — Удаляем данные...`;
        } else if (progress < 100) {
            bar.textContent = `${progress}% — Почти готово...`;
        } else {
            bar.textContent = `100% — Завершено!`;
            clearInterval(interval);

            setTimeout(() => {
                container.style.display = "none";
                bar.style.width = "0%";
                bar.textContent = "";
                if (typeof callback === "function") callback();
            }, 1500);
        }
    }, 100);
}

document.getElementById("clearDontActive").addEventListener("click", () => {
    startProgressBar("progressOldContainer", "progressOldBar", () => {
        console.log("Удаление старых завершено");
        clearOldTask(new Date());
    });
});

document.getElementById("allClear").addEventListener("click", () => {
    if (!confirm("Внимание! Все данные будут безвозвратно удалены. Продолжить?")) {
        return ;
    }

    startProgressBar("progressAllContainer", "progressAllBar", () => {
        console.log("Полное удаление завершено");
        clearAllStorage()
        
    });
});