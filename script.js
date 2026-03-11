function calculate(){

var total = document.getElementById("total").value;
var attended = document.getElementById("attended").value;

var percentage = (attended/total)*100;

document.getElementById("result").innerHTML =
"Attendance Percentage: " + percentage.toFixed(2) + "%";

}
