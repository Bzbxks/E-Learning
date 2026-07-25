from deep_translator import GoogleTranslator
import sys

try:
    translated = GoogleTranslator(source='auto', target='km').translate("Hello world")
    print(f"Success: {translated}")
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
