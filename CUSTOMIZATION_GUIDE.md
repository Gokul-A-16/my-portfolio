# 🎬 GOKUL's Portfolio — Customization & Setup Guide

Welcome to your personal creative editing studio & technical portfolio website! This portfolio is built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS**, designed with an authentic **Creative Editing Studio & Production House** visual identity.

---

## 📁 Where Everything Lives

All your content (text, projects, photos, certificates, and links) is organized in one central file:
👉 **`src/data/portfolioData.ts`**

You do **not** need to touch complex React code to update your info — just edit `portfolioData.ts`!

---

## 1. 📸 How to Add Your Photos

### Main Hero Portrait
1. Save your portrait photo inside the folder:  
   `public/images/my-portrait.jpg` (or `.png`)
2. Open `src/data/portfolioData.ts` and set:
   ```ts
   heroPortraitPlaceholder: "/images/my-portrait.jpg",
   ```

### About Me Secondary Photo
1. Save your secondary photo:  
   `public/images/about-gokul.jpg`
2. Open `src/data/portfolioData.ts` and set:
   ```ts
   aboutPortraitPlaceholder: "/images/about-gokul.jpg",
   ```

### Photo Gallery Images
1. Save your photos in `public/images/`
2. In `src/data/portfolioData.ts`, find `photoGallery` and update the `placeholderUrl`:
   ```ts
   {
     id: "photo-1",
     title: "Editing Console Late Night Cut",
     caption: "Fine-tuning sound foley and color grading.",
     date: "2024",
     category: "Studio & Workspace",
     aspectRatio: "landscape",
     placeholderUrl: "/images/studio-cut.jpg"
   }
   ```

---

## 2. 🎞️ How to Add Your Editing Videos & Showreel

### Master Showreel
In `src/data/portfolioData.ts`, look for `showreelData`:
```ts
export const showreelData: EditingShowreel = {
  title: "GOKUL — CREATIVE EDITING SHOWREEL",
  tagline: "High-energy cuts, kinetic typography, pacing, and color science",
  timecode: "00:01:48:24",
  // Add your YouTube or Vimeo link here:
  videoEmbedUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID",
  ...
};
```

### Showcase Projects & Short-Form Reels
In `src/data/portfolioData.ts`, inside `editingProjects`:
- Set `videoUrl: "https://www.youtube.com/watch?v=..."` (or direct MP4 link)
- Set `fullWorkUrl: "https://instagram.com/p/..."` (or Behance/YouTube link)
- For **Color Grading Before/After Comparisons**, provide:
  ```ts
  beforeAfter: {
    beforeImage: "/images/your-log-still.jpg",
    afterImage: "/images/your-graded-still.jpg",
    beforeLabel: "RAW Log / S-Log3",
    afterLabel: "Color Graded (Film LUT)"
  }
  ```

---

## 3. 📜 How to Add & Pin Certificates

In `src/data/portfolioData.ts`, find the `certificates` array.

- **To pin an item in Top Highlights**: Set `isTopHighlight: true`.
- **To add a new certificate**:
  ```ts
  {
    id: "cert-new",
    title: "Your Certificate Name",
    issuer: "Issuing Organization",
    issueDate: "2024",
    category: "Editing & Creative", // or "Technical & CSBS", "Academic & College", "Workshops & Hackathons"
    isTopHighlight: true, // true shows it in the top spotlight cards!
    credentialId: "ID-123456",
    verificationUrl: "https://issuer.com/verify/123456",
    skillsCovered: ["Skill 1", "Skill 2"],
    description: "Brief summary of what you mastered.",
    imagePlaceholder: "/images/cert.jpg"
  }
  ```

---

## 4. 📄 How to Update Your Resume

1. Save your resume PDF as:  
   `public/resume.pdf`
2. That's it! The **"Download Resume"** buttons in the navbar and hero will automatically download your updated PDF.

---

## 5. 💬 How to Update Your Social Media & WhatsApp

In `src/data/portfolioData.ts`, find `socialLinks`:
```ts
export const socialLinks: SocialLinks = {
  github: "https://github.com/your-username",
  instagram: "https://instagram.com/your-instagram",
  linkedin: "https://linkedin.com/in/your-profile",
  
  // WHATSAPP: Type your country code + phone number without '+' or dashes
  // Example for India (+91 98765 43210): "919876543210"
  whatsappNumber: "919876543210", 
  
  whatsappMessage: "Hello Gokul! I saw your portfolio and would like to connect.",
  email: "your.email@example.com",
  phoneDisplay: "+91 98765 43210",
};
```
Once you enter your number, visitors clicking the **WhatsApp** button will instantly open a chat with you!

---

## 6. 🚀 Running and Deploying Your Site

### Run locally on your computer:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### Build for production:
```bash
npm run build
```
This generates an optimized, blazing-fast static build inside the `dist/` folder.

### Free One-Click Deployment:
1. **Vercel**: Push your project to GitHub and import it on [Vercel](https://vercel.com). It will automatically detect Vite and deploy in seconds!
2. **Netlify**: Drag and drop the `dist/` folder into [Netlify Drop](https://app.netlify.com/drop).
3. **GitHub Pages**: You can also host directly on GitHub Pages.

