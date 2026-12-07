// Formate un nombre en prix FCFA (ex: 45500 -> "45 500 FCFA")
export const formatPrix = (montant: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(montant) + ' FCFA';
};

// Formate une date simple
export const formatDate = (date: string | Date): string => {
  return new Date(date).toLocaleDateString('fr-FR');
};