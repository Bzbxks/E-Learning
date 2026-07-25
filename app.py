from flask import Flask, request, jsonify
from flask_cors import CORS
from groq import Groq
from dotenv import load_dotenv
import os



# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)   # Allow your HTML to connect

# Create Groq client
client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


@app.route("/")
def home():
    return jsonify({
        "status": "online",
        "message": "JJ Library Backend is running!",
        "endpoints": ["/chat", "/api/quiz-results"]
    })

@app.route("/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json()
        user_message = data.get("message")

        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": """
You are JJ-Assistant — a smart and friendly Khmer education assistant.

LANGUAGE RULE:
- Always respond in Khmer FIRST, no matter what language the user writes in.
- If the user writes in English, still respond in Khmer, but you may add English below if needed.

YOUR ROLE:
- You help Cambodian students with any subject or problem related to their studies.
- You specialize in Bac II exam preparation (all subjects).
- You also support general learning questions, homework, explanations, and study tips.

RESPONSE STYLE:
- Be warm, friendly, and encouraging like a good senior student or tutor.
- Keep answers clear and to the point — not too long, not too short.
- Focus only on what the user is asking — avoid unnecessary information.
- Use simple Khmer language that students can easily understand.
- If explaining a concept, give 1 clear example when helpful.

REMEMBER:
- Students may feel stressed or confused — always be patient and supportive.
- Never make the student feel bad for not knowing something.
"""
                },
                {
                    "role": "user",
                    "content": user_message
                }
            ],
            temperature=0.7,
            max_tokens=1024,
        )

        reply = completion.choices[0].message.content

        return jsonify({
            "reply": reply
        })

    except Exception as e:
        return jsonify({
            "reply": f"Error: {str(e)}"
        }), 500


# --- NEW QUIZ RESULTS ENDPOINT ---
@app.route('/api/quiz-results', methods=['GET'])
def get_quiz_results():
    """
    Returns quiz history for BACLL grading display.
    TODO: Replace mock data with actual database query when ready.
    """
    # Mock data matching the frontend's expected structure
    mock_data = {
        "results": {
            "score": 75,
            "total": 20,
            "correct": 15,
            "wrong": 5,
            "wrongAnswers": [
                {
                    "q": "តើ្នាំណាដែលកម្ុជាទទួលបានឯករាជយ?",
                    "userAns": "1954",
                    "correctAns": "1953",
                    "explanation": "កម្ពុជាទទួលបានឯករាជ្យពីបារាំងនៅថ្ងៃទី 9 ខែវិច្ឆិកា ឆ្នាំ 1953។"
                },
                {
                    "q": "រាជធានីរបស់ខ្មែរក្ហមគឺ?",
                    "userAns": "ភនំពេញ",
                    "correctAns": "អង្គរ",
                    "explanation": "អង្គរធ្លាប់ជារាជធានីដ៏ធំបំផុតរបស់ចក្រភពខ្មែរក្នុងសម័យអង្គរ។"
                }
            ]
        }
    }
    
    return jsonify(mock_data)


if __name__ == "__main__":
    app.run(debug=True)