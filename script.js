const parcoursData = {
  permis_b_traditionnel: {
    label: "Permis B traditionnel",
    intro:
      "Parcours classique du permis B avec 3 offres. Les étapes restent proches, mais la prise en charge varie selon la formule choisie.",
    hasTransmission: true,
    offers: {
      serenite: {
        label: "Sérénité",
        pricing: {
          manuelle: "1800 €",
          automatique: "1400 €"
        },
        included: {
          manuelle: [
            "Frais de gestion administrative y compris ANTS (AIPC) : 70 €",
            "Évaluation initiale (1 h) : 33 €",
            "Code en salle avec enseignant 6 mois + en ligne 3 mois : 100 €",
            "Accompagnement à l'examen du code : 40 €",
            "Redevance examen code : 30 €",
            "Livret numérique : 20 €",
            "Conduite : 30 heures x 47 €",
            "Présentation à l'examen pratique : 47 €",
            "Demande de fabrication du permis (ANTS) : 50 €",
            "Heure supplémentaire si + de 30 heures : 47 €",
            "Au-delà de 20 heures, règlement selon le réellement consommé",
            "Tout compris, dans la limite d'une présentation aux examens"
          ],
          automatique: [
            "Frais de gestion administrative y compris ANTS (AIPC) : 70 €",
            "Évaluation initiale (1 h) : 40 €",
            "Code en salle avec enseignant + en ligne 3 mois : 100 €",
            "Accompagnement à l'examen du code : 40 €",
            "Redevance examen code : 30 €",
            "Livret numérique : 20 €",
            "Conduite : 20 heures x 50 €",
            "Présentation à l'examen pratique : 50 €",
            "Demande de fabrication du permis (ANTS) : 50 €",
            "Au-delà des 20 heures, heure supplémentaire : 50 €",
            "Tout compris, dans la limite d'une présentation à l'examen"
          ]
        }
      },
      essentiel: {
        label: "Essentiel",
        pricing: {
          manuelle: "1206 €",
          automatique: "910 €"
        },
        included: {
          manuelle: [
            "Frais de gestion administrative y compris ANTS (AIPC) : 70 €",
            "Évaluation initiale (1 h) : 40 €",
            "Code en ligne 3 mois : 40 €",
            "Livret numérique : 27 €",
            "Conduite : 20 heures x 49 €",
            "Présentation à l'examen pratique : 49 €",
            "Possibilité de suivre le code en salle avec enseignant : +70 €",
            "À votre charge : inscription examen du code",
            "À votre charge : redevance d'État de 30 €",
            "À votre charge : déplacement jusqu'au centre d'examen",
            "À votre charge : demande de fabrication du permis sur l'ANTS",
            "À partir de la 21e heure : 53 €"
          ],
          automatique: [
            "Frais de gestion administrative y compris ANTS (AIPC) : 70 €",
            "Évaluation initiale (1 h) : 45 €",
            "Code en ligne 3 mois : 40 €",
            "Livret numérique : 27 €",
            "Conduite : 13 heures x 52 €",
            "Présentation à l'examen pratique : 52 €",
            "Possibilité de suivre le code en salle avec enseignant : +70 €",
            "À votre charge : inscription examen du code",
            "À votre charge : redevance due à l'État pour le passage du code",
            "À votre charge : déplacement jusqu'au centre d'examen",
            "À votre charge : demande de fabrication du permis sur l'ANTS",
            "À partir de la 21e heure : 56 €"
          ]
        }
      },
      basique: {
        label: "Basique",
        pricing: {
          manuelle: "1146 €",
          automatique: "850 €"
        },
        included: {
          manuelle: [
            "Frais de gestion administrative hors ANTS : 50 €",
            "Évaluation initiale (1 h) : 40 €",
            "Livret numérique : 27 €",
            "Conduite : 20 heures x 49 €",
            "Présentation à l'examen pratique : 49 €",
            "À votre charge : demande d'inscription sur l'ANTS",
            "À votre charge : support pédagogique pour travailler le code",
            "À votre charge : inscription à l'examen du code",
            "À votre charge : redevance due à l'État pour le code",
            "À votre charge : déplacement jusqu'au centre d'examen",
            "À votre charge : demande de fabrication du permis sur l'ANTS",
            "À partir de la 21e heure : 53 €"
          ],
          automatique: [
            "Frais de gestion administrative hors ANTS : 50 €",
            "Évaluation initiale (1 h) : 45 €",
            "Livret numérique : 27 €",
            "Conduite : 13 heures x 52 €",
            "Présentation à l'examen pratique : 52 €",
            "À votre charge : demande d'inscription sur l'ANTS",
            "À votre charge : support pédagogique pour travailler le code",
            "À votre charge : inscription à l'examen du code",
            "À votre charge : redevance due à l'État pour le code",
            "À votre charge : déplacement jusqu'au centre d'examen",
            "À votre charge : demande de fabrication du permis sur l'ANTS",
            "À partir de la 21e heure : 56 €"
          ]
        }
      }
    }
  },

  permis_b_cs: {
    label: "Permis B CS — conduite supervisée",
    intro:
      "Même base que le permis B, avec en plus le rendez-vous préalable et les règles liées à l’accompagnateur.",
    hasTransmission: true,
    offers: {
      serenite: {
        label: "Sérénité",
        pricing: {
          manuelle: "1890 €",
          automatique: "1500 €"
        },
        included: {
          manuelle: [
            "Frais de gestion administrative y compris ANTS (AIPC) : 70 €",
            "Évaluation initiale (1 h) : 33 €",
            "Code en salle avec enseignant + en ligne 3 mois : 100 €",
            "Accompagnement à l'examen du code : 40 €",
            "Redevance examen code : 30 €",
            "Livret numérique : 20 €",
            "Conduite : 30 heures x 47 €",
            "Rendez-vous préalable avec accompagnateur 2 heures : 90 €",
            "Présentation à l'examen pratique : 47 €",
            "Demande de fabrication du permis (ANTS) : 50 €",
            "Heure supplémentaire si + de 30 heures : 47 €",
            "Au-delà de 20 heures, règlement selon le réellement consommé",
            "Tout compris, dans la limite d'une présentation à l'examen"
          ],
          automatique: [
            "Frais de gestion administrative y compris ANTS (AIPC) : 70 €",
            "Évaluation initiale (1 h) : 40 €",
            "Code en salle avec enseignant + en ligne 3 mois : 100 €",
            "Accompagnement à l'examen du code : 40 €",
            "Redevance examen code : 30 €",
            "Livret numérique : 20 €",
            "Conduite : 20 heures x 50 €",
            "Rendez-vous préalable avec accompagnateur 2 heures : 100 €",
            "Présentation à l'examen pratique : 50 €",
            "Demande de fabrication du permis (ANTS) : 50 €",
            "Heure supplémentaire : 50 €",
            "Tout compris, dans la limite d'une présentation à l'examen"
          ]
        }
      },
      essentiel: {
        label: "Essentiel",
        pricing: {
          manuelle: "1304 €",
          automatique: "1014 €"
        },
        included: {
          manuelle: [
            "Frais de gestion administrative y compris ANTS (AIPC) : 70 €",
            "Évaluation initiale (1 h) : 40 €",
            "Code en ligne 3 mois : 40 €",
            "Livret numérique : 27 €",
            "Conduite : 20 heures x 49 €",
            "Rendez-vous préalable avec accompagnateur 2 heures : 98 €",
            "Présentation à l'examen pratique : 49 €",
            "Possibilité de suivre le code en salle avec enseignant : +70 €",
            "À votre charge : inscription examen du code",
            "À votre charge : redevance due à l'État pour le passage du code",
            "À votre charge : déplacement jusqu'au centre d'examen",
            "À votre charge : demande de fabrication du permis sur l'ANTS",
            "À partir de la 21e heure : 53 €"
          ],
          automatique: [
            "Frais de gestion administrative y compris ANTS (AIPC) : 70 €",
            "Évaluation initiale (1 h) : 45 €",
            "Code en ligne 3 mois : 40 €",
            "Livret numérique : 27 €",
            "Conduite : 13 heures x 52 €",
            "Rendez-vous préalable avec accompagnateur 2 heures : 104 €",
            "Présentation à l'examen pratique : 52 €",
            "Possibilité de suivre le code en salle avec enseignant : +70 €",
            "À votre charge : inscription examen du code",
            "À votre charge : redevance due à l'État pour le passage du code",
            "À votre charge : déplacement jusqu'au centre d'examen",
            "À votre charge : demande de fabrication du permis sur l'ANTS",
            "À partir de la 21e heure : 56 €"
          ]
        }
      },
      basique: {
        label: "Basique",
        pricing: {
          manuelle: "1244 €",
          automatique: "954 €"
        },
        included: {
          manuelle: [
            "Frais de gestion administrative hors ANTS : 50 €",
            "Évaluation initiale (1 h) : 40 €",
            "Livret numérique : 27 €",
            "Conduite : 20 heures x 49 €",
            "Rendez-vous préalable avec accompagnateur 2 heures : 98 €",
            "Présentation à l'examen pratique : 49 €",
            "À votre charge : demande d'inscription sur l'ANTS",
            "À votre charge : support pédagogique pour travailler le code",
            "À votre charge : inscription à l'examen du code",
            "À votre charge : redevance due à l'État pour le code",
            "À votre charge : déplacement jusqu'au centre d'examen",
            "À votre charge : demande de fabrication du permis sur l'ANTS",
            "À partir de la 21e heure : 53 €"
          ],
          automatique: [
            "Frais de gestion administrative hors ANTS : 50 €",
            "Évaluation initiale (1 h) : 45 €",
            "Livret numérique : 27 €",
            "Conduite : 13 heures x 52 €",
            "Rendez-vous préalable avec accompagnateur 2 heures : 104 €",
            "Présentation à l'examen pratique : 52 €",
            "À votre charge : demande d'inscription sur l'ANTS",
            "À votre charge : support pédagogique pour travailler le code",
            "À votre charge : inscription à l'examen du code",
            "À votre charge : redevance due à l'État pour le code",
            "À votre charge : déplacement jusqu'au centre d'examen",
            "À votre charge : demande de fabrication du permis sur l'ANTS",
            "À partir de la 21e heure : 56 €"
          ]
        }
      }
    }
  },

  permis_b_aac: {
    label: "Permis B AAC — conduite accompagnée",
    intro:
      "Parcours AAC avec rendez-vous préalable puis rendez-vous pédagogiques aux jalons kilométriques.",
    hasTransmission: true,
    offers: {
      serenite: {
        label: "Sérénité",
        pricing: {
          manuelle: "2082 €",
          automatique: "1705 €"
        },
        included: {
          manuelle: [
            "Frais de gestion administrative y compris ANTS (AIPC) : 70 €",
            "Évaluation initiale (1 h) : 33 €",
            "Code en salle avec enseignant + en ligne 3 mois : 100 €",
            "Accompagnement à l'examen du code : 40 €",
            "Redevance examen code : 30 €",
            "Livret numérique : 20 €",
            "Conduite : 30 heures x 47 €",
            "Rendez-vous préalable avec accompagnateur 2 heures : 94 €",
            "2 rendez-vous pédagogiques pratiques 2 x 1 heure : 94 €",
            "2 rendez-vous pédagogiques théoriques 2 x 2 heures : 94 €",
            "Présentation à l'examen pratique : 47 €",
            "Demande de fabrication du permis (ANTS) : 50 €",
            "Heure supplémentaire si + de 30 heures : 47 €",
            "Au-delà de 20 heures, règlement selon le réellement consommé",
            "Tout compris, dans la limite d'une présentation à l'examen"
          ],
          automatique: [
            "Frais de gestion administrative y compris ANTS (AIPC) : 70 €",
            "Évaluation initiale (1 h) : 45 €",
            "Code en salle avec enseignant + en ligne 3 mois : 100 €",
            "Accompagnement à l'examen du code : 40 €",
            "Redevance examen code : 30 €",
            "Livret numérique : 20 €",
            "Conduite : 20 heures x 50 €",
            "Rendez-vous préalable avec accompagnateur 2 heures : 100 €",
            "2 rendez-vous pédagogiques pratiques 2 x 1 heure : 100 €",
            "2 rendez-vous pédagogiques théoriques 2 x 2 heures : 100 €",
            "Présentation à l'examen pratique : 50 €",
            "Demande de fabrication du permis (ANTS) : 50 €",
            "Heure supplémentaire : 50 €",
            "Tout compris, dans la limite d'une présentation à l'examen"
          ]
        }
      },
      essentiel: {
        label: "Essentiel",
        pricing: {
          manuelle: "1500 €",
          automatique: "1222 €"
        },
        included: {
          manuelle: [
            "Frais de gestion administrative y compris ANTS (AIPC) : 70 €",
            "Évaluation initiale (1 h) : 40 €",
            "Code en ligne 3 mois : 40 €",
            "Livret numérique : 27 €",
            "Conduite : 20 heures x 49 €",
            "Rendez-vous préalable avec accompagnateur 2 heures : 98 €",
            "2 rendez-vous pédagogiques pratiques 2 x 1 heure : 98 €",
            "2 rendez-vous pédagogiques théoriques 2 x 2 heures : 98 €",
            "Présentation à l'examen pratique : 49 €",
            "Possibilité de suivre le code en salle avec enseignant : +70 €",
            "À votre charge : inscription examen du code",
            "À votre charge : redevance due à l'État pour le code",
            "À votre charge : déplacement jusqu'au centre d'examen",
            "À votre charge : demande de fabrication du permis sur l'ANTS",
            "À partir de la 21e heure : 53 €"
          ],
          automatique: [
            "Frais de gestion administrative y compris ANTS (AIPC) : 70 €",
            "Évaluation initiale (1 h) : 45 €",
            "Code en ligne 3 mois : 40 €",
            "Livret numérique : 27 €",
            "Conduite : 13 heures x 52 €",
            "Rendez-vous préalable avec accompagnateur 2 heures : 104 €",
            "2 rendez-vous pédagogiques pratiques 2 x 1 heure : 104 €",
            "2 rendez-vous pédagogiques théoriques 2 x 2 heures : 104 €",
            "Présentation à l'examen pratique : 52 €",
            "Possibilité de suivre le code en salle avec enseignant : +70 €",
            "À votre charge : inscription examen du code",
            "À votre charge : redevance due à l'État pour le code",
            "À votre charge : déplacement jusqu'au centre d'examen",
            "À votre charge : demande de fabrication du permis sur l'ANTS",
            "Tarif en vigueur à partir de la 21e heure"
          ]
        }
      },
      basique: {
        label: "Basique",
        pricing: {
          manuelle: "1440 €",
          automatique: "1162 €"
        },
        included: {
          manuelle: [
            "Frais de gestion administrative hors ANTS : 50 €",
            "Évaluation initiale (1 h) : 40 €",
            "Livret numérique : 27 €",
            "Conduite : 20 heures x 49 €",
            "Rendez-vous préalable avec accompagnateur 2 heures : 98 €",
            "2 rendez-vous pédagogiques pratiques 2 x 1 heure : 98 €",
            "2 rendez-vous pédagogiques théoriques 2 x 2 heures : 98 €",
            "Présentation à l'examen pratique : 49 €",
            "À votre charge : demande d'inscription sur l'ANTS",
            "À votre charge : support pédagogique pour travailler le code",
            "À votre charge : inscription à l'examen du code",
            "À votre charge : redevance due à l'État pour le code",
            "À votre charge : déplacement jusqu'au centre d'examen",
            "À votre charge : demande de fabrication du permis sur l'ANTS",
            "À partir de la 21e heure : 53 €"
          ],
          automatique: [
            "Frais de gestion administrative hors ANTS : 50 €",
            "Évaluation initiale (1 h) : 45 €",
            "Livret numérique : 27 €",
            "Conduite : 13 heures x 52 €",
            "Rendez-vous préalable avec accompagnateur 2 heures : 104 €",
            "2 rendez-vous pédagogiques pratiques 2 x 1 heure : 104 €",
            "2 rendez-vous pédagogiques théoriques 2 x 2 heures : 104 €",
            "Présentation à l'examen pratique : 52 €",
            "À votre charge : demande d'inscription sur l'ANTS",
            "À votre charge : support pédagogique pour travailler le code",
            "À votre charge : inscription à l'examen du code",
            "À votre charge : redevance due à l'État pour le code",
            "À votre charge : déplacement jusqu'au centre d'examen",
            "À votre charge : demande de fabrication du permis sur l'ANTS",
            "À partir de la 21e heure : 56 €"
          ]
        }
      }
    }
  },

  am_cyclomoteur: {
    label: "AM (Cyclomoteur)",
    intro:
      "Parcours AM simple côté offre, mais très précis côté organisation et présence parentale.",
    hasTransmission: false,
    offers: {
      unique: {
        label: "Formule unique",
        pricing: {
          manuelle: "300 €"
        },
        included: {
          manuelle: [
            "La formation comprend 2 séances de 4h",
            "Le scooter est fourni durant la formation",
            "Le casque et les gants sont à fournir (homologués et validés par le formateur)",
            "L'élève doit assister à 5h de code en présence du formateur",
            "Un parent doit être présent au début de la première session et à la fin de la seconde"
          ]
        }
      }
    }
  },

  code_ok_conduite: {
    label: "Code obtenu → inscription conduite",
    intro:
      "Cas terrain fréquent : l’élève a déjà le code et vient pour démarrer la conduite. Ici, seule la formule basique doit être proposée.",
    hasTransmission: true,
    offers: {
      basique: {
        label: "Formule basique",
        pricing: {
          manuelle: "Selon offre basique B / CS / AAC",
          automatique: "Selon offre basique B / CS / AAC"
        },
        included: {
          manuelle: [
            "Utiliser uniquement une formule basique",
            "Inscription en direct si code + ANTS déjà présents"
          ],
          automatique: [
            "Utiliser uniquement une formule basique",
            "Inscription en direct si code + ANTS déjà présents"
          ]
        }
      }
    }
  }
};

