from django.db import models

from vente.models import Vente

# Create your models here.
class Paiement(models.Model):
    class Choice(models.TextChoices):
        ESPECES = 'En espece'
        MTN_MOMO = 'Par MTN MOMO'
        ORANGE_MONEY = 'Par ORANGE MONEY'
    vente = models.ForeignKey(Vente, on_delete=models.CASCADE, related_name='paiement')
    montant = models.IntegerField(default=0)
    mode = models.CharField(max_length=20, choices=Choice.choices, default=Choice.ESPECES)
    date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.vente.numero}"