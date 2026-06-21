import pandas as pd
from sklearn.ensemble import IsolationForest, RandomForestClassifier
import joblib
import os

MODEL_DIR = os.path.join(os.path.dirname(__file__), "models")

class MLEngine:
    def __init__(self):
        self.iforest = None
        self.rf = None
        
        if not os.path.exists(MODEL_DIR):
            os.makedirs(MODEL_DIR)
            
        self.iforest_path = os.path.join(MODEL_DIR, "iforest.pkl")
        self.rf_path = os.path.join(MODEL_DIR, "rf.pkl")
        
        self.load_models()

    def load_models(self):
        if os.path.exists(self.iforest_path):
            self.iforest = joblib.load(self.iforest_path)
        if os.path.exists(self.rf_path):
            self.rf = joblib.load(self.rf_path)

    def train(self, df: pd.DataFrame):
        # Features needed: duration_days, renewal_count, criticality, risk_score
        
        features = ["duration_days", "renewal_count", "criticality", "risk_score"]
        X = df[features]
        
        # 1. Isolation Forest for Anomaly Detection
        self.iforest = IsolationForest(contamination=0.05, random_state=42)
        self.iforest.fit(X)
        joblib.dump(self.iforest, self.iforest_path)
        
        # 2. Random Forest for Risk Categorization
        # Let's assume the labels for RF are based on some expert rule for training
        # 0: Low, 1: Medium, 2: High, 3: Critical
        def map_risk(row):
            if row['risk_score'] > 80: return 3
            elif row['risk_score'] > 60: return 2
            elif row['risk_score'] > 30: return 1
            else: return 0
            
        y = df.apply(map_risk, axis=1)
        self.rf = RandomForestClassifier(n_estimators=100, random_state=42)
        self.rf.fit(X, y)
        joblib.dump(self.rf, self.rf_path)

    def predict(self, duration_days, renewal_count, criticality, risk_score):
        if not self.iforest or not self.rf:
            return {"anomaly_probability": 0.0, "risk_category": "UNKNOWN"}
            
        import numpy as np
        X_infer = pd.DataFrame([{
            "duration_days": duration_days,
            "renewal_count": renewal_count,
            "criticality": criticality,
            "risk_score": risk_score
        }])
        
        # Isolation forest: lower score means more anomalous.
        # Let's map score to a probability 0-1
        score_samples = self.iforest.score_samples(X_infer)[0]
        # score_samples is roughly -0.5 to 0. We'll normalize it to 0-1 for probability
        # Let's assume -0.8 is highly anomalous, 0 is normal.
        prob = min(max((0 - score_samples) / 0.8, 0.0), 1.0)
        
        rf_pred = self.rf.predict(X_infer)[0]
        categories = {0: "LOW", 1: "MEDIUM", 2: "HIGH", 3: "CRITICAL"}
        
        return {
            "anomaly_probability": float(prob),
            "risk_category": categories.get(rf_pred, "UNKNOWN")
        }

ml_engine = MLEngine()