function labelTransmission(value) {
  return value === "automatique" ? "automatique" : "manuelle";
}

function getPricingText(offer, transmission) {
  return offer.pricing[transmission] || offer.pricing.manuelle || "—";
}

function getIncludedDetails(offer, transmission) {
  return offer.included[transmission] || offer.included.manuelle || [];
}

function offerIncludesAnts(offer, transmission) {
  const txt = getIncludedDetails(offer, transmission).join(" | ").toLowerCase();
  return txt.includes("y compris ants") || txt.includes("demande de fabrication du permis (ants)");
}

function offerIncludesCodeRoom(offer, transmission) {
  const txt = getIncludedDetails(offer, transmission).join(" | ").toLowerCase();
  return txt.includes("code en salle");
}

function offerNeedsClientCodeHandling(offer, transmission) {
  const txt = getIncludedDetails(offer, transmission).join(" | ").toLowerCase();
  return txt.includes("à votre charge : inscription examen du code");
}

function buildInscriptionStep(parcoursKey) {
  const details = [
    "Créer ou vérifier la fiche du candidat dans Elgeaweb",
    "Vérifier la CNI de l'élève avec nom de famille cohérent partout",
    "Vérifier le justificatif de domicile de moins de 3 mois",
    "Facture EDF acceptée, justificatif de domicile EDF refusé",
    "Avis d'impôts accepté uniquement sur les revenus",
    "Si hébergement : attestation d'hébergement au même nom que le justificatif",
    "Si nom différent : CNI d'un parent ou de l'hébergeur",
    "Si parent avec nom différent : livret de famille",
    "Vérifier JDC selon la situation"
  ];

  if (["permis_b_cs", "permis_b_aac"].includes(parcoursKey)) {
    details.push(
      "Informer dès l'inscription qu’un accompagnateur est nécessaire",
      "Accompagnateur : au moins 5 ans de permis et accord assurance obligatoire"
    );
  }

  if (parcoursKey === "am_cyclomoteur") {
    details.push(
      "Paiement de 300 € dès l'inscription",
      "Un des parents doit être présent au début de la première séance (5 min) et en fin de la deuxième (1h)"
    );
  } else if (parcoursKey === "code_ok_conduite") {
    details.push(
      "Vérifier la réussite code et l'inscription ANTS déjà présente",
      "Seule formule possible : la basique"
    );
  } else {
    details.push("Paiement des arrhes à l'inscription");
  }

  return {
    title: "Inscription du dossier",
    summary: "Ouverture du dossier et contrôle administratif de base.",
    details
  };
}

