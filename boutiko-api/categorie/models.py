from django.db import models

# Create your models here.

class Category(models.Model):
    name = models.CharField(max_length=15, unique=True, blank=False)
    description = models.TextField()

    def __str__(self):
        return f"{self.name}"