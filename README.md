# 🕵️ Dossier N° 0M-7 — Décodeur Morse

Un outil de chiffrement/déchiffrement Morse en JavaScript vanilla, habillé comme un dossier d'espionnage classifié.

Traduisez un message en français vers le code Morse, ou décodez un signal Morse reçu — le tout directement dans le navigateur, sans dépendance externe.

## ✨ Aperçu
![alt text](image.png)

## ✨ Fonctionnalités

- **Chiffrer** un message français en Morse (`①`)
- **Déchiffrer** un signal Morse en français (`②`)
<!-- - Détection des caractères non reconnus (accents, chiffres, ponctuation) avec message d'erreur explicite affiché directement dans le résultat -->
- Interface thématisée "dossier classifié" (police machine à écrire, tampon, effet lampe de signalisation)

## 🚀 Utilisation

1. **Pour chiffrer :** écris ton message dans le premier champ, clique sur **"▼ traduit en morse ▼"**
2. **Pour déchiffrer :** colle ton signal Morse dans le second champ — un espace entre chaque lettre, un `/` entre chaque mot — puis clique sur **"▼ traduit en français ▼"**


## 📁 Structure du projet

```
.
├── index.html      # Structure de la page (2 sections : chiffrer / déchiffrer)
├── style.css        # Habillage visuel (thème dossier classifié)
├── script.js         # Logique d'encodage/décodage
└── README.md
```

## ⚙️ Comment ça fonctionne

Le code repose sur deux dictionnaires (objets JS) qui font correspondre lettres et symboles Morse dans les deux sens :

```javascript
const latinToMorse = { 'A': '.-', 'B': '-...', /* ... */ ' ': '/' }
const morseToLatin = { '-': 'T', '--': 'M', /* ... */ '/': ' ' }
```

**Encodage (français → Morse)**
1. `getLatinCharacterList` découpe le message lettre par lettre
2. `translateLatinCharacter` traduit chaque lettre via `latinToMorse` 
3. `encode` assemble le tout dans un tableau

**Décodage (Morse → français)**
1. `getMorseCharacterList` découpe le signal sur les espaces
2. `translateMorseCharacter` traduit chaque symbole via `morseToLatin` 
3. `decode` assemble le résultat


## ⚠️ Format attendu pour le décodage

Le signal Morse doit respecter strictement :
- **un espace** entre chaque lettre
- **un `/`** entouré d'espaces entre chaque mot

Exemple valide : `-... --- -. .--- --- ..- .-. / - --- ..`

## 🛠️ Technologies

- HTML / CSS / JavaScript vanilla (aucune librairie, aucun framework)
- Polices : [Staatliches](https://fonts.google.com/specimen/Staatliches), [Special Elite](https://fonts.google.com/specimen/Special+Elite), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (Google Fonts)

## 📌 Limites connues

- Les caractères accentués, chiffres et ponctuation ne sont pas reconnus (alphabet A-Z et espace uniquement)
- Le décodage exige un espacement strict (un double espace ou un `/` mal placé casse la traduction)

## 👤 Auteur

Projet réalisé dans le cadre de la formation Ada Tech School.