function buildContratStep(parcoursKey, offer, transmission, agence) {
  if (parcoursKey === "am_cyclomoteur") {
    return {
      title: "Mise en place de la formation AM",
      summary: "Préparer l’organisation pratique spécifique au cyclomoteur.",
      details: [
        "Vérifier le planning de Fred sur le créneau cyclomoteur",
        "Inscrire 2 sessions de 4h",
        "Uniquement pendant les vacances scolaires",
        "Le scooter est fourni pour la formation",
        "Casque et gants homologués à faire vérifier par Fred avant la session"
      ]
    };
  }

  if (parcoursKey === "code_ok_conduite") {
    return {
      title: "Inscription directe conduite",
      summary: "Cas rapide : code déjà obtenu, on bascule sur la conduite.",
      details: [
        "Inscription en direct si les documents sont présents",
        "Créer le contrat sur formule basique uniquement",
        "Noter les disponibilités dans les commentaires de la fiche, voire dans le planning"
      ]
    };
  }

  const details = [
    "Lors de l'édition du contrat, vérifier les heures théoriques et heures de conduite estimées et prévues dans l'offre",
    "Ajouter 3 mois de théorie dans un choix par liste",
    "Ajouter 70 € de frais de résiliation",
    "Renseigner le mode de paiement à échelonner selon l'offre (option 4)",
    "Impression en 2 exemplaires + signatures des 2 parties"
  ];

  if (agence === "Bayeux" && parcoursKey === "permis_b_traditionnel") {
    details.push(
      "Pour les élèves de Bayeux uniquement : retirer la ligne sur le déplacement à l'examen du code (40 €) sur la facture globale"
    );
  }

  if (offerNeedsClientCodeHandling(offer, transmission)) {
    details.push(
      "Cette offre laisse certaines démarches code à la charge du client : bien l'expliquer dès le contrat"
    );
  }

  return {
    title: "Contrat et paramétrage de l’offre",
    summary: "Vérifier que le contrat reflète bien l’offre réellement vendue.",
    details
  };
}

