from langchain_google_genai import GoogleGenerativeAIEmbeddings
from config import GEMINI_API_KEY

embeddings = GoogleGenerativeAIEmbeddings(
    model="models/embedding-001",
    api_key=GEMINI_API_KEY
)