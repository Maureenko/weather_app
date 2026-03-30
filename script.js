async function getLocation() {
    const submitBtn = document.getElementById('submitBtn');

    submitBtn.addEventListener('click', async () => {
        const userLocation = document.getElementById('userLocation').value;

        if (userLocation) {
            try {
                const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${userLocation}?unitGroup=metric&key=24Y6S9KT7JLYFM723LGHWF4KE`);
                if (!response.ok) {
                    throw new Error('Failed to fetch weather data');
                }

                const weatherData = await response.json();

                console.log(weatherData);

                document.getElementById('weatherData').innerHTML = `
                    Temperature: ${weatherData.currentConditions.temp}°C
                    <br>Conditions: ${weatherData.currentConditions.conditions}
                    <br>Location: ${weatherData.resolvedAddress}
                    `;
            }catch (error){
                console.error("Error fetching weather data: ", error);
            }
        } else {
            console.log('Please enter a location');
        }
    });
}
getLocation();