function buildPaymentStep(parcoursKey) {
  const details = [
    "À chaque paiement : enregistrer une vente",
    "Puis enregistrer l'encaissement",
    "Éditer la facture d'acompte",
    "Envoyer par mail uniquement la ligne encaissée"
  ];

  if (parcoursKey === "code_ok_conduite") {
    details.push("Encaisser les arrhes dès l'inscription directe");
  }

  return {
    title: "Paiement et traitement comptable",
    summary: "Routine secrétariat obligatoire à chaque encaissement.",
    details
  };
}

function buildOfferStep(offer, transmission, parcoursKey) {
  const details = [
    `Tarif affiché : ${getPricingText(offer, transmission)}`,
    ...getIncludedDetails(offer, transmission)
  ];

  if (parcoursKey === "code_ok_conduite") {
    details.push(
      "Le jeune déjà reçu au code ne part pas sur une formule complète classique : rester sur une logique basique conduite"
    );
  }

  return {
    title: "Contenu de l’offre choisie",
    summary: `Récapitulatif commercial de l’offre ${offer.label} en boîte ${labelTransmission(
      transmission
    )}.`,
    details
  };
}

function buildCodeStep(parcoursKey, offer, transmission) {
  if (parcoursKey === "am_cyclomoteur") {
    return {
      title: "Code et obligations pédagogiques",
      summary: "Rappels spécifiques à la formation AM.",
      details: [
        "Obligation pour l'élève de passer 5h de code corrigé (en majorité)",
        "Inscrire les 5h de code corrigé sur le planning de Fred",
        "Séance 1 : révision ASSR 1 sur la première heure puis plateau sur les 3h suivantes",
        "Séance 2 : 3h de conduite en circulation et 1h de débriefing avec les parents"
      ]
    };
  }

  if (parcoursKey === "code_ok_conduite") {
    return {
      title: "Code déjà obtenu",
      summary: "Pas besoin de repartir sur toute la logique code.",
      details: [
        "Vérifier la réussite code",
        "Vérifier que l'inscription ANTS existe déjà",
        "Le besoin principal devient l'évaluation initiale puis la conduite"
      ]
    };
  }

  const details = [
    "Quand le premier paiement est effectué, activer l'évaluation Rousseau voiture B et seulement celle-ci",
    "Bien vérifier le sheet code en favori pour les futures inscriptions",
    "L'accès à Easystem se fait par onglet dans Elgeaweb",
    "Dans le pass Rousseau Easystem : utiliser Modifier pour prolonger, pas Réinitialiser",
    "Réinitialiser est réservé quand le candidat dépasse un an de contrat"
  ];

  if (offerIncludesCodeRoom(offer, transmission)) {
    details.push("Cette offre comprend du code en salle avec enseignant");
  } else {
    details.push("Cette offre repose surtout sur le code en ligne ou une prise en charge partielle");
  }

  if (offerNeedsClientCodeHandling(offer, transmission)) {
    details.push(
      "Inscription à l'examen du code et certaines démarches restent à la charge du client : bien le rappeler"
    );
  }

  return {
    title: "Code, Easystem et activation pédagogique",
    summary: "Démarrage de la partie code et vigilance sur les réglages Rousseau.",
    details
  };
}

