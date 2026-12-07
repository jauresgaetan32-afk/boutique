from django.db import models

from fournisseur.models import Fournisseur
from produit.models import Produit

# Create your models here.
class MovementStock(models.Model):
    class Choice(models.TextChoices):
        ENTRE = 'Entre'
        SORTIE = 'Sortie'
        AJUSTEMENT = 'Ajustement'
    produit = models.ForeignKey(Produit, on_delete=models.CASCADE, related_name='stock_produit')
    type = models.CharField(max_length=10, choices=Choice.choices, default=Choice.ENTRE)
    quantite = models.IntegerField(default=0)
    fournisseur = models.ForeignKey(Fournisseur, on_delete=models.CASCADE, related_name='stock_fournisseur')
    prix_achat_unitaire = models.IntegerField(default=0)
    date = models.DateTimeField(auto_now_add=True)
    note = models.IntegerField(default=2)

    def __str__(self):
        return self.produit.name