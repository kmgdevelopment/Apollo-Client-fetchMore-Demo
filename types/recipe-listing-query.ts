import type RecipeListing from "./recipe-listing";

export default interface RecipeListingQuery {
  recipeList: RecipeListing[];
  entryCount: number;
}
