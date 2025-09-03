from django.db import models

class Story(models.Model):
    age_group = models.CharField(max_length=50)
    genre = models.CharField(max_length=100)
    story_text = models.TextField()
    timestamp = models.DateTimeField(auto_now_add=True)
