import pandas as pd
from pathlib import Path

DATA_PATH = Path(__file__).parent.parent / "data" / "sample_data.csv"

def load_data():
    """Load sample historical data."""
    return pd.read_csv(DATA_PATH)
