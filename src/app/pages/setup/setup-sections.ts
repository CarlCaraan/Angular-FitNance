import { SetupField, SetupSection } from '../../models/setup/setup';

// Limits match the API validation and the column sizes in the database.
const name = (key: string, maxLength: number): SetupField => ({
  key,
  label: 'Name',
  type: 'text',
  required: true,
  maxLength,
});

const description = (maxLength: number): SetupField => ({
  key: 'description',
  label: 'Description',
  type: 'text',
  maxLength,
});

export const SETUP_SECTIONS: SetupSection[] = [
  {
    resource: 'ActivityLevel',
    title: 'Activity Levels',
    itemName: 'activity level',
    hint: 'The factor multiplies BMR to get daily calories burned (TDEE).',
    idKey: 'activityLevelId',
    fields: [
      name('activityLevelName', 100),
      {
        key: 'activityFactor',
        label: 'Activity factor',
        type: 'number',
        required: true,
        min: 1,
        max: 5,
        step: 'any',
      },
      description(250),
    ],
  },
  {
    resource: 'NutritionGoals',
    title: 'Fitness Goals',
    itemName: 'fitness goal',
    hint: 'Calorie, protein and fat values set the daily targets. Carbs take the remaining calories.',
    idKey: 'goalId',
    fields: [
      name('goalName', 100),
      {
        key: 'calorieAdjustment',
        label: 'Calorie adjustment (kcal)',
        type: 'number',
        required: true,
        min: -5000,
        max: 5000,
        step: '0.01',
      },
      {
        key: 'proteinPerKg',
        label: 'Protein per kg (g)',
        type: 'number',
        required: true,
        min: 0,
        max: 10,
        step: '0.01',
      },
      {
        key: 'fatPercentage',
        label: 'Fat (% of calories)',
        type: 'number',
        required: true,
        min: 0,
        max: 100,
        step: '0.01',
      },
      {
        key: 'carbPercentage',
        label: 'Carbs (%, reference only)',
        type: 'number',
        min: 0,
        max: 100,
        step: '0.01',
      },
      description(500),
    ],
  },
  {
    resource: 'FoodCategories',
    title: 'Food Categories',
    itemName: 'food category',
    hint: 'Choices for the category of a food.',
    idKey: 'categoryId',
    fields: [name('categoryName', 100), description(250)],
  },
  {
    resource: 'ServingUnits',
    title: 'Serving Units',
    itemName: 'serving unit',
    hint: 'Choices for the serving unit of a food.',
    idKey: 'servingUnitId',
    fields: [name('servingUnitName', 30), description(150)],
  },
  {
    resource: 'MealTypes',
    title: 'Meal Types',
    itemName: 'meal type',
    hint: 'Meal type suggestions in a meal plan, listed by sort order.',
    idKey: 'mealTypeId',
    fields: [
      name('mealTypeName', 50),
      {
        key: 'sortOrder',
        label: 'Sort order',
        type: 'number',
        required: true,
        min: 1,
        max: 999,
        step: '1',
      },
      description(250),
    ],
  },
];
