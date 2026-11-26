async function searchMeal() {
    let name = document.getElementById("search").value.trim();
    let result = document.getElementById("result");
    if (name === "") {
        result.innerHTML = "Please enter a meal name";
        return;
    }
    let url = "https://www.themealdb.com/api/json/v1/1/search.php?s=" + encodeURIComponent(name);
    try {
        let response = await fetch(url);
        let data = await response.json();
        result.innerHTML = "";
        if (data.meals == null) {
            result.innerHTML = "No meals found";
        } else {
            let meals = data.meals.slice(0, 5);
            for (let meal of meals) {
                result.innerHTML += `
                    <div class="meal">
                        <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                        <h3>${meal.strMeal}</h3>
                    </div>
                `;
            }
        }
    } catch (error) {
        result.innerHTML = "Unable to load meals";
    }
}
