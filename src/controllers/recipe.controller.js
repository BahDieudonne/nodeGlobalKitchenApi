import * as recipeService from '../services/recipe.service.js';

// Handles POST
export const createRecipe = async (req, res, next) => {
    try {
        const newRecipe = await recipeService.addRecipe(req.body);
        res.status(201).json({ success: true, data: newRecipe });
    } catch (error) {
        next(error); // Forwards any errors to the handler inside app.js
    }
};

// Handles GET
export const getAllRecipes = async (req, res, next) => {
    try {
        let matchFilter = {};
        
        // Catch optional category from query parameters
        if (req.query.category) {
            matchFilter.category = req.query.category;
        }
        
        const recipes = await recipeService.getRecipes(matchFilter);
        res.status(200).json({ success: true, data: recipes });
    } catch (error) {
        next(error);
    }
};

// Handles PATCH recipe using the recipe's id
export const updateRecipe = async (req, res, next) => {
    try {
        const updatedRecipe = await recipeService.modifyRecipe(req.params.id, req.body);
        if (!updatedRecipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }
        res.status(200).json({ success: true, data: updatedRecipe });
    } catch (error) {
        next(error);
    }
};

// Handles DELETE recipe using the recipe's id
export const deleteRecipe = async (req, res, next) => {
    try {
        const deletedRecipe = await recipeService.removeRecipe(req.params.id);
        if (!deletedRecipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }
        res.status(200).json({ success: true, message: "Recipe removed successfully" });
    } catch (error) {
        next(error);
    }
};