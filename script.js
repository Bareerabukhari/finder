const drinkInput = document.getElementById("drinkName");
const searchBtn = document.getElementById("searchBtn");
const randomBtn = document.getElementById("randomBtn");
const resultDiv = document.getElementById("result");
const resultCard= document.getElementById("resultCard");
  
const showLoading = () => {
  resultCard.style.display = "block";   
  resultDiv.innerHTML = "Loading...";
  }

  const showCocktail = (data) => {
  const drink = data.drinks ? data.drinks[0]: null; 

  if (!drink) {
    resultCard.style.display = "block";
    resultDiv.innerHTML = "<p style='color:red;'>No cocktail found!</p>";
    return;
  }

  let ingredientsArr = [];
  for (let i = 1; i <= 15; i++) {
    let ingredient = drink[`strIngredient${i}`];
    let measure = drink[`strMeasure${i}`];

    if (ingredient) {
      ingredientsArr.push(`${ingredient} - ${measure || ""}`);
    }
  }
  let ingredientsList = ingredientsArr
    .map(item => `<li>${item}</li>`)
    .join("");

resultCard.style.display = "block";
resultDiv.innerHTML = `
  <div class="result-image">
    <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
  </div>
  <div class="result-content">
    <h2>${drink.strDrink}</h2>
    <h3>Ingredients:</h3>
    <ul>${ingredientsList}</ul>
    <h3>Instructions:</h3>
    <p>${drink.strInstructions}</p>
  </div>
`;
  }
 
const searchCocktailName = async() => {
  const drinkName = drinkInput.value;
  if (!drinkName){
     resultCard.style.display = "block";
    resultDiv.innerHTML = "<p style='color:red;'>Please enter a drink name!</p>";
    return;
  }
  try{
    showLoading();
    const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${drinkName}`);
    const cocktailName = await response.json();
    showCocktail(cocktailName);
  }
  catch(error){
    console.error("Error fetching cocktail:", error);
    resultCard.style.display = "block";
    resultDiv.innerHTML = "<p style='color:red;'>Please enter a drink name!</p>";
  }
}

const randomCocktail = async () => {
  try{
     showLoading(); 
    const response = await fetch("https://www.thecocktaildb.com/api/json/v1/1/random.php");
    const randomName = await response.json();
    showCocktail(randomName);
  }
  catch(error){
     console.error("Error fetching random cocktail:", error);
    resultCard.style.display = "block";
    resultDiv.innerHTML = "<p>Something went wrong. Please try again later.</p>";
  }
}

searchBtn.addEventListener("click",searchCocktailName);
randomBtn.addEventListener("click",randomCocktail);

drinkInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        searchCocktailName();
      }
    });







