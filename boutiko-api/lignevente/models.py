from django.db import models

from produit.models import Produit
from vente.models import Vente

# Create your models here.
class LigneVente(models.Model):

    quantite = models.IntegerField(default=0)
    produit = models.ForeignKey(Produit, on_delete=models.CASCADE, related_name='ligne_produit')
    vente = models.ForeignKey(Vente, on_delete=models.CASCADE, related_name='ligne_vente')
    prix_unitaire = models.IntegerField(default=0)
    prix_achet_unitaire = models.IntegerField(default=0)

    def __str__(self):
        return f"{self.vente}"