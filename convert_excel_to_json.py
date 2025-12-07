#!/usr/bin/env python3
"""Convierte 'datos.xlsx' (hoja por defecto) a 'datos.json'.
Ejecutar: python convert_excel_to_json.py
Requiere: pandas (pip install pandas openpyxl)
"""
import pandas as pd
from pathlib import Path
path = Path(__file__).parent
xlsx = path / "datos.xlsx"
out = path / "datos.json"
if not xlsx.exists():
    print("No se encontró datos.xlsx en", xlsx)
    raise SystemExit(1)
df = pd.read_excel(xlsx, dtype=str)
# Normalizar columnas: eliminar NaN y convertir a cadenas
df = df.fillna('')
# Escribimos JSON como lista de objetos
out.write_text(df.to_json(orient='records', force_ascii=False, indent=2), encoding='utf-8')
print("Generado", out)