function buildEvaluationStep(parcoursKey) {
  if (parcoursKey === "am_cyclomoteur") {
    return {
      title: "Contrôles avant sessions",
      summary: "Vérifier que la formation peut démarrer proprement.",
      details: [
        "Présence parentale rappelée",
        "Casque et gants homologués vérifiés",
        "Créneaux bien posés",
        "5h de code bien planifiées"
      ]
    };
  }

  return {
    title: "Évaluation initiale",
    summary: "Étape clé pour estimer le nombre d’heures à prévoir.",
    details: [
      "Évaluation initiale pour tous les élèves",
      "À faire sur simulateur à Caumont et Villers-Bocage ou sur tablette à Bayeux",
      "Le résultat donne le nombre d'heures à prévoir pour la conduite",
      "Sur Elgeaweb, vérifier que les heures estimées soient bien présentes dans la fiche candidat",
      "Ajouter 40h de théorie code de la route et inscrire les heures prévues au contrat choisi"
    ]
  };
}

function buildPlanningStep(parcoursKey) {
  if (parcoursKey === "am_cyclomoteur") {
    return {
      title: "Planification et suivi AM",
      summary: "Suivi pratique du déroulé des deux séances.",
      details: [
        "Suivre l'avancement des 2 sessions de 4h",
        "Vérifier que le parent est bien présent aux moments requis",
        "Contrôler que les 5h de code ont bien été réalisées"
      ]
    };
  }

  if (parcoursKey === "code_ok_conduite") {
    return {
      title: "Planification conduite",
      summary: "Cas terrain direct : on va vite vers la conduite.",
      details: [
        "Noter les disponibilités du candidat dans la fiche ou le planning",
        "Réserver l'évaluation initiale",
        "Envoyer le rendez-vous par mail + relevé de compte puisque premier paiement encaissé"
      ]
    };
  }

  const details = [
    "Pour planifier les séances de conduite, demander les disponibilités du candidat au moment de son inscription à l'examen du code de la route",
    "Quand des leçons de conduite sont planifiées : envoyer par mail à l'élève + relevé de compte en cours"
  ];

  if (parcoursKey === "permis_b_cs") {
    details.push("Prévoir le rendez-vous préalable avec accompagnateur pendant 2 heures");
  }

  if (parcoursKey === "permis_b_aac") {
    details.push(
      "Après 20h de conduite (13h en automatique) : rendez-vous préalable avec accompagnateur pendant 2h",
      "Au bout de 1500 km : rendez-vous pédagogique pratique 1h + théorique 2h",
      "Au bout de 3000 km : rendez-vous pédagogique pratique 1h + théorique 2h",
      "Vérifier les kilomètres pour planifier et informer des rendez-vous",
      "Pensez à prévenir dès l'inscription que ces rendez-vous seront obligatoires"
    );
  }

  return {
    title: "Planification et suivi pédagogique",
    summary: "Organisation des heures, rendez-vous et envois utiles.",
    details
  };
}

