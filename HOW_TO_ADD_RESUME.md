# How to Add Your Resume to the Portfolio

## 📄 Step-by-Step Instructions

### Step 1: Prepare Your Resume
1. Make sure your resume is in **PDF format**
2. Rename your PDF file to: `Tejaswini_Marupaka_Resume.pdf`

### Step 2: Create the Public Folder
Since you're using Vite, you need to create a `public` folder in the root of your project:

```
your-project/
├── public/                  ← Create this folder
│   └── Tejaswini_Marupaka_Resume.pdf   ← Put your PDF here
├── src/
├── package.json
└── README.md
```

### Step 3: Upload Your Resume
1. In your project root directory (same level as `src` folder), create a new folder called `public`
2. Place your resume PDF file `Tejaswini_Marupaka_Resume.pdf` inside the `public` folder

### Step 4: Test It
1. Run your development server: `npm run dev` or `pnpm run dev`
2. Navigate to the Resume section
3. Click the **"Download Resume"** button - it should download your PDF
4. Click the **"View Online"** button - it should open your PDF in a new tab

## ✅ What's Already Done

The code has been updated to:
- ✅ Download your resume when clicking "Download Resume" button
- ✅ Open your resume in a new tab when clicking "View Online" button
- ✅ Use the correct filename: `Tejaswini_Marupaka_Resume.pdf`

## 📁 File Structure Should Look Like This

```
your-portfolio/
├── public/
│   └── Tejaswini_Marupaka_Resume.pdf  ← Your resume goes here
├── src/
│   ├── app/
│   │   ├── components/
│   │   └── App.tsx
│   └── styles/
├── package.json
└── README.md
```

## 🚀 When You Deploy

### For GitHub Pages / Netlify / Vercel:
Your resume in the `public` folder will automatically be included in the build. The download and view buttons will work perfectly!

## 💡 Alternative: If You Want a Different Filename

If you want to use a different filename for your PDF, update this line in `/src/app/components/Resume.tsx`:

```typescript
// Change this line (appears twice in the file):
link.href = '/Tejaswini_Marupaka_Resume.pdf';

// To your desired filename:
link.href = '/YourFileName.pdf';
```

## ⚠️ Important Notes

1. **File must be in the `public` folder** - not inside `src`
2. **Keep the exact filename** as specified or update the code
3. **PDF format only** - make sure it's not .docx or other formats
4. After adding the file, you may need to **restart your dev server** for changes to take effect

## ✨ You're All Set!

Once you place your resume PDF in the `public` folder, both buttons will work:
- 📥 **Download Resume** - Downloads the PDF to user's computer
- 🔍 **View Online** - Opens the PDF in a new browser tab

---

Need help? Make sure:
- [ ] `public` folder exists in project root
- [ ] Resume PDF is named `Tejaswini_Marupaka_Resume.pdf`
- [ ] Resume is in PDF format
- [ ] Dev server is restarted after adding the file
