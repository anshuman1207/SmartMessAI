import math

def norm_pdf(x):
    return (1.0 / math.sqrt(2 * math.pi)) * math.exp(-0.5 * x**2)

def norm_cdf(x):
    return 0.5 * (1 + math.erf(x / math.sqrt(2)))

def get_z_score(service_level):
    # Simple lookup for common service levels
    if service_level >= 0.99: return 2.33
    if service_level >= 0.95: return 1.645
    if service_level >= 0.90: return 1.28
    if service_level >= 0.85: return 1.04
    if service_level >= 0.80: return 0.84
    return 0.0

def optimize_cooking(
    food_prepared: int, 
    actual_meals_served: int, 
    predicted_meals: int,
    meal_type: str,
    cost_per_meal_inr: float,
    shortage_probability_threshold: float = 0.05
) -> dict:
    """
    Stochastic Optimization Problem: Minimizes expected food waste subject to service-level constraints.
    Calculates detailed waste metrics, cost impacts, and optimization recommendations.
    """
    # 1. Historical/Current Shift Waste (Deterministic)
    excess_meals = max(0, food_prepared - actual_meals_served)
    waste_percentage = round((excess_meals / food_prepared) * 100, 2) if food_prepared > 0 else 0
    waste_kg = round(excess_meals * 0.45, 2) # Assume 0.45kg per meal for kg calculation
    
    if waste_percentage >= 20:
        waste_level = "critical"
        alert = True
    elif waste_percentage >= 10:
        waste_level = "warning"
        alert = True
    else:
        waste_level = "normal"
        alert = False
        
    wasted_cost_inr = excess_meals * cost_per_meal_inr
    potential_savings_inr = wasted_cost_inr
    projected_monthly_savings_inr = potential_savings_inr * 60 # Assume 2 meals/day * 30 days
    
    # 2. Stochastic Optimization (Newsvendor Model) for Next Shift
    # Assuming demand follows N(mu, sigma^2) where mu is predicted_meals and sigma is 10% of mu
    mu = float(predicted_meals)
    sigma = max(1.0, mu * 0.10)
    
    service_level = 1.0 - shortage_probability_threshold
    z_score = get_z_score(service_level)
    
    # Q = optimal preparation quantity ensuring P(Demand > Q) <= shortage_probability_threshold
    optimal_q = math.ceil(mu + z_score * sigma)
    
    # Calculate analytic expected food waste (overage) using Normal loss function
    # E[Waste] = (Q - mu)*Phi(Z) + sigma*phi(Z)  where Z = (Q - mu)/sigma
    z_val = (optimal_q - mu) / sigma
    expected_waste_meals = (optimal_q - mu) * norm_cdf(z_val) + sigma * norm_pdf(z_val)
    expected_waste_kg = expected_waste_meals * 0.45
    
    recommendations = []
    if alert:
        if waste_level == "critical":
            recommendations.append(f"🔴 CRITICAL: {waste_percentage}% waste detected. Immediate action required.")
        else:
            recommendations.append(f"⚠️ WARNING: {waste_percentage}% waste detected.")
            
        recommendations.append(f"✂️ Mathematically optimal reduction: cap tomorrow's preparation at {max(0, optimal_q)} meals considering {shortage_probability_threshold*100}% shortage risk.")
        
    recommendations.extend([
        f"🎯 Stochastic optimal production quantity: {optimal_q} meals (minimizes waste while maintaining {service_level*100}% service level).",
        "📋 Expected structural waste built into model to maintain service level: {:.2f} meals.".format(expected_waste_meals),
        "💡 Consider dynamic batch cooking: cook 70% upfront, rest on demand."
    ])
    
    return {
        "waste_summary": {
            "food_prepared": food_prepared,
            "actual_served": actual_meals_served,
            "excess_meals": excess_meals,
            "waste_kg": waste_kg,
            "waste_percentage": waste_percentage,
            "waste_level": waste_level
        },
        "cost_impact": {
            "wasted_cost_inr": wasted_cost_inr,
            "potential_savings_inr": potential_savings_inr,
            "projected_monthly_savings_inr": projected_monthly_savings_inr,
            "cost_per_meal_inr": cost_per_meal_inr
        },
        "optimization": {
            "suggested_preparation_next_shift": optimal_q,
            "optimal_preparation_this_shift": actual_meals_served,
            "overproduction_gap": excess_meals
        },
        "stochastic_model": {
            "demand_mean_mu": mu,
            "demand_std_sigma": round(sigma, 2),
            "target_service_level": service_level,
            "shortage_probability_constraint": shortage_probability_threshold,
            "optimal_production_quantity_Q": optimal_q,
            "expected_structural_waste_meals": round(expected_waste_meals, 2),
            "expected_structural_waste_kg": round(expected_waste_kg, 2),
            "marginal_waste_probability": round(norm_cdf(z_val), 3),
            "cost_sensitivity_inr": round(cost_per_meal_inr * (1 + z_score * 0.1), 2)
        },
        "recommendations": recommendations,
        "alert": alert,
        "meal_type": meal_type
    }
