# CtrlAltQ Web Design - Lead Generation Website

A professional, high-converting lead generation website for CtrlAltQ web design services. Features free website teardowns, fixed-price quotes, and optimized conversion funnels.

## 🚀 Live Demo

Visit the live website: [CtrlAltQ.com](https://ctrlaltq.com)

## ✨ Features

- **Free Website Teardowns**: 5-minute Loom video analysis
- **Fixed-Price Quotes**: Transparent, no-surprise pricing
- **High-Converting Design**: Optimized for lead generation
- **Mobile-First Responsive**: Perfect on all devices
- **Performance Optimized**: 90+ Lighthouse score
- **SEO Optimized**: Complete meta tags and structured data
- **Analytics Ready**: Google Analytics 4 integration
- **Form Integration**: Netlify Forms with spam protection

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Tailwind CSS (CDN)
- **Fonts**: Google Fonts (Inter)
- **Forms**: Netlify Forms
- **Analytics**: Google Analytics 4
- **Hosting**: Netlify (recommended)
- **Performance**: Service Worker, lazy loading, critical CSS

## 📁 Project Structure

```
/
├── index.html                  # Main website
├── css/
│   ├── styles.css             # Enhanced styles and animations
│   └── browser-fixes.css      # Cross-browser compatibility
├── js/
│   ├── main.js                # Core functionality
│   └── performance-monitor.js # Performance tracking
├── sw.js                      # Service Worker for caching
├── _netlify.toml             # Netlify configuration
├── robots.txt                # SEO crawling instructions
├── sitemap.xml               # Site structure
├── site.webmanifest         # PWA manifest
├── favicon files            # Brand icons
└── deployment files         # Deployment guides and tests
```

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/CtrlAltQ/QWebDesign.git
cd QWebDesign
```

### 2. Local Development
Simply open `index.html` in your browser or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

### 3. Deploy to Netlify

1. **Connect Repository**: Link this GitHub repo to Netlify
2. **Build Settings**:
   - Build command: `echo 'Static site - no build required'`
   - Publish directory: `.` (root)
3. **Deploy**: Netlify will automatically deploy on push

## ⚙️ Configuration

### Before Going Live

1. **Update Google Analytics**:
   - Replace `GA_MEASUREMENT_ID` in `index.html` with your actual GA4 ID

2. **Update Domain References**:
   - Replace `ctrlaltq.com` with your actual domain in:
     - `index.html` (meta tags, structured data)
     - `sitemap.xml`
     - `_netlify.toml`

3. **Replace Favicon Files**:
   - Add your actual brand icons to replace placeholder files
   - `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`

4. **Update Contact Information**:
   - Review and update contact details in `index.html`

### Netlify Forms Setup

Forms are pre-configured with:
- `data-netlify="true"` attribute
- Honeypot spam protection
- Client-side validation
- Success/error handling

No additional setup required - forms work automatically on Netlify.

## 📊 Performance

- **Lighthouse Score**: 90+ (optimized for 95+)
- **First Contentful Paint**: <1.5s
- **Largest Contentful Paint**: <2.5s
- **First Input Delay**: <100ms
- **Cumulative Layout Shift**: <0.1

### Performance Features
- Critical CSS inlined
- Non-critical CSS loaded asynchronously
- Resource hints (preconnect, dns-prefetch, preload)
- Service Worker caching
- Lazy loading images
- Optimized font loading

## 🔒 Security

- Security headers configured in `_netlify.toml`
- XSS protection enabled
- Content type options secured
- Frame options set to deny
- Honeypot spam protection

## 📈 Analytics & Tracking

- Google Analytics 4 integration
- Custom event tracking for:
  - CTA button clicks
  - Form submissions (conversions)
  - Scroll depth
  - Section views
  - Portfolio interactions
- Core Web Vitals monitoring

## 🧪 Testing

### Automated Testing
```bash
# Run deployment tests (in browser console)
# Load deployment-test.js and run tests

# Performance audit (in browser console)  
# Load performance-audit.js for metrics
```

### Manual Testing
- Use `test-form-submission.html` to test Netlify Forms
- Check responsive design on multiple devices
- Verify all external resources load correctly
- Test form validation and submission

## 📋 Deployment Checklist

See `deployment-checklist.md` for complete deployment guide including:
- Pre-deployment verification
- Netlify setup instructions
- Post-deployment testing
- Performance targets
- SEO configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For questions or support:
- Email: hello@ctrlaltq.com
- Website: [CtrlAltQ.com](https://ctrlaltq.com)

## 🎯 Conversion Optimization

This website is specifically designed for lead generation with:
- Clear value proposition
- Social proof elements
- Multiple conversion points
- Optimized form flow
- Trust indicators
- Mobile-first design

---

**Built with ❤️ by CtrlAltQ**