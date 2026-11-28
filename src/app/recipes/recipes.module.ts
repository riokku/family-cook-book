import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { AddRecipeComponent } from "./add-recipe/add-recipe.component";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DragDropModule } from '@angular/cdk/drag-drop';

import { RecipesRoutingModule } from "./recipes-routing.module";
import { RecipesComponent } from "./recipes.component";
import { SharedModule } from "../shared/shared.module";
import { CommonModule } from "@angular/common";
import { AllRecipesComponent } from './all-recipes/all-recipes.component';
import { RecipeComponent } from "./recipe/recipe.component";
import { SlugGeneratorPipe } from "../shared/pipes/slug-generator.pipe";
import { RecipeEditComponent } from "./recipe-edit/recipe-edit.component";
import { IngredientAmountConverterPipe } from "../shared/pipes/ingredient-amount-converter.pipe";
import { LowerFirstLetterPipe } from "../shared/pipes/lower-first-letter.pipe";
import { IngredientSanitizerPipe } from "../shared/pipes/single-quantity-check.pipe";
import { IngredientAmountComponent } from "../shared/ingredient-amount/ingredient-amount.component";
import { RelatedRecipesComponent } from "./related-recipes/related-recipes.component";
import { FitWrappedTextDirective } from "../shared/directives/fit-wrapped-text.directive";

@NgModule(
  {
    declarations: [
      RecipeComponent,
      RecipesComponent,
      AddRecipeComponent,
      AllRecipesComponent,
      RecipeEditComponent,
      SlugGeneratorPipe,
      IngredientAmountConverterPipe,
      LowerFirstLetterPipe,
      IngredientSanitizerPipe,
      IngredientAmountComponent,
      RelatedRecipesComponent,
      FitWrappedTextDirective
    ],
    imports: [
      CommonModule,
      RouterModule,
      RecipesRoutingModule,
      FormsModule,
      ReactiveFormsModule,
      DragDropModule,
      SharedModule
    ]
  }
)
export class RecipesModule {

}
