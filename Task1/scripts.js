
const search_form = document.getElementById("search-form");

search_form.addEventListener("submit",async (e)=>{
    try{
        e.preventDefault();
        let location = document.getElementById("location-input").value;
    
        // locations is array having geographical data of all locations having same name as 
        // submitted by user
        const locations = await geo_info(location);
        console.log(locations); //debug

        console.log("\n\n"); //debug
    
        // iterate over all the matching locations
        for (const place of locations){
            // result is array of weather data variables
            const result = await weather_data(place.latitude, place.longitude);
            // TODO: display the result in appropriate format in the same page by DOM manipulation and 
            // adding innerHTML elements in the div
            console.log(result) //debug
        }
    } catch (error) {
        console.error("Error:", error);
    }
})

// returns the weather data as array by processing a weather api
async function weather_data(latitude, longitude){

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
    const response = await fetch(url);
    const data = await response.json();
    return data;
}

// returns the geographical info of the location as an array using an api
async function geo_info(location){
    // get the latitude and longitude of the location given using a separate api
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${location}&count=10&language=en&format=json`;
    const response = await fetch(url);
    const data = await response.json();

    const results = data.results || [];
    const exactMatch = results.filter(place=>
        place.name.toLowerCase() == location.trim().toLowerCase()
    );
    return exactMatch;

}