import express from 'express';
import * as recipeController from '../controllers/recipe.controller.js';

const router = express.Router();

// Define endpoint maps
router.post('/', recipeController.createRecipe);
router.get('/', recipeController.getAllRecipes);
router.patch('/:id', recipeController.updateRecipe);
router.delete('/:id', recipeController.deleteRecipe);

export default router;