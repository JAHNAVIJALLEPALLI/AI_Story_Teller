from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import Story
import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel(model_name="models/gemini-1.5-flash")

class GenerateStoryView(APIView):
    def post(self, request):
        age_group = request.data.get("age_group")
        genre = request.data.get("genre")
        custom_genre = request.data.get("custom_genre", "")
        final_genre = custom_genre.strip() or genre
        prompt = f"Write a short, fun, age-appropriate story for {age_group} year-old children in the '{final_genre}' genre."
        try:
            response = model.generate_content(prompt)
            story_text = response.text
            Story.objects.create(age_group=age_group, genre=final_genre, story_text=story_text)
            return Response({
                "story": story_text,
                "age_group": age_group,
                "genre": final_genre
            })
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)