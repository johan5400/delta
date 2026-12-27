/* Textes du guide : lus par l'admin (index.html, écran et papier) et par guide.html (téléphone). Un seul endroit à corriger. */
var GUIDE=[
{id:'prep',n:'1',t:'Préparer',c:'#1565C0',s:'Avant le jour J, dans cet ordre.',e:[
 {t:'Régler l’événement',go:'config',l:[
  ['Clique sur l’onglet ⟪⚙️ Config|config⟫.','Tous les réglages de la compét s’ouvrent. Il n’y a pas de bouton « enregistrer » : chaque case est gardée dès que tu en sors.'],
  ['Bloc 📌 Événement : remplis «Nom», «Lieu», «📅 Jour 1», «📅 Jour 2», «Responsable».','Le nom apparaît sur les écrans et les feuilles imprimées.'],
  ['Bloc ⏰ Horaires : clique ⟦Jour 1⟧, remplis «🏁 Début J1», «🏁 Fin J1» et «⏳ Countdown (min)». Fais pareil avec ⟦Jour 2⟧.','Le countdown est le compte à rebours affiché partout le matin, avant le tout premier heat.'],
  ['Vérifie bien l’heure de «🏁 Début J1» et «🏁 Début J2».','Tous les heats partent de ces heures. Les athlètes les voient après ⟦🚀 Générer & Publier⟧, pas avant.'],
  ['Bloc 🏟️ Zones : pour chaque zone, remplis «Longueur (m)», «Largeur (m)», «Position du rack» et «Dist. rack ↔ mur (m)».','Ces mesures servent à dessiner les plans dans Build.'],
  ['Bloc 🖼️ Logo : clique ⟦📷 Déposer⟧ et choisis ton image.','Le logo est réduit tout seul et s’affiche à la fin du compte à rebours du matin.']],
  ok:'Dans ⟪🏠 Accueil|accueil⟫, la ligne 1 « Configurer l’événement » passe au vert.'},
 {t:'Créer un WOD',go:'programme',l:[
  ['Clique sur l’onglet ⟪⏱ WODs|programme⟫, puis sur ⟦➕ Nouveau WOD⟧.','Une nouvelle ligne arrive en bas de la liste, avec « ⚠ 1 manque » : il lui faut encore des mouvements.'],
  ['Clique sur la flèche ▼ à droite de cette ligne.','La fiche du WOD s’ouvre en dessous.'],
  ['Écris son nom dans «Nom du WOD», clique ⟦J1⟧ ou ⟦J2⟧, puis choisis «Zone», «Format», «Score» et «Durée».','Le format décide de l’écran du juge. Le score décide du classement : « Temps » = le plus rapide gagne, « Reps » = le plus grand gagne.'],
  ['Section 🔁 Tours & Mouvements : clique ⟦Identiques⟧ si tous les tours se ressemblent, et règle «Nb de tours». Sinon clique ⟦Personnalisés⟧, puis ⟦➕ Ajouter un tour⟧.','En « Personnalisés », chaque tour a sa propre liste de mouvements.'],
  ['Clique ⟦+ Ajouter⟧ (ou ⟦+ Mouv⟧ dans un tour personnalisé). Remplis «Nom du mouvement», le nombre de reps et «Poids / Charge».','Le poids tapé ici vaut pour toutes les catégories. Écris l’unité : 40kg, 24kg KB, 20/15kg.'],
  ['Regarde la case ⚖️ sous chaque mouvement. Si elle est orange, clique ⟦Voir / modifier⟧, écris tes critères et clique ⟦💾 Enregistrer⟧.','C’est la règle que le juge verra avec le « ? ». Bleu = trouvée toute seule. Orange = règle générale à préciser, ou règle que tu as écrite.'],
  ['Section ⏱ Timing : remplis «🔁 Inter-heat» (pause entre deux heats) et «✂️ Coupure après» (grande pause avant le WOD suivant).','Les horaires se recalculent dans l’admin. Les athlètes voient les nouveaux après ⟦🚀 Générer & Publier⟧.'],
  ['Clique ⟦✅ Valider⟧ sur la ligne du WOD.','Le WOD affiche « ✓ VALIDÉ ». Si tu le modifies ensuite, il faut le revalider.']],
  ok:'En haut de l’onglet, le compteur indique par exemple « 8/8 validés ».'},
 {t:'Adapter un WOD : catégories et tiebreak',go:'programme',opt:1,l:[
  ['Ouvre la fiche du WOD et clique ⟦⚙️ Adapter par catégorie⟧ en bas.','Une fenêtre liste tes catégories.'],
  ['Clique sur une catégorie, puis change les reps, le poids ou le nom d’un mouvement.','Seule cette catégorie change. Une case vide garde la valeur commune. Une pastille verte marque les catégories adaptées.'],
  ['Pour un tiebreak, clique ⟦Tiebreak⟧ sur la ligne du WOD, choisis la catégorie, puis ⟦🎯 Ajouter un tiebreak pour …⟧ et indique le mouvement et la rep. Finis par ⟦Terminé⟧.','Le téléphone du juge relève le temps à ce moment-là. Il ne sert qu’à départager deux scores égaux sur ce WOD.']]},
 {t:'Créer les catégories et les équipes',go:'categories',l:[
  ['Clique sur l’onglet ⟪🏆 Catégories|categories⟫, tape le nom dans «Nom de la catégorie…», puis clique ⟦＋ Créer⟧.','La fenêtre « Nouvelle catégorie » s’ouvre, avec le nom déjà rempli.'],
  ['Règle «Nb de heats», «Nb de lignes», «Zone» et «Jour».','2 heats × 6 lignes = 12 places. La catégorie passera sur les WODs du même jour et de la même zone.'],
  ['Colle tes équipes dans «Équipes (une par ligne)», puis clique ⟦💾 Enregistrer⟧.','La catégorie apparaît dans la liste de gauche.'],
  ['Clique sur la catégorie dans la liste.','Sa fiche s’ouvre à droite. Tu peux y ajouter une équipe : tape son nom puis Entrée.'],
  ['Sous « Placer les équipes », clique ⟦⚡ Auto⟧ pour suivre l’ordre de la liste, ou ⟦🎲 Tirage aléatoire⟧ pour tirer au sort.','Chaque équipe reçoit son heat et sa ligne.'],
  ['Descends à 🗓 Ordre de passage par WOD et fais glisser les catégories dans l’ordre voulu.','C’est l’ordre des heats dans chaque WOD.']],
  ok:'Le total « Équipes » en haut correspond à ta liste d’inscrits.',
  w:'Pour tout charger d’un coup : ⟦📥 Importer (CSV / Excel)⟧, avec deux colonnes, Catégorie et Équipe.'},
 {t:'Ajouter les juges et les bénévoles',go:'benevoles',l:[
  ['Clique sur l’onglet ⟪👥 Bénévoles|benevoles⟫, tape «Prénom…» et «Nom…», choisis le rôle, puis clique ⟦＋⟧.','La fenêtre « Nouveau bénévole » s’ouvre, déjà remplie.'],
  ['Onglet ⟦👤 Infos⟧ de la fenêtre : vérifie «🎽 Fonction» et «📍 Zone assignée». Coche «Participe aussi comme athlète» si c’est le cas.','Un juge athlète n’est pas placé pendant ses propres passages.'],
  ['Clique ⟦📅 Jour 1⟧, puis ⟦📅 Jour 2⟧, et règle sa présence.','Les juges sont placés tout seuls sur les lignes selon ces infos.'],
  ['Clique ⟦💾 Enregistrer⟧.','La personne apparaît dans la liste de gauche. Pour la modifier : ⟦Modifier⟧ à côté de son nom.']],
  ok:'Dans ⟪🧑‍⚖️ Planning juge|planning-juge⟫, chaque ligne de chaque heat a un nom de juge.',
  w:'Ici aussi, ⟦📥 Importer (CSV / Excel)⟧ charge toute la liste.'},
 {t:'Vérifier les plans de zone',go:'build',opt:1,l:[
  ['Clique sur l’onglet ⟪🏋️ Build|build⟫ et choisis le heat en haut.','Le matériel est déjà placé, d’après le WOD et la catégorie.'],
  ['Fais glisser un élément pour le déplacer, ou prends-en un dans la Bibliothèque à gauche.','Le plan change à l’écran.'],
  ['Clique ⟦Sauvegarder⟧.','Le plan de ce heat est gardé. ⟦Replacer auto⟧ refait le placement automatique.']]}]},
{id:'verif',n:'2',t:'Vérifier',c:'#B45309',s:'Cinq minutes qui évitent les ennuis.',e:[
 {t:'Relire avant de publier',go:'planning',l:[
  ['Clique sur ⟪📋 Planning|planning⟫ et regarde chaque heat.','Chaque ligne doit avoir une équipe et un juge ⚖️.'],
  ['Clique sur ⟪🗓 Synoptique|synoptique⟫.','Tu vois les deux zones côte à côte, avec les pauses et les coupures.'],
  ['Clique sur ⟪🧑‍⚖️ Planning juge|planning-juge⟫.','☕ = le juge est en pause. Vérifie que chacun souffle un peu.']]}]},
{id:'pub',n:'3',t:'Publier',c:'#047857',s:'L’étape clé : sans elle, personne ne voit rien.',e:[
 {t:'Envoyer la compétition',go:'accueil',l:[
  ['Clique sur ⟦🚀 Générer & Publier⟧, en haut à droite (visible dans tous les onglets). Vert = tout est prêt, orange ⚠️ = il manque quelque chose.','L’appli contrôle tout. S’il y a un souci, une fenêtre « Vérification avant publication » s’ouvre.'],
  ['Lis la liste. ❌ = erreur : clique ⟦🛠 Corriger⟧. ⚠️ = simple alerte : si c’est voulu, clique ⟦🚀 Générer quand même⟧.','⟦Générer malgré tout⟧ publie même avec des erreurs. À éviter.'],
  ['Laisse la page ouverte quelques secondes.','Les heats, les horaires et les juges partent en ligne. Le TK, les juges, le live et les athlètes les reçoivent.']],
  ok:'Ouvre le live depuis ⟪🏠 Accueil|accueil⟫ : tes équipes s’affichent.',
  w:'Tu changes un WOD ou une heure ensuite ? Reclique ⟦🚀 Générer & Publier⟧ pour que tout le monde ait la bonne version. Ce bouton remet TOUT à zéro : scores, chronos et pauses. Ne clique donc jamais dessus une fois la compétition lancée, ni le dimanche matin.'},
 {t:'Répéter avant le jour J',url:'tk9delta.html',opt:1,l:[
  ['Ouvre le TK, le live et un téléphone de juge, puis lance la journée.','Tu vois la compétition tourner pour de vrai.'],
  ['Compte quelques reps, mets le téléphone en mode avion, continue, puis remets le réseau.','Le score complet doit arriver tout seul.'],
  ['Quand tu as fini, clique ⟦🚀 Générer & Publier⟧.','Les scores et les restes de la répétition s’effacent. Tu repars de zéro.']]}]},
{id:'imp',n:'4',t:'Imprimer',c:'#6D28D9',s:'La veille.',e:[
 {t:'QR codes et feuilles',go:'printcenter',l:[
  ['Clique sur ⟪🖨️ Impression|printcenter⟫, section 📱 QR Codes : clique ⟦🖨️ Imprimer⟧ sous « QR Juges ».','Une planche avec un QR par juge. Affiche-la en salle : chacun rescanne le sien après chaque pause.'],
  ['Imprime aussi « QR Juge secours » et « QR Public (Live + Classement) ».','Le premier sert à remplacer un juge, le second se colle aux murs pour le public.'],
  ['Ici, dans le Guide, choisis « Guide du juge » dans «Version papier» et imprime-le.','Une feuille à afficher à côté des QR : comment juger, les pauses, et quoi faire si ça bugue.'],
  ['Section 📋 Planning : imprime « Planning des juges ».','À afficher en salle, au cas où le réseau tombe.'],
  ['Section 📝 Scorecards : choisis le WOD, puis clique ⟦🖨️ Imprimer les scorecards⟧.','Ce sont les feuilles papier de secours.'],
  ['Section 🗺️ Plans de zone : clique ⟦🖨️ Imprimer tous les plans⟧.','Une page par heat pour l’équipe matériel.']],
  w:'Dans la fenêtre d’impression, tu peux choisir « Enregistrer en PDF » au lieu de l’imprimante.'}]},
{id:'jour',n:'5',t:'Jour J',c:'#C2410C',s:'Chacun son écran.',e:[
 {t:'Organisateur : pointer et sauvegarder',go:'jourj',l:[
  ['Clique sur ⟪🎯 Jour J|jourj⟫. Devant chaque nom, clique ⟦✓ Présent⟧, ⟦⏰ Retard⟧ ou ⟦✗ Absent⟧.','Le compteur « Présents » avance, tu vois tout de suite qui manque.'],
  ['Un juge est absent AVANT le premier heat du jour : clique ⟦✗ Absent⟧.','Ses lignes sont redonnées aux autres, selon leurs disponibilités. Le planning part tout seul sur les téléphones. Si tu recliques, il revient.'],
  ['Pour un absent du dimanche : choisis ⟦📅 Jour 2⟧ avant de cliquer ⟦✗ Absent⟧.','Le samedi et ses scores ne bougent pas. Pas besoin de republier.'],
  ['De temps en temps, clique ⟦💾 Sauvegarder la base⟧.','Un fichier avec tous les scores se télécharge. Garde-le.']],
  w:'Fais le pointage avant de lancer la journée : ensuite la rotation des juges ne bouge plus.'},
 {t:'Timekeeper (TK) : lancer la journée',r:'tk',url:'tk9delta.html',l:[
  ['Dans ⟪🏠 Accueil|accueil⟫, clique sur la tuile « ⏱ Time Keeper ».','Le tableau de bord du TK s’ouvre dans un nouvel onglet.'],
  ['Clique ⟦▶ LANCER LA JOURNÉE 1⟧.','S’il manque un juge ou un WOD, une fenêtre te le dit : ⟦Corriger d’abord⟧ ou ⟦▶ Lancer quand même⟧. Sinon le compte à rebours démarre sur tous les écrans.'],
  ['Ne touche plus à rien.','À zéro, le premier heat part dans chaque zone. Ensuite tout s’enchaîne seul : heat, time cap, inter-heat, heat suivant.'],
  ['Pour parler aux juges : écris dans la case de la zone, puis clique ⟦JUGES⟧, ⟦LIVE⟧ ou ⟦TOUS⟧.','Le message s’affiche en bandeau chez les juges, sans cacher leur bouton.'],
  ['Un juge n’a pas validé ? Ne fais rien.','À la fin du heat, son score est pris tout seul. S’il valide plus tard, son score final remplace celui du TK.']],
  w:'Garde cet onglet ouvert toute la journée. Ne lance qu’un seul TK.'},
 {t:'Timekeeper (TK) : surveiller le réseau',r:'tk',url:'tk9delta.html',l:[
  ['Clique sur le bandeau « 📈 ACTIVITÉ ».','Il s’ouvre. En haut, un curseur avance sur les heats de la journée.'],
  ['Regarde les courbes « Réseau orga » et « Public ».','La première nomme l’écran lent ou coupé. La seconde compte les clics du public.'],
  ['Si le réseau sature, appuie sur la tuile « PUBLIC ET ATHLÈTES », puis encore une fois pour confirmer.','Le public garde ses horaires et le dernier classement. Appuie de nouveau pour rouvrir.']]},
 {t:'Juge : du QR au score',r:'juge',url:'entry.html',l:[
  ['Scanne ton QR personnel, puis appuie sur ⟦ACCÉDER AU JUDGING⟧.','La page affiche « Salut » et ton prénom, avec ton planning.'],
  ['Une fois par jour, appuie sur ⟦🗑 PURGER & OUVRIR⟧.','Le téléphone repart propre. Tu arrives sur l’attente ou sur le briefing.'],
  ['Pendant le briefing, touche le « ? » à côté d’un mouvement.','Tu vois ce qui valide la rep et ce qui fait un no-rep.'],
  ['Attends. L’écran de jugement s’ouvre verrouillé (🔒), puis se débloque au GO.','Impossible de compter avant le départ.'],
  ['Appuie sur ⟦+ REP⟧ à chaque rep valide. En cas d’erreur : ⟦− 1 REP⟧.','Le score monte en direct sur le live.'],
  ['À la fin, tu as 20 secondes pour les dernières reps, puis appuie sur ⟦✅ VALIDER LE SCORE⟧.','Si tu oublies, le score part tout seul.'],
  ['Montre l’écran à l’équipe et appuie sur ⟦👁 VU PAR L’ÉQUIPE⟧.','Tu vois où aller pour le heat suivant. Le téléphone y passe tout seul : pas besoin de rescanner.']],
  w:'Plus de réseau ? Continue à compter : le score reste dans le téléphone et part au retour du réseau. Page fermée ou rechargée par erreur ? Rouvre-la, tu reprends où tu en étais.'},
 {t:'Timekeeper (TK) : du Jour 1 au Jour 2',r:'tk',url:'tk9delta.html',l:[
  ['Le soir du Jour 1 : rien à faire.','Après le dernier heat, le TK affiche « J1 TERMINÉ ». Laisse-le ouvert ou ferme-le.'],
  ['Le matin du Jour 2, sur le TK, clique ⟦▶ LANCER LA JOURNÉE 2⟧.','Le compte à rebours démarre, puis tout s’enchaîne comme la veille. Les scores du Jour 1 restent.']],
  w:'Entre les deux jours, ne clique ni sur ⟦🚀 Publier⟧ ni sur ⟦▶ LANCER LA JOURNÉE 1⟧ : ils effacent tous les scores.'},
 {t:'Juge : d’un jour à l’autre',r:'juge',url:'entry.html',l:[
  ['Après ton dernier heat du Jour 1, l’écran affiche « TOUS À L’APÉRO ! ».','Ta journée est finie. Avant de fermer la page, vérifie que tu as du réseau, pour que ton dernier score parte.'],
  ['Le matin du Jour 2, rescanne ton QR personnel, puis appuie sur ⟦ACCÉDER AU JUDGING⟧ et ⟦🗑 PURGER & OUVRIR⟧.','Ton premier heat du Jour 2 s’affiche. C’est le même QR que la veille.']]},
 {t:'La finale',r:'tk',go:'programme',opt:1,l:[
  ['Dans ⟪⏱ WODs|programme⟫, clique ⟦🏆 WOD Final⟧.','Le panneau de la finale s’ouvre.'],
  ['Remplis «Nom du final», «Format», «Durée (min)», «Score final», «Heure de départ» et «Jour du final».','C’est ce que verront le TK et les juges.'],
  ['Clique ⟦+ Mouvement⟧ et règle les reps et le poids de chaque catégorie.','Chaque juge verra les chiffres de sa catégorie.'],
  ['Sous « Nb équipes par catégorie », règle le « Top », puis clique ⟦⚡ Appliquer le cut⟧.','Les mieux classées de chaque catégorie deviennent finalistes. Tu peux en ajouter une à la main avec ⟦+ Ajouter⟧.'],
  ['Quand équipes et juges sont en place, clique ⟦🚀 LANCER LE FINAL⟧.','Un heat de finale par catégorie arrive chez le TK, comme heat suivant.'],
  ['Chaque juge scanne le « QR Juge secours » et prend sa ligne.','La finale n’a pas de juges attribués d’avance.']],
  w:'N’envoie la finale qu’au dernier moment : si le TK tourne en automatique, elle peut partir dans les secondes qui suivent.'},
 {t:'Live : l’écran du public',url:'live.html',l:[
  ['Dans ⟪🏠 Accueil|accueil⟫, clique sur la tuile « 📺 Live », puis sur ⟦⛶ Grand écran⟧.','Chrono, équipes et scores en plein écran, à projeter.'],
  ['Choisis ⟦Z1+Z2⟧, ⟦← Z2⟧ ou ⟦Z1 →⟧.','Les deux zones ensemble, ou une seule.'],
  ['En extérieur, clique ⟦☀️ Plein soleil⟧.','Les contrastes augmentent.']]}]},
{id:'pepin',n:'🚨',t:'En cas de pépin',c:'#B91C1C',s:'À lire avant le jour J.',e:[
 {t:'Il faut tout arrêter',r:'tk',verso:1,url:'tk9delta.html',l:[
  ['Sur le TK, clique ⟦🚨 ARRÊT URGENCE⟧.','Tout se fige aussitôt, sans confirmation : chronos, juges, live. Une sauvegarde se télécharge.'],
  ['Quand c’est réglé, clique ⟦REPRENDRE ▸⟧.','Quatre choix s’affichent.'],
  ['Clique « Reprendre au temps exact », « Reprendre avec décompte 3-2-1 » ou « Cooldown 1 min avant reprise ».','Le chrono repart où il s’était arrêté. Les scores sont gardés.'],
  ['Ou clique « Recommencer le heat ».','Chrono et scores du heat en cours reviennent à zéro. C’est définitif. Les juges recomptent depuis le début.']]},
 {t:'Un score est faux',go:'classement-admin',l:[
  ['Clique sur ⟪🏆 Classement|classement-admin⟫, puis ⟦✏️ Corriger / Secours⟧.','Les cases du tableau deviennent modifiables.'],
  ['Clique sur la case de l’équipe et du WOD.','Une bande s’ouvre sous l’équipe.'],
  ['Tape le score : 7:42 si l’équipe a fini, 85 si elle n’a pas fini (ses reps). Ajoute le tiebreak et le motif si besoin.','L’appli te montre ce qu’elle a compris.'],
  ['Clique ⟦✓ Enregistrer⟧, puis ⟦✅ Terminer⟧.','Points et places se recalculent sur tous les écrans. Le bouton ⟦ⓘ⟧ garde la trace de qui a changé quoi.']]},
 {t:'Le réseau coupe',r:'tk',url:'tk9delta.html',l:[
  ['Ne recharge rien et laisse le heat continuer.','Le chrono tourne encore et les juges continuent à compter sur leur téléphone.'],
  ['Demande aux juges de rester sur leur page après avoir validé.','L’écran indique que le score est en attente. Il part tout seul au retour du réseau.'],
  ['Vérifie la box, ou passe le PC en partage 4G.','Le bandeau « 📈 ACTIVITÉ » du TK montre quels écrans sont revenus.']]},
 {t:'Le téléphone d’un juge a rechargé la page',r:'juge',url:'entry.html',l:[
  ['Rouvre la page, ou rescanne ton QR.','Tu reviens sur ton heat avec ton comptage.'],
  ['Si l’écran « Score du bike à saisir » s’affiche, entre le chiffre et appuie sur ⟦Valider⟧.','Le score complet part. Sans le chiffre, appuie sur « Je n’ai pas le chiffre » et préviens l’organisateur.']]},
 {t:'Un juge manque pendant la compétition',r:'juge',verso:1,url:'entry.html?backup=1',l:[
  ['Une personne libre scanne le « QR Juge secours ».','Il voit les lignes du heat en cours et du suivant.'],
  ['Il choisit sa ligne, appuie sur ⟦Choisir cette lane⟧, puis écrit son prénom.','Si la ligne a déjà un juge, l’appli demande confirmation.'],
  ['Il juge le heat et valide.','« Remplacement terminé » s’affiche. Pour en faire un autre : ⟦➡️ Choisir un autre heat⟧.']],
  w:'Le remplacement vaut pour un heat à la fois. La rotation ne change pas : les autres juges gardent leur ligne.'},
 {t:'Une équipe ne se présente pas',r:'juge',url:'entry.html',l:[
  ['Le juge de la ligne appuie sur ⟦🚫 Absente⟧ et confirme.','La ligne est notée absente et le juge est libre pour aider ailleurs.'],
  ['Pour appeler le TK, le juge appuie sur ⟦📞 TK⟧.','Une alerte s’affiche sur l’écran du TK.']]},
 {t:'Les scores ont disparu',go:'jourj',l:[
  ['Clique sur ⟪🎯 Jour J|jourj⟫, puis ⟦♻️ Restaurer un instantané⟧.','La liste des sauvegardes automatiques s’affiche, la plus récente en premier.'],
  ['Choisis la bonne heure et tape RESTAURER.','Seuls les scores reviennent. Les heats et les horaires ne bougent pas.']],
  w:'⟦🚨 Import de secours…⟧ écrase TOUTE la base en ligne. À n’utiliser qu’en tout dernier recours.'}]},
{id:'apres',n:'6',t:'Après',c:'#0E7490',s:'Récompenser et remercier.',e:[
 {t:'La remise des prix',url:'podium.html',l:[
  ['Dans ⟪🏠 Accueil|accueil⟫, clique sur la tuile « 🏆 Podium », puis sur une catégorie.','La scène s’ouvre, noms cachés.'],
  ['Appuie sur la flèche → du clavier, trois fois.','Le 3ᵉ, puis le 2ᵉ, puis le 1ᵉʳ se dévoilent.'],
  ['Appuie encore sur → pour la catégorie suivante, ou sur Échap pour revenir.','La flèche ← recache la dernière carte.']]},
 {t:'Le bilan de chaque équipe',go:'analyse',l:[
  ['Clique sur ⟪📊 Débrief équipe|analyse⟫, puis ⟦🔄 Charger / Actualiser⟧.','Les scores de la compét arrivent.'],
  ['Choisis «Catégorie», puis «Équipe».','Rangs, points et progression s’affichent.'],
  ['Clique ⟦📸 Carte partageable⟧ ou ⟦📄 Exporter en PDF⟧.','Une image pour les réseaux, ou un PDF à envoyer.']]}]}
];
var GUIDE_JUGE={
 "etapes": [
  [
   "Scanne le QR à ton nom",
   "Appuie sur <b>ACCÉDER AU JUDGING</b>, puis <b>PURGER & OUVRIR</b>. Une fois par jour."
  ],
  [
   "Regarde ton heat, ta ligne et ton équipe",
   "Va te placer. Touche le « ? » à côté d’un mouvement : tu vois ce qui compte et ce qui est no-rep."
  ],
  [
   "Attends le GO",
   "L’écran est verrouillé. Il se débloque tout seul au départ."
  ],
  [
   "Compte les reps",
   "<b>+ REP</b> à chaque rep valide. Une erreur : <b>− 1 REP</b>. Un no-rep ne se compte pas."
  ],
  [
   "Valide le score",
   "Tu as 20 secondes pour les dernières reps, puis <b>VALIDER LE SCORE</b>. Avec un bike, un ergo ou une charge, entre le chiffre demandé."
  ],
  [
   "Montre l’écran à l’équipe",
   "Appuie sur <b>VU PAR L’ÉQUIPE</b>. Ton prochain heat s’affiche tout seul."
  ]
 ],
 "avant": "Téléphone chargé, son activé, luminosité à fond. Coupe le mode économie d’énergie. Repère ton QR affiché en salle : il sert après chaque pause. Un souci ? Appuie sur <b>TK</b>.",
 "pause": [
  "Attends que ton score soit <b>confirmé</b>.",
  "Regarde l’heure de ton prochain heat et ta ligne.",
  "Tu peux fermer la page et ranger ton téléphone."
 ],
 "retour": [
  "Rescanne ton QR, affiché en salle.",
  "Ton prochain heat, ta ligne et ton équipe s’affichent. Pas besoin de purger une deuxième fois le même jour.",
  "Sois sur ta ligne avant le départ."
 ],
 "secoursIntro": "Affiché avec les autres. Pour un juge absent ou un téléphone en panne, un heat à la fois.",
 "secours": [
  "Scanne le QR Juge secours",
  "Prends la ligne et appuie sur <b>Choisir cette lane</b>",
  "Écris ton prénom, juge et valide",
  "Pour continuer : <b>Choisir un autre heat</b>"
 ],
 "bugs": [
  [
   "« Score en attente de réseau »",
   "Reste sur la page. Le score part tout seul quand le réseau revient."
  ],
  [
   "Page fermée en plein heat",
   "Rouvre-la ou rescanne ton QR. Tu reprends où tu en étais."
  ],
  [
   "« Score du bike à saisir »",
   "Entre le chiffre et valide. Tu ne l’as pas ? Préviens l’organisateur."
  ],
  [
   "Le heat est parti, ton écran attend encore",
   "Recharge la page. Compte de tête, puis rattrape tes reps avec + REP."
  ],
  [
   "« Score non pris en compte »",
   "L’organisation a déjà validé un score. Va voir le head judge."
  ],
  [
   "Arrêt d’urgence",
   "Tout est bloqué, c’est normal. Tes reps sont gardées, attends la reprise."
  ],
  [
   "« Ce heat a été recommencé »",
   "Ton ancien score est effacé. Recompte depuis zéro."
  ],
  [
   "Plus de batterie ou téléphone en panne",
   "Prends un autre téléphone et scanne le QR Juge secours."
  ],
  [
   "« Juge introuvable »",
   "Ton QR n’est pas reconnu. Va voir l’organisateur."
  ],
  [
   "Équipe absente",
   "Appuie sur&nbsp;<b>Absente</b>&nbsp;et confirme."
  ]
 ]
};
/* QR imprimés sur les guides : ils ouvrent guide.html sur le téléphone (dessinés ici, donc sans réseau). */
var GUIDE_QR={"tout": [41, "M4 4h7v1h-7zM14 4h4v1h-4zM20 4h5v1h-5zM26 4h3v1h-3zM30 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM13 5h1v1h-1zM15 5h1v1h-1zM17 5h3v1h-3zM21 5h1v1h-1zM26 5h1v1h-1zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM12 6h3v1h-3zM16 6h2v1h-2zM19 6h4v1h-4zM24 6h4v1h-4zM30 6h1v1h-1zM32 6h3v1h-3zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM12 7h1v1h-1zM15 7h2v1h-2zM18 7h3v1h-3zM26 7h2v1h-2zM30 7h1v1h-1zM32 7h3v1h-3zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h2v1h-2zM19 8h1v1h-1zM21 8h2v1h-2zM25 8h1v1h-1zM27 8h2v1h-2zM30 8h1v1h-1zM32 8h3v1h-3zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM14 9h3v1h-3zM18 9h3v1h-3zM22 9h1v1h-1zM25 9h2v1h-2zM28 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h7v1h-7zM12 11h2v1h-2zM18 11h2v1h-2zM22 11h1v1h-1zM25 11h2v1h-2zM4 12h1v1h-1zM6 12h5v1h-5zM13 12h1v1h-1zM15 12h1v1h-1zM17 12h3v1h-3zM21 12h1v1h-1zM24 12h1v1h-1zM27 12h2v1h-2zM30 12h5v1h-5zM4 13h1v1h-1zM7 13h2v1h-2zM14 13h3v1h-3zM20 13h1v1h-1zM23 13h5v1h-5zM30 13h2v1h-2zM33 13h2v1h-2zM36 13h1v1h-1zM5 14h1v1h-1zM7 14h7v1h-7zM15 14h2v1h-2zM19 14h2v1h-2zM22 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM29 14h1v1h-1zM32 14h1v1h-1zM34 14h1v1h-1zM4 15h1v1h-1zM6 15h1v1h-1zM9 15h1v1h-1zM12 15h3v1h-3zM18 15h1v1h-1zM20 15h1v1h-1zM25 15h2v1h-2zM28 15h2v1h-2zM32 15h4v1h-4zM4 16h1v1h-1zM6 16h3v1h-3zM10 16h2v1h-2zM15 16h1v1h-1zM22 16h2v1h-2zM28 16h1v1h-1zM31 16h3v1h-3zM4 17h1v1h-1zM8 17h2v1h-2zM14 17h2v1h-2zM17 17h4v1h-4zM25 17h3v1h-3zM30 17h1v1h-1zM33 17h1v1h-1zM35 17h2v1h-2zM4 18h1v1h-1zM6 18h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM13 18h1v1h-1zM16 18h2v1h-2zM25 18h2v1h-2zM29 18h3v1h-3zM33 18h1v1h-1zM35 18h1v1h-1zM4 19h1v1h-1zM6 19h1v1h-1zM9 19h1v1h-1zM11 19h2v1h-2zM14 19h1v1h-1zM20 19h1v1h-1zM24 19h2v1h-2zM29 19h2v1h-2zM33 19h2v1h-2zM5 20h6v1h-6zM15 20h1v1h-1zM21 20h1v1h-1zM27 20h3v1h-3zM31 20h2v1h-2zM36 20h1v1h-1zM6 21h2v1h-2zM9 21h1v1h-1zM11 21h1v1h-1zM13 21h6v1h-6zM21 21h4v1h-4zM26 21h2v1h-2zM30 21h2v1h-2zM33 21h2v1h-2zM36 21h1v1h-1zM4 22h2v1h-2zM8 22h4v1h-4zM13 22h1v1h-1zM17 22h1v1h-1zM19 22h3v1h-3zM24 22h3v1h-3zM28 22h5v1h-5zM34 22h2v1h-2zM4 23h2v1h-2zM8 23h2v1h-2zM11 23h1v1h-1zM15 23h1v1h-1zM20 23h7v1h-7zM28 23h1v1h-1zM30 23h5v1h-5zM4 24h1v1h-1zM6 24h1v1h-1zM10 24h1v1h-1zM12 24h1v1h-1zM14 24h1v1h-1zM16 24h1v1h-1zM20 24h1v1h-1zM24 24h1v1h-1zM26 24h4v1h-4zM31 24h3v1h-3zM35 24h1v1h-1zM4 25h3v1h-3zM8 25h2v1h-2zM12 25h2v1h-2zM15 25h1v1h-1zM17 25h3v1h-3zM22 25h6v1h-6zM30 25h1v1h-1zM33 25h2v1h-2zM36 25h1v1h-1zM4 26h1v1h-1zM7 26h1v1h-1zM10 26h3v1h-3zM14 26h3v1h-3zM19 26h4v1h-4zM24 26h2v1h-2zM28 26h1v1h-1zM30 26h1v1h-1zM33 26h1v1h-1zM35 26h1v1h-1zM4 27h1v1h-1zM6 27h1v1h-1zM8 27h2v1h-2zM13 27h1v1h-1zM19 27h1v1h-1zM22 27h1v1h-1zM24 27h2v1h-2zM30 27h7v1h-7zM4 28h1v1h-1zM8 28h1v1h-1zM10 28h1v1h-1zM13 28h4v1h-4zM18 28h2v1h-2zM21 28h2v1h-2zM28 28h6v1h-6zM12 29h4v1h-4zM20 29h1v1h-1zM22 29h5v1h-5zM28 29h1v1h-1zM32 29h1v1h-1zM34 29h3v1h-3zM4 30h7v1h-7zM13 30h1v1h-1zM15 30h1v1h-1zM17 30h4v1h-4zM22 30h1v1h-1zM25 30h4v1h-4zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h2v1h-2zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h1v1h-1zM16 31h2v1h-2zM19 31h1v1h-1zM23 31h3v1h-3zM27 31h2v1h-2zM32 31h3v1h-3zM4 32h1v1h-1zM6 32h3v1h-3zM10 32h1v1h-1zM12 32h4v1h-4zM18 32h1v1h-1zM22 32h3v1h-3zM26 32h1v1h-1zM28 32h6v1h-6zM35 32h2v1h-2zM4 33h1v1h-1zM6 33h3v1h-3zM10 33h1v1h-1zM12 33h2v1h-2zM15 33h2v1h-2zM19 33h3v1h-3zM23 33h3v1h-3zM27 33h1v1h-1zM29 33h1v1h-1zM32 33h5v1h-5zM4 34h1v1h-1zM6 34h3v1h-3zM10 34h1v1h-1zM12 34h6v1h-6zM21 34h1v1h-1zM24 34h2v1h-2zM27 34h1v1h-1zM30 34h2v1h-2zM33 34h2v1h-2zM4 35h1v1h-1zM10 35h1v1h-1zM13 35h6v1h-6zM20 35h1v1h-1zM22 35h4v1h-4zM27 35h1v1h-1zM30 35h1v1h-1zM32 35h3v1h-3zM4 36h7v1h-7zM12 36h1v1h-1zM17 36h1v1h-1zM21 36h1v1h-1zM23 36h1v1h-1zM27 36h2v1h-2zM31 36h1v1h-1zM35 36h1v1h-1z"], "tk": [41, "M4 4h7v1h-7zM12 4h3v1h-3zM18 4h5v1h-5zM25 4h4v1h-4zM30 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM13 5h3v1h-3zM21 5h1v1h-1zM23 5h4v1h-4zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM14 6h2v1h-2zM17 6h1v1h-1zM19 6h1v1h-1zM24 6h2v1h-2zM28 6h1v1h-1zM30 6h1v1h-1zM32 6h3v1h-3zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM12 7h2v1h-2zM16 7h1v1h-1zM18 7h2v1h-2zM21 7h2v1h-2zM24 7h1v1h-1zM28 7h1v1h-1zM30 7h1v1h-1zM32 7h3v1h-3zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h2v1h-2zM15 8h4v1h-4zM21 8h4v1h-4zM27 8h2v1h-2zM30 8h1v1h-1zM32 8h3v1h-3zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h2v1h-2zM15 9h3v1h-3zM20 9h1v1h-1zM22 9h2v1h-2zM26 9h1v1h-1zM28 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h7v1h-7zM12 11h2v1h-2zM18 11h4v1h-4zM25 11h1v1h-1zM27 11h2v1h-2zM4 12h1v1h-1zM8 12h1v1h-1zM10 12h3v1h-3zM15 12h1v1h-1zM21 12h1v1h-1zM23 12h1v1h-1zM25 12h1v1h-1zM27 12h7v1h-7zM36 12h1v1h-1zM5 13h5v1h-5zM13 13h1v1h-1zM15 13h1v1h-1zM17 13h4v1h-4zM26 13h2v1h-2zM29 13h1v1h-1zM33 13h3v1h-3zM4 14h1v1h-1zM8 14h5v1h-5zM14 14h1v1h-1zM16 14h1v1h-1zM19 14h1v1h-1zM21 14h1v1h-1zM24 14h1v1h-1zM27 14h3v1h-3zM33 14h1v1h-1zM6 15h1v1h-1zM9 15h1v1h-1zM11 15h6v1h-6zM18 15h1v1h-1zM21 15h2v1h-2zM25 15h1v1h-1zM27 15h1v1h-1zM29 15h1v1h-1zM35 15h1v1h-1zM4 16h5v1h-5zM10 16h3v1h-3zM14 16h1v1h-1zM17 16h3v1h-3zM22 16h1v1h-1zM24 16h2v1h-2zM28 16h3v1h-3zM32 16h2v1h-2zM35 16h2v1h-2zM4 17h1v1h-1zM6 17h1v1h-1zM8 17h2v1h-2zM11 17h1v1h-1zM15 17h1v1h-1zM17 17h1v1h-1zM20 17h1v1h-1zM23 17h1v1h-1zM26 17h2v1h-2zM29 17h1v1h-1zM31 17h1v1h-1zM33 17h1v1h-1zM4 18h2v1h-2zM7 18h2v1h-2zM10 18h2v1h-2zM13 18h2v1h-2zM17 18h2v1h-2zM20 18h4v1h-4zM25 18h1v1h-1zM27 18h6v1h-6zM34 18h2v1h-2zM4 19h2v1h-2zM8 19h1v1h-1zM12 19h4v1h-4zM18 19h1v1h-1zM21 19h10v1h-10zM32 19h1v1h-1zM5 20h3v1h-3zM9 20h2v1h-2zM12 20h2v1h-2zM15 20h1v1h-1zM19 20h1v1h-1zM21 20h1v1h-1zM24 20h2v1h-2zM27 20h2v1h-2zM30 20h1v1h-1zM32 20h1v1h-1zM35 20h1v1h-1zM5 21h3v1h-3zM13 21h1v1h-1zM15 21h1v1h-1zM18 21h2v1h-2zM21 21h2v1h-2zM25 21h3v1h-3zM29 21h1v1h-1zM33 21h3v1h-3zM5 22h1v1h-1zM8 22h1v1h-1zM10 22h4v1h-4zM15 22h1v1h-1zM17 22h3v1h-3zM22 22h1v1h-1zM24 22h2v1h-2zM27 22h1v1h-1zM29 22h3v1h-3zM33 22h1v1h-1zM35 22h1v1h-1zM4 23h1v1h-1zM6 23h2v1h-2zM9 23h1v1h-1zM12 23h2v1h-2zM15 23h1v1h-1zM18 23h1v1h-1zM23 23h3v1h-3zM27 23h1v1h-1zM30 23h2v1h-2zM5 24h3v1h-3zM9 24h2v1h-2zM12 24h1v1h-1zM16 24h1v1h-1zM19 24h2v1h-2zM23 24h6v1h-6zM30 24h1v1h-1zM32 24h2v1h-2zM36 24h1v1h-1zM4 25h1v1h-1zM6 25h2v1h-2zM12 25h3v1h-3zM16 25h1v1h-1zM22 25h3v1h-3zM26 25h2v1h-2zM29 25h1v1h-1zM31 25h1v1h-1zM33 25h3v1h-3zM8 26h5v1h-5zM15 26h2v1h-2zM19 26h1v1h-1zM25 26h3v1h-3zM30 26h1v1h-1zM32 26h1v1h-1zM34 26h2v1h-2zM6 27h1v1h-1zM8 27h1v1h-1zM11 27h1v1h-1zM13 27h4v1h-4zM18 27h4v1h-4zM25 27h4v1h-4zM30 27h2v1h-2zM35 27h1v1h-1zM4 28h3v1h-3zM10 28h1v1h-1zM13 28h1v1h-1zM21 28h5v1h-5zM28 28h6v1h-6zM35 28h2v1h-2zM12 29h3v1h-3zM16 29h5v1h-5zM22 29h1v1h-1zM26 29h1v1h-1zM28 29h1v1h-1zM32 29h1v1h-1zM34 29h1v1h-1zM4 30h7v1h-7zM12 30h3v1h-3zM16 30h1v1h-1zM18 30h2v1h-2zM21 30h1v1h-1zM25 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h2v1h-2zM35 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM13 31h2v1h-2zM17 31h1v1h-1zM19 31h8v1h-8zM28 31h1v1h-1zM32 31h1v1h-1zM4 32h1v1h-1zM6 32h3v1h-3zM10 32h1v1h-1zM12 32h1v1h-1zM14 32h4v1h-4zM19 32h1v1h-1zM22 32h1v1h-1zM24 32h3v1h-3zM28 32h6v1h-6zM4 33h1v1h-1zM6 33h3v1h-3zM10 33h1v1h-1zM13 33h2v1h-2zM18 33h1v1h-1zM20 33h2v1h-2zM23 33h2v1h-2zM27 33h1v1h-1zM30 33h5v1h-5zM4 34h1v1h-1zM6 34h3v1h-3zM10 34h1v1h-1zM14 34h1v1h-1zM20 34h1v1h-1zM22 34h1v1h-1zM24 34h3v1h-3zM28 34h1v1h-1zM30 34h3v1h-3zM4 35h1v1h-1zM10 35h1v1h-1zM16 35h2v1h-2zM21 35h1v1h-1zM23 35h1v1h-1zM25 35h2v1h-2zM28 35h1v1h-1zM30 35h1v1h-1zM4 36h7v1h-7zM12 36h1v1h-1zM14 36h1v1h-1zM16 36h1v1h-1zM18 36h2v1h-2zM21 36h1v1h-1zM24 36h2v1h-2zM27 36h4v1h-4zM36 36h1v1h-1z"], "juge": [41, "M4 4h7v1h-7zM12 4h6v1h-6zM20 4h5v1h-5zM26 4h3v1h-3zM30 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM14 5h1v1h-1zM16 5h2v1h-2zM22 5h1v1h-1zM24 5h4v1h-4zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM13 6h1v1h-1zM21 6h1v1h-1zM23 6h2v1h-2zM27 6h2v1h-2zM30 6h1v1h-1zM32 6h3v1h-3zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM12 7h2v1h-2zM15 7h1v1h-1zM18 7h3v1h-3zM26 7h2v1h-2zM30 7h1v1h-1zM32 7h3v1h-3zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM14 8h3v1h-3zM18 8h1v1h-1zM24 8h1v1h-1zM30 8h1v1h-1zM32 8h3v1h-3zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM13 9h1v1h-1zM16 9h3v1h-3zM23 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h7v1h-7zM12 11h1v1h-1zM16 11h1v1h-1zM21 11h1v1h-1zM24 11h1v1h-1zM26 11h3v1h-3zM4 12h1v1h-1zM6 12h2v1h-2zM9 12h3v1h-3zM14 12h1v1h-1zM16 12h1v1h-1zM18 12h1v1h-1zM20 12h8v1h-8zM30 12h1v1h-1zM33 12h1v1h-1zM35 12h2v1h-2zM7 13h2v1h-2zM14 13h3v1h-3zM20 13h1v1h-1zM23 13h5v1h-5zM30 13h2v1h-2zM33 13h2v1h-2zM36 13h1v1h-1zM6 14h1v1h-1zM10 14h2v1h-2zM14 14h1v1h-1zM18 14h1v1h-1zM20 14h2v1h-2zM25 14h9v1h-9zM36 14h1v1h-1zM4 15h1v1h-1zM6 15h4v1h-4zM11 15h4v1h-4zM16 15h4v1h-4zM22 15h2v1h-2zM31 15h1v1h-1zM33 15h1v1h-1zM4 16h4v1h-4zM10 16h3v1h-3zM15 16h2v1h-2zM22 16h2v1h-2zM28 16h1v1h-1zM31 16h3v1h-3zM8 17h2v1h-2zM11 17h5v1h-5zM17 17h1v1h-1zM20 17h3v1h-3zM24 17h1v1h-1zM26 17h1v1h-1zM28 17h1v1h-1zM31 17h1v1h-1zM34 17h2v1h-2zM5 18h1v1h-1zM7 18h1v1h-1zM10 18h1v1h-1zM12 18h1v1h-1zM14 18h1v1h-1zM16 18h1v1h-1zM19 18h2v1h-2zM22 18h3v1h-3zM28 18h1v1h-1zM30 18h1v1h-1zM32 18h3v1h-3zM4 19h1v1h-1zM7 19h1v1h-1zM9 19h1v1h-1zM14 19h3v1h-3zM20 19h1v1h-1zM24 19h2v1h-2zM29 19h2v1h-2zM33 19h2v1h-2zM4 20h3v1h-3zM8 20h1v1h-1zM10 20h4v1h-4zM16 20h1v1h-1zM18 20h2v1h-2zM22 20h1v1h-1zM24 20h2v1h-2zM29 20h2v1h-2zM32 20h3v1h-3zM4 21h3v1h-3zM8 21h2v1h-2zM13 21h1v1h-1zM15 21h1v1h-1zM18 21h4v1h-4zM24 21h2v1h-2zM27 21h4v1h-4zM32 21h2v1h-2zM35 21h2v1h-2zM5 22h1v1h-1zM9 22h3v1h-3zM13 22h1v1h-1zM17 22h5v1h-5zM24 22h3v1h-3zM28 22h5v1h-5zM34 22h2v1h-2zM5 23h3v1h-3zM9 23h1v1h-1zM11 23h2v1h-2zM14 23h1v1h-1zM16 23h2v1h-2zM19 23h2v1h-2zM23 23h1v1h-1zM26 23h2v1h-2zM32 23h1v1h-1zM36 23h1v1h-1zM5 24h2v1h-2zM8 24h1v1h-1zM10 24h2v1h-2zM14 24h1v1h-1zM18 24h2v1h-2zM22 24h2v1h-2zM25 24h1v1h-1zM27 24h1v1h-1zM33 24h2v1h-2zM4 25h1v1h-1zM6 25h1v1h-1zM8 25h2v1h-2zM11 25h1v1h-1zM13 25h1v1h-1zM15 25h3v1h-3zM19 25h1v1h-1zM22 25h4v1h-4zM27 25h1v1h-1zM30 25h1v1h-1zM33 25h2v1h-2zM36 25h1v1h-1zM6 26h2v1h-2zM9 26h3v1h-3zM13 26h3v1h-3zM18 26h1v1h-1zM20 26h1v1h-1zM27 26h1v1h-1zM31 26h1v1h-1zM34 26h3v1h-3zM5 27h1v1h-1zM9 27h1v1h-1zM11 27h1v1h-1zM14 27h2v1h-2zM17 27h1v1h-1zM20 27h1v1h-1zM24 27h1v1h-1zM26 27h1v1h-1zM28 27h3v1h-3zM33 27h1v1h-1zM36 27h1v1h-1zM4 28h1v1h-1zM8 28h1v1h-1zM10 28h2v1h-2zM13 28h2v1h-2zM16 28h1v1h-1zM18 28h2v1h-2zM21 28h2v1h-2zM28 28h6v1h-6zM12 29h3v1h-3zM16 29h6v1h-6zM23 29h1v1h-1zM25 29h4v1h-4zM32 29h2v1h-2zM35 29h1v1h-1zM4 30h7v1h-7zM12 30h1v1h-1zM15 30h2v1h-2zM23 30h1v1h-1zM25 30h4v1h-4zM30 30h1v1h-1zM32 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h3v1h-3zM16 31h1v1h-1zM18 31h2v1h-2zM23 31h3v1h-3zM27 31h2v1h-2zM32 31h3v1h-3zM4 32h1v1h-1zM6 32h3v1h-3zM10 32h1v1h-1zM13 32h2v1h-2zM17 32h1v1h-1zM19 32h1v1h-1zM21 32h1v1h-1zM23 32h10v1h-10zM34 32h2v1h-2zM4 33h1v1h-1zM6 33h3v1h-3zM10 33h1v1h-1zM12 33h1v1h-1zM14 33h4v1h-4zM21 33h2v1h-2zM24 33h1v1h-1zM27 33h2v1h-2zM31 33h1v1h-1zM33 33h1v1h-1zM36 33h1v1h-1zM4 34h1v1h-1zM6 34h3v1h-3zM10 34h1v1h-1zM12 34h6v1h-6zM21 34h1v1h-1zM24 34h2v1h-2zM27 34h1v1h-1zM30 34h2v1h-2zM33 34h2v1h-2zM4 35h1v1h-1zM10 35h1v1h-1zM14 35h2v1h-2zM17 35h1v1h-1zM19 35h3v1h-3zM28 35h1v1h-1zM31 35h2v1h-2zM36 35h1v1h-1zM4 36h7v1h-7zM12 36h3v1h-3zM16 36h1v1h-1zM19 36h5v1h-5zM25 36h3v1h-3zM29 36h1v1h-1zM32 36h1v1h-1zM34 36h1v1h-1z"], "pepin": [41, "M4 4h7v1h-7zM13 4h1v1h-1zM15 4h2v1h-2zM20 4h1v1h-1zM22 4h3v1h-3zM26 4h3v1h-3zM30 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM14 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM26 5h1v1h-1zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM12 6h1v1h-1zM16 6h1v1h-1zM18 6h3v1h-3zM22 6h1v1h-1zM24 6h4v1h-4zM30 6h1v1h-1zM32 6h3v1h-3zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM12 7h1v1h-1zM14 7h3v1h-3zM19 7h1v1h-1zM22 7h1v1h-1zM26 7h2v1h-2zM30 7h1v1h-1zM32 7h3v1h-3zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h1v1h-1zM15 8h2v1h-2zM18 8h5v1h-5zM25 8h1v1h-1zM27 8h2v1h-2zM30 8h1v1h-1zM32 8h3v1h-3zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM14 9h1v1h-1zM16 9h1v1h-1zM18 9h1v1h-1zM22 9h1v1h-1zM25 9h2v1h-2zM28 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h7v1h-7zM12 11h1v1h-1zM16 11h1v1h-1zM18 11h1v1h-1zM20 11h1v1h-1zM22 11h5v1h-5zM4 12h1v1h-1zM6 12h5v1h-5zM13 12h1v1h-1zM16 12h3v1h-3zM21 12h1v1h-1zM23 12h2v1h-2zM27 12h2v1h-2zM30 12h5v1h-5zM5 13h5v1h-5zM13 13h2v1h-2zM16 13h2v1h-2zM20 13h2v1h-2zM23 13h5v1h-5zM30 13h2v1h-2zM33 13h2v1h-2zM36 13h1v1h-1zM4 14h1v1h-1zM6 14h2v1h-2zM9 14h2v1h-2zM12 14h2v1h-2zM16 14h6v1h-6zM24 14h1v1h-1zM26 14h1v1h-1zM29 14h1v1h-1zM32 14h1v1h-1zM34 14h1v1h-1zM5 15h1v1h-1zM7 15h3v1h-3zM11 15h2v1h-2zM14 15h4v1h-4zM20 15h3v1h-3zM25 15h2v1h-2zM28 15h2v1h-2zM32 15h4v1h-4zM4 16h2v1h-2zM7 16h2v1h-2zM10 16h3v1h-3zM14 16h1v1h-1zM18 16h1v1h-1zM20 16h1v1h-1zM23 16h1v1h-1zM28 16h1v1h-1zM31 16h3v1h-3zM6 17h1v1h-1zM8 17h2v1h-2zM11 17h1v1h-1zM14 17h1v1h-1zM16 17h1v1h-1zM19 17h1v1h-1zM22 17h6v1h-6zM30 17h1v1h-1zM33 17h1v1h-1zM35 17h2v1h-2zM7 18h2v1h-2zM10 18h1v1h-1zM14 18h4v1h-4zM19 18h2v1h-2zM24 18h3v1h-3zM29 18h3v1h-3zM33 18h1v1h-1zM35 18h1v1h-1zM5 19h1v1h-1zM8 19h1v1h-1zM11 19h2v1h-2zM16 19h1v1h-1zM19 19h1v1h-1zM25 19h1v1h-1zM29 19h2v1h-2zM33 19h2v1h-2zM4 20h3v1h-3zM9 20h4v1h-4zM14 20h2v1h-2zM19 20h1v1h-1zM21 20h1v1h-1zM23 20h1v1h-1zM27 20h3v1h-3zM31 20h2v1h-2zM36 20h1v1h-1zM4 21h1v1h-1zM6 21h4v1h-4zM13 21h2v1h-2zM22 21h3v1h-3zM26 21h2v1h-2zM30 21h2v1h-2zM33 21h2v1h-2zM36 21h1v1h-1zM4 22h1v1h-1zM6 22h1v1h-1zM10 22h1v1h-1zM12 22h1v1h-1zM14 22h1v1h-1zM19 22h2v1h-2zM22 22h1v1h-1zM24 22h3v1h-3zM28 22h5v1h-5zM34 22h2v1h-2zM5 23h1v1h-1zM7 23h1v1h-1zM9 23h1v1h-1zM12 23h1v1h-1zM14 23h1v1h-1zM20 23h1v1h-1zM23 23h4v1h-4zM28 23h1v1h-1zM30 23h5v1h-5zM5 24h1v1h-1zM7 24h1v1h-1zM9 24h2v1h-2zM13 24h1v1h-1zM15 24h1v1h-1zM18 24h1v1h-1zM22 24h1v1h-1zM26 24h4v1h-4zM31 24h3v1h-3zM35 24h1v1h-1zM4 25h2v1h-2zM7 25h2v1h-2zM12 25h1v1h-1zM14 25h1v1h-1zM16 25h5v1h-5zM23 25h5v1h-5zM30 25h1v1h-1zM33 25h2v1h-2zM36 25h1v1h-1zM4 26h1v1h-1zM6 26h1v1h-1zM9 26h2v1h-2zM17 26h1v1h-1zM21 26h2v1h-2zM25 26h1v1h-1zM28 26h1v1h-1zM30 26h1v1h-1zM33 26h1v1h-1zM35 26h1v1h-1zM4 27h1v1h-1zM6 27h2v1h-2zM9 27h1v1h-1zM12 27h3v1h-3zM16 27h3v1h-3zM20 27h1v1h-1zM22 27h1v1h-1zM25 27h1v1h-1zM30 27h5v1h-5zM4 28h1v1h-1zM7 28h1v1h-1zM10 28h4v1h-4zM15 28h3v1h-3zM21 28h2v1h-2zM28 28h6v1h-6zM35 28h1v1h-1zM12 29h1v1h-1zM14 29h3v1h-3zM18 29h1v1h-1zM20 29h7v1h-7zM28 29h1v1h-1zM32 29h1v1h-1zM34 29h3v1h-3zM4 30h7v1h-7zM14 30h4v1h-4zM19 30h3v1h-3zM25 30h1v1h-1zM27 30h2v1h-2zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h2v1h-2zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h4v1h-4zM17 31h3v1h-3zM21 31h5v1h-5zM27 31h2v1h-2zM32 31h3v1h-3zM4 32h1v1h-1zM6 32h3v1h-3zM10 32h1v1h-1zM12 32h2v1h-2zM16 32h2v1h-2zM20 32h1v1h-1zM23 32h2v1h-2zM26 32h1v1h-1zM28 32h6v1h-6zM35 32h2v1h-2zM4 33h1v1h-1zM6 33h3v1h-3zM10 33h1v1h-1zM12 33h1v1h-1zM15 33h2v1h-2zM18 33h2v1h-2zM21 33h5v1h-5zM27 33h1v1h-1zM29 33h1v1h-1zM32 33h5v1h-5zM4 34h1v1h-1zM6 34h3v1h-3zM10 34h1v1h-1zM12 34h2v1h-2zM16 34h2v1h-2zM19 34h3v1h-3zM24 34h2v1h-2zM27 34h1v1h-1zM30 34h2v1h-2zM33 34h2v1h-2zM4 35h1v1h-1zM10 35h1v1h-1zM13 35h1v1h-1zM15 35h2v1h-2zM19 35h1v1h-1zM22 35h1v1h-1zM24 35h2v1h-2zM27 35h1v1h-1zM30 35h1v1h-1zM32 35h3v1h-3zM4 36h7v1h-7zM12 36h1v1h-1zM14 36h2v1h-2zM17 36h1v1h-1zM19 36h1v1h-1zM21 36h1v1h-1zM27 36h2v1h-2zM31 36h1v1h-1zM35 36h1v1h-1z"]};
function guideQr(k,cls){ var q=GUIDE_QR[k]; return q?'<svg class="'+(cls||'gqr')+'" viewBox="0 0 '+q[0]+' '+q[0]+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path fill="#000" d="'+q[1]+'"/></svg>':''; }
