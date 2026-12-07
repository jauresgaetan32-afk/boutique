from random import choice

from django.db import models

from client.models import Client

# Create your models here.
class Vente(models.Model):
    class STATUS_CHOICE (models.TextChoices):
        VALIDE = 'Validee'
        ANNULE = 'Annule'
    numero = models.CharField(max_length=10, unique=True, blank=False)
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name='client_vente')
    date_vente = models.DateField(auto_now_add=True)
    total = models.BigIntegerField(default=0)
    status = models.CharField(max_length=10, choices=STATUS_CHOICE.choices, default=STATUS_CHOICE.VALIDE)

    def __str__(self):
        return f"{self.client.name}-{self.numero}"