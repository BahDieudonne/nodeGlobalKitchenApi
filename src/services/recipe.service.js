import Recipe from "../models/recipe.model.js";

// Business Logic for;
// 1: Create a new recipe
export const addRecipe = async (recipeData) => {
    if (recipeData.cookingTime <= 0) {
        throw new Error("Cooking Time cannot be a negative number or zero");
    }

    const recipe = new Recipe(recipeData);
    return await recipe.save();
};

// 2: Retrieve recipes
export const getRecipes = async (matchFilter) => {
    return await Recipe.find(matchFilter);
};

// 3: Update a recipe by ID
export const modifyRecipe = async (id, updateData) => {
    if (updateData.cookingTime != undefined && updateData.cookingTime <= 0) {
        throw new Error ("Cooking Time must be a positive number");
    }

    return await Reciepe.finfByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true
    });
};

// 4: Delete a recipe by ID
export const removeRecipe = async (id) => {
    return await Recipe.findByIdAndDelete(id);
};