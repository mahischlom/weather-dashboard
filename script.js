async function getWeather(){

let city=document.getElementById("city").value;

let url=
`https://wttr.in/${city}?format=%t`;

let response=await fetch(url);

let data=await response.text();

document.getElementById("result").innerHTML=
"Temperature : "+data;
}