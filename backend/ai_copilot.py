import os
import google.generativeai as genai

# Configure the Gemini API with the key from environment
genai.configure(api_key=os.environ.get("GEMINI_API_KEY", ""))

def generate_risk_narrative(
    policy_name: str,
    exception_type: str,
    justification: str,
    duration_days: int,
    risk_level: str,
    system_impacted: str
) -> dict:
    # If no API key is provided, return a simulated high-quality response
    if not os.environ.get("GEMINI_API_KEY"):
        return simulate_ai_response(policy_name, exception_type, justification, duration_days, risk_level, system_impacted)
    
    try:
        model = genai.GenerativeModel('gemini-1.5-pro')
        
        prompt = f"""
        You are an enterprise AI Governance Risk Copilot. Analyze the following policy exception and provide a structured JSON response.
        
        Exception Details:
        - Policy: {policy_name}
        - Type: {exception_type}
        - Justification provided by user: {justification}
        - Duration Active (Days): {duration_days}
        - Current Computed Risk Level: {risk_level}
        - System Impacted: {system_impacted}
        
        Provide the output in exactly this JSON format (no markdown code blocks, just raw JSON):
        {{
            "risk_narrative": "A 2-3 sentence executive summary of why this exception is risky.",
            "business_impact": "1-2 sentences on how this affects business operations or agility.",
            "compliance_impact": "1-2 sentences on what frameworks (e.g., NIST, GDPR) this might violate.",
            "recommended_action": "A clear, actionable recommendation (e.g., Revoke immediately, Review in 30 days, Implement compensating control XYZ)."
        }}
        """
        
        response = model.generate_content(prompt)
        text = response.text.strip()
        if text.startswith("```json"):
            text = text[7:-3]
        elif text.startswith("```"):
            text = text[3:-3]
            
        import json
        result = json.loads(text)
        return result
        
    except Exception as e:
        print(f"Gemini API error: {e}")
        return simulate_ai_response(policy_name, exception_type, justification, duration_days, risk_level, system_impacted)

def simulate_ai_response(policy_name, exception_type, justification, duration_days, risk_level, system_impacted):
    narrative = f"This {exception_type} exception against {policy_name} on {system_impacted} has been active for {duration_days} days. It carries a {risk_level} risk level."
    
    if duration_days > 365:
        narrative += " The extended duration significantly increases the attack surface and indicates potential Exception Debt."
    
    return {
        "risk_narrative": narrative,
        "business_impact": f"Allows continued operations on {system_impacted} without disruption, but introduces operational risk due to unmitigated policy deviation.",
        "compliance_impact": "Potential violation of NIST AC-2 and GDPR Article 25 principles if compensating controls are not strictly enforced.",
        "recommended_action": "Immediate executive review required." if risk_level in ["CRITICAL", "HIGH"] else "Monitor and review within 90 days."
    }
