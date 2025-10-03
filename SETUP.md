# 🚀 Quick Setup Guide

Follow these steps to get the app running in < 10 minutes.

## Step 1: Install Prerequisites

1. **Install Node.js 18+** from [nodejs.org](https://nodejs.org/)
2. **Install PNPM** (faster than npm):
   ```bash
   npm install -g pnpm
   ```

3. **Install PostgreSQL**:
   - macOS: `brew install postgresql@15`
   - Ubuntu: `sudo apt install postgresql`
   - Windows: Download from [postgresql.org](https://www.postgresql.org/download/)

4. **Install Expo Go** on your phone:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

## Step 2: Get a Groq API Key

1. Go to [console.groq.com](https://console.groq.com)
2. Sign up for a free account
3. Create an API key
4. Copy the key (you'll need it in Step 4)

## Step 3: Setup Database

```bash
# Start PostgreSQL
# macOS:
brew services start postgresql@15

# Ubuntu:
sudo service postgresql start

# Create database
createdb nursing_app

# Or using psql:
psql postgres
CREATE DATABASE nursing_app;
\q
```

## Step 4: Configure Environment

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
DATABASE_URL="postgresql://YOUR_USERNAME:YOUR_PASSWORD@localhost:5432/nursing_app"
GROQ_API_KEY="your_actual_groq_api_key_here"
PORT=3000
NODE_ENV=development
```

**Replace:**
- `YOUR_USERNAME` with your PostgreSQL username (often your system username)
- `YOUR_PASSWORD` with your PostgreSQL password (may be empty for local dev)
- `your_actual_groq_api_key_here` with the key from Step 2

## Step 5: Install Dependencies

```bash
# From the App_lea directory
pnpm install
```

This installs dependencies for both backend and frontend.

## Step 6: Initialize Database

```bash
cd backend
pnpm db:migrate
pnpm db:seed
```

This creates tables and adds sample data including:
- 1 clinical case (chest pain)
- 1 test user (username: `student`, password: `password123`)

## Step 7: Update Frontend API URL

Edit `Lea/services/api.ts`:

**For iOS Simulator or Android Emulator:**
- Keep as is: `http://localhost:3000/api`

**For Physical Phone:**
1. Find your computer's IP address:
   ```bash
   # macOS/Linux:
   ifconfig | grep "inet "
   
   # Windows:
   ipconfig
   ```
2. Update the URL to: `http://YOUR_IP:3000/api`
   (e.g., `http://192.168.1.100:3000/api`)

## Step 8: Start the App

**Terminal 1 - Backend:**
```bash
cd backend
pnpm dev
```

You should see: `🚀 Server running on http://localhost:3000`

**Terminal 2 - Frontend:**
```bash
cd Lea
pnpm start
```

You should see a QR code.

## Step 9: Run on Your Device

**Option A: Physical Phone**
1. Make sure phone and computer are on the same WiFi
2. Open Expo Go app
3. Scan the QR code from Terminal 2

**Option B: iOS Simulator** (macOS only)
1. Press `i` in Terminal 2

**Option C: Android Emulator**
1. Start Android emulator
2. Press `a` in Terminal 2

## Step 10: Test the App

1. App should open showing "Cas Cliniques"
2. Tap on "Douleur thoracique aiguë"
3. Try asking questions:
   - "Quelles sont ses constantes ?"
   - "A-t-il des antécédents ?"
   - "Quel est son pouls ?"

## ✅ Success Checklist

- [ ] PostgreSQL is running
- [ ] Database `nursing_app` exists
- [ ] Backend server is running on port 3000
- [ ] Expo dev server is running
- [ ] App opens on phone/simulator
- [ ] You can see a case in the list
- [ ] You can open the case and see the chat
- [ ] You can ask questions and get responses

## 🐛 Common Issues

### "Cannot connect to database"
- Check PostgreSQL is running: `pg_isready`
- Verify DATABASE_URL in `backend/.env`
- Make sure database exists: `psql -l`

### "Groq API error"
- Check GROQ_API_KEY in `backend/.env`
- Verify key is valid at console.groq.com

### "Network request failed" on phone
- Make sure phone and computer are on same WiFi
- Update API URL to use your computer's IP address
- Check firewall isn't blocking port 3000

### "Module not found"
- Run `pnpm install` again
- Clear cache: `pnpm --filter Lea start --clear`

### Backend port already in use
- Kill process: `lsof -ti:3000 | xargs kill -9`
- Or change PORT in `backend/.env`

## 📞 Need Help?

Check the full README.md for more details.

