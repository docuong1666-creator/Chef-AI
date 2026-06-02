import React from "react"
import IngredientsList from "./IngredientsList.jsx"
import AIRecipe from "./AIRecipe.jsx"
import { getRecipeFromLlama } from "./ai.js"


export default function Main() {

    const [ingredients, setIngredients] = React.useState([])
    const [recipe, setRecipe] = React.useState(false)
    const [chefRecipe, setChefRecipe] = React.useState(null)

    async function getRecipe() {
        console.log("getRecipe called")
        console.log("ingredients:", ingredients)
        const recipe = await getRecipeFromLlama(ingredients)
        console.log("recipe:", recipe)
        setChefRecipe(recipe)
        setRecipe(true)
    }

    const ingredientsListItems = ingredients.map(ingredient => (<li key={ingredient}>{ingredient}</li>))

    function addIngredient(formData) {
       const newIngredient = formData.get("ingredient")
       setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }

    function toggleRecipeShown() {
        setRecipe(prevRecipe => !prevRecipe)
    }

    return (
        <main>
            <form action={addIngredient} className="add-ingredient-form"> 
                <input type="text" placeholder="e.g. oregano" aria-label="Add ingredient" name="ingredient" />
                <button>Add ingredient</button>
            </form>

            {ingredients.length > 0 &&
                <IngredientsList ingredients={ingredients} getRecipe={getRecipe} />}
            
            {recipe 
            ? <AIRecipe recipe={chefRecipe} />
            : null}
        </main>
    )
}