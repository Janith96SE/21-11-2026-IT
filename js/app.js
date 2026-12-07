



function btnSearchOnAction(){

    const cityName = document.getElementById("EnterCity").value;

fetch(`${baseURL}/current.json?key=${ApiKey}&q=${cityName}`).
then(response => response.json()).
then(data => {

    console.log(data);

    document.getElementById('weather-info').innerHTML=`
    
    <div>
          <center><h1>Weather Information</h1> </center>
     <h2>Location : ${data.location.name},${data.location.region},${data.location.country}</h2>
     <h2>Temperature :${data.current.temp_c}°C</h2>
     <img src="${data.current.condition.icon}" alt="Weather Icon">
     <h2>Current Condition:${data.current.condition.text}</h2>





       </div>
    


    `

 resetOnAction()

});
}

function resetOnAction(){

    document.getElementById("EnterCity").value="";

}