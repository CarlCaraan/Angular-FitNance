export interface ActivityLevel {
  activityLevelId: string;
  activityLevelName: string;
  activityFactor?: number;
  description: string;
}

export interface FoodCategories {
  categoryId: String;
  categoryName: String;
  description: String;
}

export interface NutritionGoals {
  goalId: string;
  goalName: string;
  calorieAdjustment?: number | null;
  proteinPerKg?: number | null;
  fatPercentage?: number | null;
  carbPercentage?: number | null;
  description: string;
}

export interface ServingUnits {
  servingUnitId: String;
  servingUnitName: String;
  description: String;
}

export interface MealType {
  mealTypeId: string;
  mealTypeName: string;
  sortOrder: number;
  description: string | null;
}

// A row of any Setup_* table, as used by the generic Setup page.
export type SetupRecord = Record<string, string | number | null>;

export interface SetupField {
  key: string;
  label: string;
  type: 'text' | 'number';
  required?: boolean;
  maxLength?: number;
  min?: number;
  max?: number;
  step?: string;
}

export interface SetupSection {
  // API controller name
  resource: string;
  title: string;
  // Singular name used in dialogs and messages
  itemName: string;
  hint: string;
  idKey: string;
  // The first field is always the name
  fields: SetupField[];
}
