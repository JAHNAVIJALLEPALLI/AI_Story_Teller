from django.contrib import admin
from django.urls import path
from app.views import GenerateStoryView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/generate-story/', GenerateStoryView.as_view(), name='generate_story'),
]