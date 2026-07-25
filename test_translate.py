from googletrans import Translator
import sys

try:
    translator = Translator()
    result = translator.translate('Hello world', dest='km')
    print(f"Success: {result.text}")
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
