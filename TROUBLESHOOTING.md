# Guide de dépannage

## Problèmes courants

### Le serveur ne démarre pas

1. **Vérifiez que les dépendances sont installées :**
   ```bash
   npm install
   ```

2. **Vérifiez que le port 3000 n'est pas déjà utilisé :**
   - Fermez les autres instances de Next.js
   - Ou changez le port : `npm run dev -- -p 3001`

3. **Nettoyez le cache Next.js :**
   ```bash
   rm -rf .next
   npm run dev
   ```
   Sur Windows PowerShell :
   ```powershell
   Remove-Item -Recurse -Force .next
   npm run dev
   ```

### Erreurs de compilation TypeScript

Si vous voyez des erreurs TypeScript :
1. Vérifiez que TypeScript est installé : `npm list typescript`
2. Redémarrez votre éditeur (VS Code, etc.)
3. Vérifiez que le fichier `tsconfig.json` est présent

### Erreurs de styles Tailwind

Si les styles ne s'appliquent pas :
1. Vérifiez que `tailwind.config.js` est présent
2. Vérifiez que `postcss.config.js` est présent
3. Vérifiez que `app/globals.css` contient les directives Tailwind

### Le site ne se charge pas dans le navigateur

1. Vérifiez que le serveur tourne (vous devriez voir "Ready" dans le terminal)
2. Ouvrez `http://localhost:3000` dans votre navigateur
3. Vérifiez la console du navigateur pour les erreurs (F12)

## Commandes utiles

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build de production
npm run build

# Lancer le build de production
npm start

# Vérifier les erreurs de lint
npm run lint
```

## Structure attendue

Assurez-vous que votre projet contient :
- `package.json`
- `tsconfig.json`
- `next.config.js`
- `tailwind.config.js`
- `postcss.config.js`
- `app/` (dossier avec les pages)
- `components/` (dossier avec les composants)