function buildExamStep() {
  return {
    title: "Suivi examens",
    summary: "Contrôler les résultats et relancer la suite au bon moment.",
    details: [
      "Tous les examens de conduite se réservent sur le site RDV permis",
      "Pensez à vérifier les résultats des candidats (code et conduite) pour donner suite",
      "Inscrire les résultats dans la fiche Elgeaweb du candidat"
    ]
  };
}

function buildFabricationStep(offer, transmission, parcoursKey) {
  if (parcoursKey === "am_cyclomoteur") {
    return {
      title: "Fin de formation AM",
      summary: "Clôture du parcours AM.",
      details: [
        "Vérifier que les séances ont bien été réalisées",
        "Vérifier que la présence parentale a été respectée",
        "S'assurer que le dossier est complet et archivable"
      ]
    };
  }

  const antsIncluded = offerIncludesAnts(offer, transmission);

  return {
    title: "Fabrication du permis",
    summary: "Dernière étape administrative après réussite.",
    details: [
      "Quand l'avis AIPC arrive sur boite mail : le télécharger",
      "Le déposer dans le dossier du candidat dans le drive de son agence de rattachement",
      "Le déposer aussi sur sa fiche ANTS dans l'onglet formation d'Elgeaweb",
      "Reprendre les documents potentiellement expirés : photo, ASSR2, JDC, justificatif domicile, hébergement, nouvelle adresse si besoin",
      "Fabrication permis = envoi des documents sous ANTS et avis réussite examen permis de conduire",
      antsIncluded
        ? "Sur cette offre, la gestion ANTS / fabrication est incluse commercialement : surtout vérifier que tout est bien traité."
        : "Sur cette offre, certaines démarches ANTS peuvent rester à la charge du client : bien vérifier et expliquer.",
      "Acquittement des dernières sommes dues",
      "Autocollant + goodies"
    ]
  };
}

function buildSteps(parcoursKey, offer, transmission, agence) {
  return [
    buildInscriptionStep(parcoursKey),
    buildContratStep(parcoursKey, offer, transmission, agence),
    buildPaymentStep(parcoursKey),
    buildOfferStep(offer, transmission, parcoursKey),
    buildCodeStep(parcoursKey, offer, transmission),
    buildEvaluationStep(parcoursKey),
    buildPlanningStep(parcoursKey),
    buildExamStep(),
    buildFabricationStep(offer, transmission, parcoursKey)
  ];
}

function getAutoStepIndex(parcoursKey, dossier, paiement, codeStatus, evaluationStatus) {
  if (dossier === "incomplet") return 0;
  if (paiement === "aucun") return 1;
  if (paiement === "arrhes") return 2;

  if (parcoursKey === "am_cyclomoteur") {
    return codeStatus === "obtenu" ? 6 : 4;
  }

  if (parcoursKey === "code_ok_conduite") {
    if (evaluationStatus === "non_faite") return 5;
    return 6;
  }

  if (codeStatus === "non_obtenu") return 4;
  if (evaluationStatus === "non_faite") return 5;

  return 6;
}

function getNextAction(parcoursKey, dossier, paiement, agence, codeStatus, evaluationStatus) {
  if (dossier === "incomplet") {
    return "Compléter le dossier administratif avant toute suite, surtout avant ANTS.";
  }

  if (paiement === "aucun") {
    return "Encaisser le premier règlement prévu et lancer la routine vente + encaissement + facture + mail.";
  }

  if (paiement === "arrhes") {
    if (parcoursKey === "code_ok_conduite") {
      return "Réserver l’évaluation initiale et noter les disponibilités du candidat pour démarrer la conduite.";
    }

    if (parcoursKey === "am_cyclomoteur") {
      return "Planifier les 2 séances de 4h et les 5h de code corrigé avec Fred.";
    }

    return "Activer Rousseau voiture B, vérifier le code / Easystem et préparer la suite.";
  }

  if (parcoursKey === "am_cyclomoteur") {
    if (codeStatus === "non_obtenu") {
      return "S’assurer que les 5h de code corrigé sont bien planifiées et réalisées.";
    }
    return "Contrôler le déroulé des sessions AM et la présence parentale aux moments requis.";
  }

  if (parcoursKey === "code_ok_conduite") {
    if (evaluationStatus === "non_faite") {
      return "Passer sur l’évaluation initiale au plus vite, puis programmer les heures de conduite.";
    }
    return "Programmer les leçons de conduite et envoyer le rendez-vous / relevé de compte.";
  }

  if (codeStatus === "non_obtenu") {
    return "Faire avancer la partie code : accès, suivi Easystem, inscription code si nécessaire et préparation à l’examen.";
  }

  if (evaluationStatus === "non_faite") {
    return "Programmer l’évaluation initiale et vérifier que les heures estimées remontent bien dans Elgeaweb.";
  }

  if (parcoursKey === "permis_b_aac") {
    return "Programmer la conduite et anticiper le rendez-vous préalable AAC puis les jalons 1500 / 3000 km.";
  }

  if (parcoursKey === "permis_b_cs") {
    return "Programmer la conduite et anticiper le rendez-vous préalable avec accompagnateur.";
  }

  if (parcoursKey === "permis_b_traditionnel") {
    if (agence === "Bayeux") {
      return "Vérifier le contrat/facture à Bayeux et retirer la ligne déplacement examen code 40 € si nécessaire, puis planifier la conduite.";
    }
    return "Programmer les leçons de conduite et envoyer le planning avec relevé de compte.";
  }

  return "Vérifier la dernière action faite dans Elgeaweb et poursuivre l’étape suivante.";
}

