 function convertToFahrenheit(){
    let celcius = document.getElementById(celciusInput).value;
    if (celcius ===""){
        alert("please enter a tempreture in the celsius");
        return;
    }
    let fahrenheit = (celcius*9/5)+32;
    document.getElementById("result").innerHTML="Tempreture in the Fahrenheit : " + fahrenheit;

 }