from django.db import models

from categorie.models import Category
from fournisseur.models import Fournisseur

# Create your models here.
class Produit(models.Model):
    name = models.CharField(max_length=15, blank=False, unique=True)
    reference = models.CharField(max_length=10, unique=True, blank=False)
    categorie = models.ForeignKey(Category, on_delete=models.CASCADE, related_name="categorie_produit")
    fournisseur = models.ForeignKey(Fournisseur, on_delete=models.CASCADE, related_name="fournisseur_produit")
    prix_achat = models.IntegerField(default=0)
    prix_vente = models.IntegerField(default=0)
    quantite = models.IntegerField(default=0)
    seuil_alert = models.IntegerField(default=0)
    actif = models.BooleanField(default=False)
    date_creation = models.DateField(auto_now_add=True)


    def __str__(self):
        return f"{self.name}"