function getGlobalAlerts(parcoursKey, dossier, paiement, agence, codeStatus, evaluationStatus) {
  const alerts = [];

  if (dossier === "incomplet") {
    alerts.push("⚠️ Dossier incomplet → ANTS bloqué");
  }

  if (paiement === "aucun") {
    alerts.push("⚠️ Aucun paiement enregistré");
  }

  if (paiement === "arrhes") {
    alerts.push("💡 Arrhes encaissées → penser vente + encaissement + facture + mail");
  }

  if (parcoursKey === "permis_b_traditionnel" && agence === "Bayeux") {
    alerts.push("⚠️ Bayeux → retirer la ligne déplacement examen code (40 €)");
  }

  if (parcoursKey !== "am_cyclomoteur" && parcoursKey !== "code_ok_conduite" && paiement !== "aucun") {
    alerts.push("💡 1er paiement → activer Rousseau voiture B");
  }

  if (codeStatus === "non_obtenu" && parcoursKey !== "code_ok_conduite" && parcoursKey !== "am_cyclomoteur") {
    alerts.push("💡 Code non obtenu → ne pas basculer trop vite sur la conduite");
  }

  if (evaluationStatus === "non_faite" && paiement !== "aucun" && parcoursKey !== "am_cyclomoteur") {
    alerts.push("💡 Évaluation initiale non faite");
  }

  if (parcoursKey === "code_ok_conduite") {
    alerts.push("⚠️ Code déjà obtenu → formule basique uniquement");
  }

  return alerts;
}

const parcoursSelect = document.getElementById("parcoursSelect");
const offreSelect = document.getElementById("offreSelect");
const boiteSelect = document.getElementById("boiteSelect");
const boiteField = document.getElementById("boiteField");
const agenceSelect = document.getElementById("agenceSelect");
const modeSelect = document.getElementById("modeSelect");
const dossierSelect = document.getElementById("dossierSelect");
const paiementSelect = document.getElementById("paiementSelect");
const codeSelect = document.getElementById("codeSelect");
const evaluationSelect = document.getElementById("evaluationSelect");
const stepSelect = document.getElementById("stepSelect");

const viewerTitle = document.getElementById("viewerTitle");
const viewerIntro = document.getElementById("viewerIntro");
const summaryParcours = document.getElementById("summaryParcours");
const summaryOffre = document.getElementById("summaryOffre");
const summaryBoite = document.getElementById("summaryBoite");
const summaryAgence = document.getElementById("summaryAgence");
const summaryStep = document.getElementById("summaryStep");
const nextActionText = document.getElementById("nextActionText");
const globalAlerts = document.getElementById("globalAlerts");
const stepsContainer = document.getElementById("stepsContainer");

let currentSteps = [];

function populateParcours() {
  parcoursSelect.innerHTML = Object.entries(parcoursData)
    .map(([key, value]) => `<option value="${key}">${value.label}</option>`)
    .join("");
}

function populateOffers() {
  const parcours = parcoursData[parcoursSelect.value];
  offreSelect.innerHTML = Object.entries(parcours.offers)
    .map(([key, value]) => `<option value="${key}">${value.label}</option>`)
    .join("");
}

function refreshTransmissionVisibility() {
  const parcours = parcoursData[parcoursSelect.value];
  boiteField.style.display = parcours.hasTransmission ? "block" : "none";
}

function refreshSpecialStatuses() {
  const parcoursKey = parcoursSelect.value;

  if (parcoursKey === "code_ok_conduite") {
    codeSelect.value = "obtenu";
  }

  if (parcoursKey === "am_cyclomoteur") {
    evaluationSelect.value = "non_faite";
  }
}

function populateSteps() {
  const parcours = parcoursData[parcoursSelect.value];
  const offer = parcours.offers[offreSelect.value];
  const transmission = parcours.hasTransmission ? boiteSelect.value : "manuelle";
  const agence = agenceSelect.value;

  currentSteps = buildSteps(parcoursSelect.value, offer, transmission, agence);

  stepSelect.innerHTML = currentSteps
    .map(
      (step, index) =>
        `<option value="${index}">Étape ${index + 1} — ${step.title}</option>`
    )
    .join("");
}

