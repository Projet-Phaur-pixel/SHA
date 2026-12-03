// Ajoute les permissions micro/caméra à l'application Android (Capacitor).
// Usage : node ajouter-permissions.js   (depuis le dossier du projet, après "npx cap add android")
const fs = require("fs");
const f = "android/app/src/main/AndroidManifest.xml";
if (!fs.existsSync(f)) { console.log("Fichier introuvable : " + f + "\nLance d'abord : npx cap add android"); process.exit(1); }
let x = fs.readFileSync(f, "utf8");
const perms = ["INTERNET", "CAMERA", "RECORD_AUDIO", "MODIFY_AUDIO_SETTINGS"];
let add = "";
perms.forEach(p => { if (!x.includes('android.permission.' + p + '"')) add += '    <uses-permission android:name="android.permission.' + p + '" />\n'; });
if (!add) { console.log("Permissions déjà présentes."); process.exit(0); }
if (!x.includes("<application")) { console.log("Balise <application introuvable."); process.exit(1); }
x = x.replace(/(\s*)<application/, "\n" + add + "$1<application");
fs.writeFileSync(f, x);
console.log("Permissions ajoutées :\n" + add);
