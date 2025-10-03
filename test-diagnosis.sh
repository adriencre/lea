#!/bin/bash

echo "🧪 Test du système de diagnostic - App Lea"
echo "=========================================="
echo ""

# Vérifier que le backend est en cours d'exécution
echo "🔍 Vérification que le backend est en cours d'exécution..."
if ! curl -s http://localhost:3000/api/cases > /dev/null; then
    echo "❌ Le backend n'est pas accessible sur http://localhost:3000"
    echo "   Veuillez démarrer le backend avec: cd backend && npm run dev"
    exit 1
fi

echo "✅ Backend accessible"
echo ""

# Aller dans le dossier backend
cd backend

echo "🚀 Démarrage des tests du système de diagnostic..."
echo ""

# Exécuter les tests
npx ts-node src/test-diagnosis-system.ts

echo ""
echo "🏁 Tests terminés"
