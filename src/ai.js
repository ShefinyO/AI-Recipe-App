export async function getRecipeFromMistral(ingredientsArr) {
  try {
    const response = await fetch("/.netlify/functions/getRecipe", {
      method: "POST",
      body: JSON.stringify({ ingredients: ingredientsArr }),
    });

    const data = await response.json();
    if (response.ok) {
      return data.recipe;
    } else {
      throw new Error(data.error);
    }
  } catch (err) {
    console.error("Error:", err.message);
    return null;
  }
}