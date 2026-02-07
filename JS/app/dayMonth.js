let dayThisActive; 
document.addEventListener("DOMContentLoaded", () => {
    const currentDate = new Date();
    const currentDayOfMonth = currentDate.getDate();
    const currentDay = currentDate.getDay();
    let dayOfMonth;

    // if (currentDay !== 0) {
        dayOfMonth = currentDayOfMonth - currentDay + 1;
    // } else if (currentDay == 0) {
    //     dayOfMonth = currentDayOfMonth - 6;
    // }

    console.log(currentDayOfMonth, "-", currentDay, "=", dayOfMonth)

    const dayArray = Array.from(document.querySelectorAll(".day"));

    dayArray.forEach((dayElement, index) => {
        if (dayOfMonth < 1) {
            dayElement.querySelector(".dayDate").textContent = "";
        } else {
            dayElement.querySelector(".dayDate").textContent = (dayOfMonth < 10 ? "0" : "") + dayOfMonth;
        }
        if (true) {
            let dayData = (dayOfMonth < 10 ? "0" : "") + dayOfMonth;
            let monthData = currentDate.getMonth() + 1;
            let yearData = currentDate.getFullYear();
            dayElement.querySelector(".dataDate").setAttribute("date", [dayData, monthData, yearData].join("-"));
        }
        dayOfMonth++;

        if (dayElement.querySelector(".active") !== null) {
            dayThisActive = dayElement;
            kalendarIndexTask();
        }
    });
});

// const abcd = ["&", "q", "u", "o", "t", ";"];
// const str = "{q&uot;id&quot;:32124307,&quot;nick&quot;:&quot;hakerJS&quot;,&quot;email&quot;:&quot;hakerjavascriptovich@gmail.com&quot;,&quot;entry&quot;:2,&quot;gender&quot;:2,&quot;language&quot;:&quot;ru&quot;,&quot;category&quot;:100,&quot;activated&quot;:false,&quot;registrationDatetime&quot;:&quot;2024-05-24T13:44:00+0300&quot;,&quot;questions&quot;:0,&quot;answers&quot;:0,&quot;avatar&quot;:&quot;&quot;,&quot;avatars&quot;:[],&quot;ban&quot;:{&quot;active&quot;:false,&quot;isPermanent&quot;:false},&quot;cometAuthHash&quot;:&quot;1ed4d3237665c511a61cbaab5204f5e1&quot;,&quot;isFreelancer&quot;:false,&quot;isModerator&quot;:true,&quot;points&quot;:45,&quot;ranks&quot;:[{&quot;name&quot;:&quot;новичок&quot;,&quot;description&quot;:&quot;Новый Пользователь, у которого еще все впереди.&quot;,&quot;type&quot;:1,&quot;best_responses&quot;:0,&quot;points&quot;:0,&quot;color&quot;:&quot;ffbe33&quot;,&quot;id&quot;:2}],&quot;bestAnswers&quot;:0,&quot;primaryRankId&quot;:2,&quot;unread&quot;:{&quot;notifications&quot;:0,&quot;messages&quot;:0,&quot;invitations&quot;:0},&quot;accountType&quot;:&quot;STUDENT&quot;,&quot;gradeId&quot;:4,&quot;answererLevel&quot;:&quot;LURKER&quot;,&quot;dateOfBirth&quot;:&quot;2005-05-01&quot;";
// let strData = "";

// for (let elem of str) {
//     if (!abcd.includes(elem)) {
//         strData += elem;
//     }
//     if (elem === ",") {
//         strData += " "
//     }
// }
function kalendarIndexTask() {
    document.querySelector(".calendarData__img").innerHTML = "<img src='SVG/calendar-icon.svg' alt='' width='30'>";
    if (dayThisActive) {
const elemThisDate = dayThisActive.querySelector(".dataDate")?.children;
    if (elemThisDate) {
        let a = document.createElement("span");
        a.className = "kalendarIndexTask";

        if (elemThisDate.length) {
           a.textContent = elemThisDate.length; 
        }else{
            document.querySelector(".calendarData__img").innerHTML = "<img src='SVG/calendar-icon.svg' alt='' width='30'>";
            return ;
        }
        document.querySelector(".calendarData__img").append(a);
    }
    }
}
//885726264908-sl1e32dnbju7vo78ss1flaplr86sasdg.apps.googleusercontent.com