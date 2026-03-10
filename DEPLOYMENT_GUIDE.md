# ECO-WELD Website - Deployment Guide 🚀

## Quick Deployment (Choose One Method)

---

## **METHOD 1: Vercel (RECOMMENDED - Easiest)**

### Why Vercel?
- ✅ Free tier includes unlimited deployments
- ✅ Automatic HTTPS (SSL certificate)
- ✅ Lightning-fast CDN
- ✅ Custom domain support
- ✅ Zero configuration needed
- ✅ Git integration

### Steps:

**1. Install Vercel CLI:**
```bash
npm install -g vercel
```

**2. Deploy your site:**
```bash
cd c:\Users\varad\Downloads\Eco
vercel --prod
```

**3. Follow the prompts:**
- Link to Vercel account (create free account at vercel.com)
- Select project settings
- Done! Your site is live

**4. Connect your domain:**
- Go to vercel.com dashboard
- Select your project
- Go to Settings → Domains
- Add your eco-weld.com domain
- Update DNS records (Vercel will guide you)

### Time: 5-10 minutes

---

## **METHOD 2: Netlify**

### Why Netlify?
- ✅ Very user-friendly
- ✅ Free tier is generous
- ✅ Easy domain setup
- ✅ Built-in form handling (optional upgrade)

### Steps:

**1. Build your site:**
```bash
npm run build
```

**2. Option A - Drag & Drop (Easiest):**
- Go to netlify.com
- Create free account
- Drag the `dist` folder to the deploy area
- Done!

**3. Option B - CLI:**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Time: 3-5 minutes

---

## **METHOD 3: GitHub Pages (Free)**

### Why GitHub Pages?
- ✅ Completely free
- ✅ Works with custom domain
- ✅ Git-based deployment

### Steps:

**1. Create GitHub repository:**
- Go to github.com
- Create new repository named `eco-weld`

**2. Update vite.config.js:**
```javascript
export default {
  base: '/eco-weld/',  // Change if deploying to username.github.io
}
```

**3. Build and deploy:**
```bash
npm run build
```

**4. Use GitHub CLI or upload dist folder**

### Time: 10-15 minutes

---

## **METHOD 4: Traditional Web Host (cPanel/Plesk)**

### If you already have hosting:

**1. Build for production:**
```bash
npm run build
```

**2. Upload `dist` folder contents:**
- Use FTP or file manager
- Upload to `public_html` folder
- Make sure `index.html` is in the root

**3. Configure domain:**
- Point domain DNS to your hosting
- May need to restart server

### Time: 15-30 minutes

---

## **After Deployment - What to Do Next**

### 1. **Verify Your Site Works**
```bash
Visit: https://your-domain.com
Check:
- ✓ Page loads
- ✓ Images show
- ✓ Links work
- ✓ Form submits
```

### 2. **Setup FormSubmit Email**

The form will work but needs one-time setup:

**Step 1:** Submit form once from your live site
**Step 2:** Check FormSubmit.co confirmation email
**Step 3:** Click confirmation link
**Step 4:** All future emails will be delivered to admin@eco-weld.com

### 3. **Add Google Analytics (Optional)**

To track visitors:

1. Go to google.com/analytics
2. Create new property for your domain
3. Get your Tracking ID
4. Add to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_TRACKING_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_TRACKING_ID');
</script>
```

### 4. **Test Mobile Experience**
- Visit your site on phone
- Check hamburger menu works
- Form submits correctly
- Images display properly

---

## **EMAIL SETUP FOR INQUIRIES**

### Current Setup:
- Form sends to: `admin@eco-weld.com`
- Service: FormSubmit.co (free)

### To Receive Emails:

**First Time Only:**
1. Submit a test form from your live site
2. FormSubmit sends confirmation email
3. Click the confirmation link
4. Your email is verified

**After That:**
- All inquiries automatically go to admin@eco-weld.com
- Instant delivery (usually within seconds)
- Auto-reply can be configured in FormSubmit dashboard

---

## **CUSTOM DOMAIN SETUP**

### After deploying to Vercel/Netlify:

**Example: eco-weld.com**

1. **Go to your domain registrar** (GoDaddy, Namecheap, etc.)
2. **Find DNS settings**
3. **Update nameservers OR point A records:**
   - Vercel will give you nameservers
   - Add them to your domain
4. **Wait 24-48 hours** for DNS propagation
5. **Test:** Visit https://eco-weld.com

---

## **PERFORMANCE CHECKLIST**

After deployment, verify:

- [ ] Page loads in < 3 seconds
- [ ] Hero slider auto-rotates
- [ ] Navigation scrolls smoothly
- [ ] Contact form submits successfully
- [ ] Mobile menu works on phones
- [ ] Images load properly
- [ ] No console errors (F12)
- [ ] Links to Google Maps work

---

## **TROUBLESHOOTING**

### **"Site not loading"**
- Wait 24 hours for DNS propagation
- Check domain at statuspage.io for outages
- Clear browser cache (Ctrl+Shift+Del)

### **"Images not showing"**
- Check image paths (should be `/images/filename.jpg`)
- Verify images are in `/public/images/` folder
- Check browser console (F12) for 404 errors

### **"Contact form not working"**
- Verify FormSubmit confirmation email was clicked
- Check spam folder for confirmation
- Try resubmitting after confirmation

### **"Mobile menu stuck"**
- Hard refresh: Ctrl+Shift+R
- Clear cache and reload

---

## **BUDGET ESTIMATE**

| Item | Cost |
|------|------|
| Domain (eco-weld.com) | $10-15/year |
| Hosting (Vercel/Netlify) | FREE |
| Email service (for inquiries) | FREE |
| SSL Certificate | FREE |
| **Total Annual** | ~$12/year |

---

## **RECOMMENDED NEXT STEPS**

**Week 1:**
- [ ] Choose hosting provider (Vercel recommended)
- [ ] Deploy site
- [ ] Test all features

**Week 2:**
- [ ] Connect custom domain
- [ ] Setup analytics (optional)
- [ ] Optimize images (optional)

**Week 3:**
- [ ] Launch officially
- [ ] Share with team/clients
- [ ] Monitor performance

---

## **GETTING HELP**

If you encounter issues:

1. **Check browser console**: F12 → Console → Look for red errors
2. **Check Vercel/Netlify dashboard**: See deployment logs
3. **Test locally first**: `npm run dev` → test everything before deploying

---

## **FINAL CHECKLIST BEFORE LAUNCH**

- [ ] Logo added to `/public/eco-logo.jpeg`
- [ ] Hero images added to `/public/images/`
- [ ] Site builds without errors: `npm run build`
- [ ] Dev server works: `npm run dev`
- [ ] Contact form tested locally
- [ ] Mobile menu tested on phone-sized screen
- [ ] Deployed to hosting provider
- [ ] Custom domain pointing to deployment
- [ ] FormSubmit email confirmed
- [ ] All pages load correctly on live site
- [ ] Contact form submits to email

---

**You're ready to launch! 🎉**

Once you complete the checklist above, your ECO-WELD website will be live and accessible to customers worldwide.
