/**
 * Utility: Sustainability Score Calculator
 * 
 * THE MATH EXPLAINED:
 * We use a weighted formula to calculate a product's "Eco-Score" out of 100.
 *
 * Formula: Score = (MaterialScore * 0.65) - (DistancePenalty * 0.35)
 *
 * 1. Material Score (65% Weight): 
 *    This represents the sustainability of the raw materials (e.g., organic cotton, 
 *    recycled plastic). Higher is better. We weigh this heavily (65%) because 
 *    material sourcing is often the largest factor in environmental impact.
 * 
 * 2. Distance Penalty (35% Weight):
 *    This represents the carbon emissions associated with shipping the product 
 *    from its origin to the user. Higher distance = higher penalty. We deduct 
 *    this from the overall score, scaled by 35%.
 *
 * Example:
 * A product with perfect materials (100) but high shipping distance penalty (50):
 * Score = (100 * 0.65) - (50 * 0.35) = 65 - 17.5 = 47.5 / 100
 */

export function calculateScore(materialScore: number, distancePenalty: number): number {
  const weightMaterial = 0.65;
  const weightDistance = 0.35;

  let score = (materialScore * weightMaterial) - (distancePenalty * weightDistance);
  
  // Bound the score between 0 and 100
  score = Math.max(0, Math.min(100, score));
  
  // Return the score rounded to one decimal place
  return Math.round(score * 10) / 10;
}
