# Deployment Guide / डिप्लॉयमेंट गाइड

## Step 1: GitHub Repository बनाएं / Create GitHub Repository

### English:
1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in top right → **"New repository"**
3. Repository name: `portfolio-website` (या कोई भी नाम)
4. Description: "Ultra-modern 3D portfolio website for Java Developer"
5. Make it **Public** (for free Vercel hosting) या **Private** (अगर आप चाहें)
6. **DO NOT** check "Initialize with README" (हमारे पास already code है)
7. Click **"Create repository"**

### हिंदी:
1. [GitHub.com](https://github.com) पर जाएं और login करें
2. Top right में **"+"** icon → **"New repository"** click करें
3. Repository name: `portfolio-website` (या कोई भी नाम)
4. Description: "Ultra-modern 3D portfolio website for Java Developer"
5. **Public** बनाएं (free Vercel hosting के लिए) या **Private** (अगर चाहें)
6. **"Initialize with README"** को check न करें (हमारे पास already code है)
7. **"Create repository"** click करें

---

## Step 2: Terminal में Git Commands चलाएं

### English:
Open Terminal और नीचे commands एक-एक करके चलाएं:

```bash
# 1. Project folder में जाएं
cd "/Users/dheerajkumarpandey/Documents/PartFolio Website"

# 2. Git initialize करें
git init

# 3. सभी files add करें
git add .

# 4. First commit करें
git commit -m "Initial commit: Ultra-modern 3D portfolio website"

# 5. GitHub repository का URL add करें (अपना username और repo name replace करें)
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
# Example: git remote add origin https://github.com/Dheerajpandey07/portfolio-website.git

# 6. Main branch set करें
git branch -M main

# 7. Code को GitHub पर push करें
git push -u origin main
```

### हिंदी:
Terminal खोलें और नीचे commands एक-एक करके चलाएं:

```bash
# 1. Project folder में जाएं
cd "/Users/dheerajkumarpandey/Documents/PartFolio Website"

# 2. Git initialize करें
git init

# 3. सभी files add करें
git add .

# 4. First commit करें
git commit -m "Initial commit: Ultra-modern 3D portfolio website"

# 5. GitHub repository का URL add करें (अपना username और repo name replace करें)
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
# Example: git remote add origin https://github.com/Dheerajpandey07/portfolio-website.git

# 6. Main branch set करें
git branch -M main

# 7. Code को GitHub पर push करें
git push -u origin main
```

**Note:** अगर पहली बार push कर रहे हैं, तो GitHub username और password/personal access token माँगेगा।

---

## Step 3: Vercel पर Deploy करें (Recommended)

### English:
Vercel Next.js के लिए best platform है - **free, fast, और automatic deployments**:

1. Go to [Vercel.com](https://vercel.com) और **"Sign Up"** करें (GitHub account से login करें)
2. Dashboard में **"Add New..."** → **"Project"** click करें
3. **"Import Git Repository"** section में अपना GitHub repository select करें
4. Click **"Import"**
5. Vercel automatically detect करेगा कि यह Next.js project है
6. **Framework Preset:** Next.js (auto-detected)
7. **Root Directory:** `./` (default)
8. **Build Command:** `npm run build` (auto)
9. **Output Directory:** `.next` (auto)
10. Click **"Deploy"**
11. 2-3 minutes में आपका portfolio live हो जाएगा! 🚀
12. Vercel आपको एक URL देगा जैसे: `https://your-portfolio.vercel.app`

### हिंदी:
Vercel Next.js के लिए सबसे बेहतर platform है - **free, fast, और automatic deployments**:

1. [Vercel.com](https://vercel.com) पर जाएं और **"Sign Up"** करें (GitHub account से login करें)
2. Dashboard में **"Add New..."** → **"Project"** click करें
3. **"Import Git Repository"** section में अपना GitHub repository select करें
4. **"Import"** click करें
5. Vercel automatically detect करेगा कि यह Next.js project है
6. **Framework Preset:** Next.js (auto-detected)
7. **Root Directory:** `./` (default)
8. **Build Command:** `npm run build` (auto)
9. **Output Directory:** `.next` (auto)
10. **"Deploy"** click करें
11. 2-3 minutes में आपका portfolio live हो जाएगा! 🚀
12. Vercel आपको एक URL देगा जैसे: `https://your-portfolio.vercel.app`

---

## Step 4: Custom Domain (Optional)

### English:
अगर आप अपना custom domain चाहते हैं (जैसे `dheerajpanday.com`):

1. Vercel Dashboard → अपना Project → **"Settings"** → **"Domains"**
2. अपना domain add करें
3. DNS settings अपने domain provider (GoDaddy, Namecheap, etc.) में update करें
4. Vercel automatically SSL certificate provide करेगा (HTTPS)

### हिंदी:
अगर आप अपना custom domain चाहते हैं (जैसे `dheerajpanday.com`):

1. Vercel Dashboard → अपना Project → **"Settings"** → **"Domains"**
2. अपना domain add करें
3. DNS settings अपने domain provider (GoDaddy, Namecheap, etc.) में update करें
4. Vercel automatically SSL certificate provide करेगा (HTTPS)

---

## Future Updates / भविष्य में Updates

### English:
अगर आप code में changes करते हैं:

```bash
git add .
git commit -m "Updated portfolio content"
git push origin main
```

Vercel automatically detect करेगा और नया deployment start कर देगा!

### हिंदी:
अगर आप code में changes करते हैं:

```bash
git add .
git commit -m "Updated portfolio content"
git push origin main
```

Vercel automatically detect करेगा और नया deployment start कर देगा!

---

## Troubleshooting / समस्याएं

### English:
- **Build fails?** Check Vercel build logs में errors
- **Images not loading?** Make sure files are in `public/` folder
- **Git push fails?** Check GitHub username/password या use Personal Access Token

### हिंदी:
- **Build fail हो रहा है?** Vercel build logs में errors check करें
- **Images load नहीं हो रही?** Files `public/` folder में होनी चाहिए
- **Git push fail हो रहा है?** GitHub username/password check करें या Personal Access Token use करें

---

## Quick Summary / जल्दी सारांश

```bash
# 1. GitHub repo create करें (website पर)
# 2. Terminal में:
cd "/Users/dheerajkumarpandey/Documents/PartFolio Website"
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
git branch -M main
git push -u origin main

# 3. Vercel.com पर जाकर import करें
# 4. Deploy! 🚀
```

Good luck! / शुभकामनाएं! 🎉
