# PowerShell Command Reference

Since you're using PowerShell on Windows, use these commands instead of bash syntax:

## Command Syntax Differences

**Bash (Linux/Mac):** `command1 && command2`  
**PowerShell (Windows):** `command1; command2`

## Starting Services

### Option 1: Using Docker (Recommended)
```powershell
npm run docker:up
```

### Option 2: Manual Setup (Separate Terminals)

**Terminal 1 - Frontend:**
```powershell
cd frontend; npm start
```

**Terminal 2 - Backend:**
```powershell
cd backend; npm run dev
```

**Terminal 3 - ML Engine:**
```powershell
cd ml-engine; npm run dev
```

### Option 3: Development with MongoDB

**Terminal 1 - MongoDB (if not using Docker):**
```powershell
# Using Docker for MongoDB only
docker run -d -p 27017:27017 --name meme-mongo mongo:latest
```

**Terminal 2 - Backend (with seeding):**
```powershell
cd backend; npm run seed
```

## Useful Commands

```powershell
# Check if services are running
curl http://localhost:3000
curl http://localhost:5000/api/health
curl http://localhost:5001/api/health

# View logs
docker-compose logs -f

# Stop all services
npm run docker:down

# Clean up everything
docker-compose down -v
```

## PowerShell Tips

1. **Use semicolons (;)** instead of && for command chaining
2. **Use separate terminals** for long-running processes
3. **Use `cd` command** to navigate directories
4. **Use `curl`** for testing endpoints (built-in on Windows 10+)

## Keyboard Shortcuts

- **Ctrl+C**: Stop running process
- **Up Arrow**: Recall previous command
- **Tab**: Auto-complete command

---

**All dependencies are installed!** You're ready to run your application. 🚀
