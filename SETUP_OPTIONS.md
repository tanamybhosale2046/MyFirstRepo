# 🚀 Getting Started - Setup Complete!

## ✅ What's Done
All dependencies are installed and TypeScript errors are fixed! You have **3 options** to run your application.

---

## 🎯 Option 1: Using MongoDB Atlas (Cloud) - RECOMMENDED ⭐

**Easiest option - no local setup needed!**

### Steps:
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a **M0 Free Cluster**
4. Get your connection string: `mongodb+srv://username:password@cluster.mongodb.net/meme-guesser`
5. Update `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/meme-guesser
   ```
6. Start your services (see below)

---

## 🎯 Option 2: Using Local MongoDB

### Install MongoDB on Windows:
1. Download from [MongoDB Community](https://www.mongodb.com/try/download/community)
2. Install with default settings
3. MongoDB should auto-start on `mongodb://localhost:27017`
4. Keep `backend/.env` as is:
   ```
   MONGODB_URI=mongodb://localhost:27017/meme-guesser
   ```

### Or use MongoDB Compass (GUI):
1. [Download MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to `mongodb://localhost:27017`
3. Run the same backend command

---

## 🎯 Option 3: Install Docker (Recommended for Production)

### Windows Docker Setup:
1. Install [Docker Desktop for Windows](https://docs.docker.com/docker-for-windows/install/)
2. Restart your computer
3. Then run:
   ```powershell
   npm run docker:up
   ```

---

## 🚀 Starting Your Application

### Once MongoDB is ready, use **3 separate PowerShell terminals**:

**Terminal 1 - Frontend (on port 3000):**
```powershell
cd frontend
npm start
```
→ Opens at http://localhost:3000

**Terminal 2 - Backend (on port 5000):**
```powershell
cd backend
npm run dev
```
→ API at http://localhost:5000

**Terminal 3 - ML Engine (on port 5001):**
```powershell
cd ml-engine
npm run dev
```
→ ML API at http://localhost:5001

---

## ✅ Check Services Are Running

Get the health status:
```powershell
# In a 4th terminal/PowerShell window:
curl http://localhost:3000
curl http://localhost:5000/api/health
curl http://localhost:5001/api/health
```

You should see responses confirming services are alive.

---

## 📊 Seed Database with Sample Memes

Once backend is running:

```powershell
# In another terminal
cd backend
npm run seed
```

This populates MongoDB with 10 sample memes for testing.

---

## 🎯 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| **Backend won't start** | MongoDB not running - use Option 1, 2, or 3 above |
| **Frontend won't start** | Kill process on port 3000: `netstat -ano \| findstr :3000` then `taskkill /PID <PID> /F` |
| **CORS errors** | Make sure all 3 services are running |
| **Models not loading** | Face-api.js models load from CDN - check internet connection |

---

## 📚 Next Steps After Starting

1. **Open browser**: http://localhost:3000
2. **Allow camera access** when prompted
3. **Make facial expressions** to test emotion detection
4. **See memes** recommended based on emotions
5. **Give feedback** on recommendations

---

## 🛠️ PowerShell Reminders

Remember:
- Use `;` instead of `&&` for chaining commands
- Use separate terminals for long-running services
- Use `Ctrl+C` to stop a service

Example:
```powershell
# ✅ Correct
cd frontend; npm start

# ❌ Wrong (won't work)
cd frontend && npm start
```

---

## 📖 Full Documentation

- **QUICKSTART.md** - 5-minute setup overview
- **POWERSHELL_GUIDE.md** - PowerShell-specific commands
- **API_REFERENCE.md** - All API endpoints
- **ARCHITECTURE.md** - How the system works
- **README.md** - Complete project information

---

## 🆘 Still Having Issues?

1. Check if you followed one of the 3 MongoDB options above
2. Make sure all 3 services are running in separate terminals
3. Check the logs output in each terminal
4. Verify ports aren't in use: 3000, 5000, 5001, 27017

---

## 🎉 Ready to Go!

Pick your MongoDB option above, start the 3 services in separate terminals, and visit **http://localhost:3000**

Let me know if you need help! 🚀
