/**
 * Guide du Tiers Âge : sauvegarde privée dans ton Google Drive.
 *
 * L'appli envoie ses données ici à chaque changement. Le script les écrit dans
 * « Guide Tiers Âge/guide-tiers-age-sauvegarde.json » et garde une copie par jour
 * (les 10 derniers jours) dans le sous-dossier « historique ».
 *
 * Mise en place : voir le README du dépôt, partie « Sauvegarde Google Drive ».
 */

// Mets ici une clé secrète (n'importe quelle suite de lettres et chiffres),
// et recopie exactement la même dans l'appli (onglet Savoir).
const CLE = "REMPLACE_MOI";

const DOSSIER = "Guide Tiers Âge";
const FICHIER = "guide-tiers-age-sauvegarde.json";
const HISTORIQUE = 10;

// À lancer une fois à la main pour accepter les autorisations Google Drive.
function autoriser() {
  dossier_();
}

function doPost(e) {
  try {
    const corps = JSON.parse(e.postData.contents);
    if (corps.cle !== CLE) return repondre_({ ok: false, erreur: "clé invalide" });
    const d = dossier_();
    const maintenant = new Date().toISOString();
    const contenu = JSON.stringify({ enregistreLe: maintenant, resume: corps.resume, donnees: corps.donnees }, null, 2);
    const it = d.getFilesByName(FICHIER);
    if (it.hasNext()) {
      const f = it.next();
      archiver_(d, f);
      f.setContent(contenu);
    } else {
      d.createFile(FICHIER, contenu, "application/json");
    }
    return repondre_({ ok: true, le: maintenant });
  } catch (err) {
    return repondre_({ ok: false, erreur: String(err) });
  }
}

function doGet(e) {
  if (!e.parameter || e.parameter.cle !== CLE) return repondre_({ ok: false, erreur: "clé invalide" });
  const it = dossier_().getFilesByName(FICHIER);
  if (!it.hasNext()) return repondre_({ ok: false, erreur: "aucune sauvegarde" });
  return repondre_({ ok: true, sauvegarde: JSON.parse(it.next().getBlob().getDataAsString()) });
}

/* Une copie par jour avant d'écraser, on garde les HISTORIQUE plus récentes */
function archiver_(d, f) {
  const h = sousDossier_(d, "historique");
  const jour = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");
  const nom = "sauvegarde-" + jour + ".json";
  if (!h.getFilesByName(nom).hasNext()) f.makeCopy(nom, h);
  const fichiers = [];
  const it = h.getFiles();
  while (it.hasNext()) fichiers.push(it.next());
  fichiers.sort((a, b) => b.getName().localeCompare(a.getName()));
  fichiers.slice(HISTORIQUE).forEach(x => x.setTrashed(true));
}

function dossier_() {
  const it = DriveApp.getFoldersByName(DOSSIER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(DOSSIER);
}

function sousDossier_(parent, nom) {
  const it = parent.getFoldersByName(nom);
  return it.hasNext() ? it.next() : parent.createFolder(nom);
}

function repondre_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
