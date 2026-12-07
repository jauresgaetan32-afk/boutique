from django.db import models

# Create your models here.
class Client(models.Model):
    name = models.CharField(max_length=50, blank=False)
    telephone = models.CharField(max_length=15, unique=True)
    plafond_credit = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.name}"