function renderSteps() {
  const parcoursKey = parcoursSelect.value;
  const parcours = parcoursData[parcoursKey];
  const offer = parcours.offers[offreSelect.value];
  const transmission = parcours.hasTransmission ? boiteSelect.value : "manuelle";
  const agence = agenceSelect.value;
  const dossier = dossierSelect.value;
  const paiement = paiementSelect.value;
  const codeStatus = codeSelect.value;
  const evaluationStatus = evaluationSelect.value;

  const autoStepIndex = getAutoStepIndex(
    parcoursKey,
    dossier,
    paiement,
    codeStatus,
    evaluationStatus
  );

  const currentStepIndex =
    modeSelect.value === "manuel"
      ? Number(stepSelect.value || 0)
      : autoStepIndex;

  if (modeSelect.value === "auto") {
    stepSelect.value = String(autoStepIndex);
  }

  viewerTitle.textContent = parcours.label;
  viewerIntro.textContent = parcours.intro;

  summaryParcours.textContent = parcours.label;
  summaryOffre.textContent = `${offer.label} — ${getPricingText(offer, transmission)}`;
  summaryBoite.textContent = parcours.hasTransmission
    ? labelTransmission(transmission)
    : "sans objet";
  summaryAgence.textContent = agence;
  summaryStep.textContent = currentSteps[currentStepIndex]?.title || "—";

  if (modeSelect.value === "manuel") {
    nextActionText.textContent =
      "Mode manuel actif : l’étape affichée correspond à ton avancement terrain. Vérifie simplement que les étapes précédentes sont bien soldées dans Elgeaweb.";
  } else {
    nextActionText.textContent = getNextAction(
      parcoursKey,
      dossier,
      paiement,
      agence,
      codeStatus,
      evaluationStatus
    );
  }

  const alerts = getGlobalAlerts(
    parcoursKey,
    dossier,
    paiement,
    agence,
    codeStatus,
    evaluationStatus
  );

  if (modeSelect.value === "manuel") {
    alerts.push("🛠️ Avancement manuel actif");
  }

  globalAlerts.innerHTML = alerts
    .map((alert) => `<span class="chip chip--alert">${alert}</span>`)
    .join("");

  stepsContainer.innerHTML = currentSteps
    .map((step, index) => {
      const statusClass =
        index < currentStepIndex
          ? "done"
          : index === currentStepIndex
          ? "current"
          : "";

      const statusText =
        index < currentStepIndex
          ? "Étape passée"
          : index === currentStepIndex
          ? "Étape actuelle"
          : "À venir";

      const chips = [];

      if (index === 3) {
        chips.push(`<span class="chip">Offre : ${offer.label}</span>`);
        chips.push(`<span class="chip">Tarif : ${getPricingText(offer, transmission)}</span>`);
        chips.push(
          `<span class="chip">Boîte : ${parcours.hasTransmission ? labelTransmission(transmission) : "sans objet"}</span>`
        );
      }

      if (index === 1 && agence === "Bayeux" && parcoursKey === "permis_b_traditionnel") {
        chips.push(`<span class="chip chip--alert">Rappel Bayeux : retirer la ligne déplacement code 40 €</span>`);
      }

      if (
        index === 4 &&
        parcoursKey !== "am_cyclomoteur" &&
        parcoursKey !== "code_ok_conduite" &&
        paiement !== "aucun"
      ) {
        chips.push(`<span class="chip chip--alert">1er paiement → activer Rousseau voiture B</span>`);
      }

      if (index === 5 && evaluationStatus === "non_faite" && parcoursKey !== "am_cyclomoteur") {
        chips.push(`<span class="chip chip--alert">Évaluation à programmer</span>`);
      }

      if (parcoursKey === "code_ok_conduite" && index === 0) {
        chips.push(`<span class="chip chip--alert">Cas terrain : formule basique uniquement</span>`);
      }

      return `
        <article class="step-card ${statusClass}">
          <div class="step-top">
            <div class="step-top-main">
              <span class="step-badge">${index + 1}</span>
              <div>
                <h3>${step.title}</h3>
                <p>${step.summary}</p>
                ${chips.length ? `<div class="chip-list">${chips.join("")}</div>` : ""}
              </div>
            </div>
            <span class="step-status">${statusText}</span>
          </div>

          <button class="detail-toggle" type="button">Afficher le détail</button>

          <div class="details">
            <h4>Actions et points à vérifier</h4>
            <ul>
              ${step.details.map((detail) => `<li>${detail}</li>`).join("")}
            </ul>
          </div>
        </article>
      `;
    })
    .join("");

  bindDetailButtons();
}

function bindDetailButtons() {
  const buttons = document.querySelectorAll(".detail-toggle");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const details = button.nextElementSibling;
      const isOpen = details.classList.contains("open");
      details.classList.toggle("open");
      button.textContent = isOpen ? "Afficher le détail" : "Masquer le détail";
    });
  });
}

function fullRefresh() {
  refreshTransmissionVisibility();
  refreshSpecialStatuses();
  populateOffers();
  populateSteps();

  if (modeSelect.value === "auto") {
    renderSteps();
  } else {
    stepSelect.value = "0";
    renderSteps();
  }
}

parcoursSelect.addEventListener("change", fullRefresh);
offreSelect.addEventListener("change", fullRefresh);
boiteSelect.addEventListener("change", fullRefresh);
agenceSelect.addEventListener("change", fullRefresh);
modeSelect.addEventListener("change", renderSteps);
dossierSelect.addEventListener("change", renderSteps);
paiementSelect.addEventListener("change", renderSteps);
codeSelect.addEventListener("change", renderSteps);
evaluationSelect.addEventListener("change", renderSteps);
stepSelect.addEventListener("change", renderSteps);

populateParcours();
fullRefresh();