from datetime import datetime

def calculate_duration_factor(request_date: datetime, expiry_date: datetime) -> int:
    if not expiry_date:
        return 5 # Max risk for no expiry
    
    duration_days = (expiry_date - request_date).days
    if duration_days > 365:
        return 5
    elif duration_days > 180:
        return 4
    elif duration_days > 90:
        return 3
    elif duration_days > 30:
        return 2
    else:
        return 1

def calculate_risk_score(
    policy_criticality: int, # 1-5
    duration_days: int, # days
    renewal_count: int,
    user_exception_count: int, # how many exceptions this user has
    business_impact: int, # 1-5
    compliance_impact: int # 1-5
) -> float:
    # Normalize inputs to 0-1 scale for the factors
    # Criticality 1-5 -> mapped to max 20 pts (e.g. 5/5 * 20 = 20)
    
    # 1. Policy Criticality * 20
    score_criticality = (policy_criticality / 5.0) * 20
    
    # 2. Duration Factor * 15
    duration_factor = 1
    if duration_days > 365: duration_factor = 5
    elif duration_days > 180: duration_factor = 4
    elif duration_days > 90: duration_factor = 3
    elif duration_days > 30: duration_factor = 2
    
    score_duration = (duration_factor / 5.0) * 15
    
    # 3. Renewal Factor * 15
    ren_factor = min(renewal_count, 5) # Cap at 5
    score_renewal = (ren_factor / 5.0) * 15
    
    # 4. Exception Frequency * 10
    freq_factor = min(user_exception_count, 10)
    score_freq = (freq_factor / 10.0) * 10
    
    # 5. Business Impact * 20
    score_biz = (business_impact / 5.0) * 20
    
    # 6. Compliance Impact * 20
    score_comp = (compliance_impact / 5.0) * 20
    
    total_score = score_criticality + score_duration + score_renewal + score_freq + score_biz + score_comp
    
    return min(max(total_score, 0), 100)

def get_risk_level(score: float) -> str:
    if score <= 30:
        return "LOW"
    elif score <= 60:
        return "MEDIUM"
    elif score <= 80:
        return "HIGH"
    else:
        return "CRITICAL"
