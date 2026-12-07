from django.db import models

# Create your models here.
class Fournisseur(models.Model):
    name = models.CharField(max_length=100, blank=False)
    telephone = models.CharField(max_length=15, unique=True)
    adresse = models.CharField(max_length=25)


    def __str__(self):
        return f"{self.name}"