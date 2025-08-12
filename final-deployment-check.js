#!/usr/bin/env node

// CtrlAltQ Final Deployment Check Script
// Verifies deployment readiness for static hosting

const fs = require('fs');
const path = require('path');

console.log('🚀 CtrlAltQ Final Deployment Check\n');

// Check if file exists
function fileExists(filePath) {
    try {
        return fs.existsSync(filePath);
    } catch (error) {
        return false;
    }
}

// Read file content
function readFile(filePath) {
    try {
        return fs.readFileSync(filePath, 'utf8');
    } catch (error) {
        return null;
    }
}

// Test 1: Verify deployment-ready file structure
function checkFileStructure() {
    console.log('📁 Checking deployment-ready file structure...');
    
    const requiredFiles = [
        'index.html',
        '_netlify.toml',
        'robots.txt',
        'sitemap.xml',
        'site.webmanifest',
        'favicon.ico',
        'favicon-16x16.png',
        'favicon-32x32.png',
        'apple-touch-icon.png',
        'css/styles.css',
        'js/main.js',
        'sw.js'
    ];
    
    let allFilesPresent = true;
    
    requiredFiles.forEach(file => {
        const exists = fileExists(file);
        console.log(`  ${exists ? '✅' : '❌'} ${file}`);
        if (!exists) allFilesPresent = false;
    });
    
    return allFilesPresent;
}

// Test 2: Verify Netlify Forms configuration
function checkNetlifyFormsConfig() {
    console.log('\n📝 Checking Netlify Forms configuration...');
    
    const indexContent = readFile('index.html');
    if (!indexContent) {
        console.log('  ❌ Cannot read index.html');
        return false;
    }
    
    const hasNetlifyForm = indexContent.includes('data-netlify="true"');
    const hasHoneypot = indexContent.includes('data-netlify-honeypot="bot-field"');
    const hasFormName = indexContent.includes('name="contact"');
    const hasRequiredFields = ['name="name"', 'name="email"', 'name="message"'].every(field => 
        indexContent.includes(field)
    );
    
    console.log(`  ${hasNetlifyForm ? '✅' : '❌'} data-netlify="true" attribute found`);
    console.log(`  ${hasHoneypot ? '✅' : '❌'} Honeypot protection configured`);
    console.log(`  ${hasFormName ? '✅' : '❌'} Form name attribute present`);
    console.log(`  ${hasRequiredFields ? '✅' : '❌'} Required form fields present`);
    
    // Check _netlify.toml configuration
    const netlifyConfig = readFile('_netlify.toml');
    const hasFormConfig = netlifyConfig && netlifyConfig.includes('[[forms]]');
    console.log(`  ${hasFormConfig ? '✅' : '❌'} Netlify forms configuration in _netlify.toml`);
    
    return hasNetlifyForm && hasHoneypot && hasFormName && hasRequiredFields && hasFormConfig;
}

// Test 3: Verify external CDN resources configuration
function checkExternalResources() {
    console.log('\n📡 Checking external CDN resources configuration...');
    
    const indexContent = readFile('index.html');
    if (!indexContent) {
        console.log('  ❌ Cannot read index.html');
        return false;
    }
    
    const resources = [
        { name: 'Tailwind CSS CDN', pattern: 'cdn.tailwindcss.com' },
        { name: 'Google Fonts', pattern: 'fonts.googleapis.com' },
        { name: 'Google Analytics', pattern: 'googletagmanager.com/gtag/js' }
    ];
    
    let allResourcesConfigured = true;
    
    resources.forEach(resource => {
        const found = indexContent.includes(resource.pattern);
        console.log(`  ${found ? '✅' : '❌'} ${resource.name} configured`);
        if (!found) allResourcesConfigured = false;
    });
    
    // Check for resource hints
    const hasPreconnect = indexContent.includes('rel="preconnect"');
    const hasDnsPrefetch = indexContent.includes('rel="dns-prefetch"');
    const hasPreload = indexContent.includes('rel="preload"');
    
    console.log(`  ${hasPreconnect ? '✅' : '❌'} Preconnect hints configured`);
    console.log(`  ${hasDnsPrefetch ? '✅' : '❌'} DNS prefetch hints configured`);
    console.log(`  ${hasPreload ? '✅' : '❌'} Preload hints configured`);
    
    return allResourcesConfigured && hasPreconnect && hasDnsPrefetch;
}

// Test 4: Check performance optimizations
function checkPerformanceOptimizations() {
    console.log('\n⚡ Checking performance optimizations...');
    
    const indexContent = readFile('index.html');
    if (!indexContent) {
        console.log('  ❌ Cannot read index.html');
        return false;
    }
    
    // Check for service worker registration in HTML or JS files
    const hasServiceWorkerInHTML = indexContent.includes('sw.js');
    const mainJsContent = readFile('js/main.js');
    const hasServiceWorkerInJS = mainJsContent && mainJsContent.includes('serviceWorker');
    const serviceWorkerConfigured = hasServiceWorkerInHTML || hasServiceWorkerInJS;
    
    const optimizations = [
        { name: 'Critical CSS inlined', pattern: '<style>', content: indexContent },
        { name: 'Font display swap', pattern: 'display=swap', content: indexContent },
        { name: 'Resource hints present', pattern: 'rel="preconnect"', content: indexContent }
    ];
    
    let allOptimizationsPresent = true;
    
    optimizations.forEach(opt => {
        const found = opt.content.includes(opt.pattern);
        console.log(`  ${found ? '✅' : '❌'} ${opt.name}`);
        if (!found) {
            allOptimizationsPresent = false;
        }
    });
    
    // Check service worker separately
    console.log(`  ${serviceWorkerConfigured ? '✅' : '❌'} Service Worker configured`);
    if (!serviceWorkerConfigured) allOptimizationsPresent = false;
    
    // Check if service worker file exists
    const swExists = fileExists('sw.js');
    console.log(`  ${swExists ? '✅' : '❌'} Service Worker file exists`);
    if (!swExists) allOptimizationsPresent = false;
    
    // Check for lazy loading (optional)
    const hasLazyLoading = indexContent.includes('loading="lazy"');
    console.log(`  ${hasLazyLoading ? '✅' : '⚠️'} Lazy loading configured (optional)`);
    
    return allOptimizationsPresent;
}

// Test 5: Check SEO and meta tags
function checkSEOOptimization() {
    console.log('\n🔍 Checking SEO optimization...');
    
    const indexContent = readFile('index.html');
    if (!indexContent) {
        console.log('  ❌ Cannot read index.html');
        return false;
    }
    
    const seoElements = [
        { name: 'Title tag', pattern: '<title>' },
        { name: 'Meta description', pattern: 'name="description"' },
        { name: 'Canonical URL', pattern: 'rel="canonical"' },
        { name: 'Open Graph tags', pattern: 'property="og:' },
        { name: 'Twitter Card tags', pattern: 'name="twitter:' },
        { name: 'Structured data', pattern: 'application/ld+json' },
        { name: 'Viewport meta tag', pattern: 'name="viewport"' }
    ];
    
    let allSEOPresent = true;
    
    seoElements.forEach(element => {
        const found = indexContent.includes(element.pattern);
        console.log(`  ${found ? '✅' : '❌'} ${element.name}`);
        if (!found) allSEOPresent = false;
    });
    
    // Check robots.txt and sitemap.xml
    const robotsExists = fileExists('robots.txt');
    const sitemapExists = fileExists('sitemap.xml');
    
    console.log(`  ${robotsExists ? '✅' : '❌'} robots.txt file exists`);
    console.log(`  ${sitemapExists ? '✅' : '❌'} sitemap.xml file exists`);
    
    return allSEOPresent && robotsExists && sitemapExists;
}

// Test 6: Check for production-ready placeholders
function checkProductionReadiness() {
    console.log('\n🎯 Checking production readiness...');
    
    const indexContent = readFile('index.html');
    if (!indexContent) {
        console.log('  ❌ Cannot read index.html');
        return false;
    }
    
    // Check for placeholder values that need to be updated
    const placeholders = [
        { name: 'Google Analytics ID', pattern: 'GA_MEASUREMENT_ID', shouldExist: false },
        { name: 'Domain references', pattern: 'ctrlaltq.com', shouldExist: true },
        { name: 'Contact form configured', pattern: 'data-netlify="true"', shouldExist: true }
    ];
    
    let productionReady = true;
    
    placeholders.forEach(placeholder => {
        const found = indexContent.includes(placeholder.pattern);
        if (placeholder.shouldExist) {
            console.log(`  ${found ? '✅' : '❌'} ${placeholder.name} configured`);
            if (!found) productionReady = false;
        } else {
            console.log(`  ${!found ? '✅' : '⚠️'} ${placeholder.name} ${found ? 'needs to be updated' : 'ready'}`);
            if (found) {
                console.log(`    ⚠️  Update ${placeholder.pattern} with actual value`);
            }
        }
    });
    
    // Check favicon files (they should exist but might be placeholders)
    const faviconFiles = ['favicon.ico', 'favicon-16x16.png', 'favicon-32x32.png', 'apple-touch-icon.png'];
    faviconFiles.forEach(file => {
        const exists = fileExists(file);
        console.log(`  ${exists ? '✅' : '❌'} ${file} ${exists ? '(verify it\'s not placeholder)' : 'missing'}`);
    });
    
    return productionReady;
}

// Test 7: Verify security headers configuration
function checkSecurityHeaders() {
    console.log('\n🔒 Checking security headers configuration...');
    
    const netlifyConfig = readFile('_netlify.toml');
    if (!netlifyConfig) {
        console.log('  ❌ Cannot read _netlify.toml');
        return false;
    }
    
    const securityHeaders = [
        'X-Frame-Options',
        'X-XSS-Protection',
        'X-Content-Type-Options',
        'Referrer-Policy',
        'Permissions-Policy'
    ];
    
    let allHeadersConfigured = true;
    
    securityHeaders.forEach(header => {
        const found = netlifyConfig.includes(header);
        console.log(`  ${found ? '✅' : '❌'} ${header} configured`);
        if (!found) allHeadersConfigured = false;
    });
    
    return allHeadersConfigured;
}

// Generate deployment summary
function generateDeploymentSummary(results) {
    console.log('\n📋 Deployment Readiness Summary');
    console.log('================================');
    
    const testResults = [
        { name: 'File Structure', passed: results.fileStructure },
        { name: 'Netlify Forms Configuration', passed: results.netlifyForms },
        { name: 'External Resources', passed: results.externalResources },
        { name: 'Performance Optimizations', passed: results.performance },
        { name: 'SEO Optimization', passed: results.seo },
        { name: 'Production Readiness', passed: results.production },
        { name: 'Security Headers', passed: results.security }
    ];
    
    let passedTests = 0;
    
    testResults.forEach(test => {
        const status = test.passed ? '✅ PASS' : '❌ FAIL';
        console.log(`${status} ${test.name}`);
        if (test.passed) passedTests++;
    });
    
    const score = Math.round((passedTests / testResults.length) * 100);
    console.log(`\n🎯 Deployment Score: ${score}%`);
    
    if (score === 100) {
        console.log('🎉 Perfect! Site is fully ready for production deployment.');
    } else if (score >= 85) {
        console.log('👍 Site is mostly ready. Address remaining issues before deployment.');
    } else {
        console.log('⚠️  Site needs more work before production deployment.');
    }
    
    console.log('\n📝 Next Steps:');
    console.log('1. Replace GA_MEASUREMENT_ID with your actual Google Analytics 4 ID');
    console.log('2. Replace placeholder favicon files with actual brand icons');
    console.log('3. Deploy to Netlify and test form submission');
    console.log('4. Run performance audit with Lighthouse');
    console.log('5. Submit sitemap to Google Search Console');
    
    return score;
}

// Run all deployment checks
async function runDeploymentCheck() {
    console.log('Starting comprehensive deployment check...\n');
    
    const results = {
        fileStructure: checkFileStructure(),
        netlifyForms: checkNetlifyFormsConfig(),
        externalResources: checkExternalResources(),
        performance: checkPerformanceOptimizations(),
        seo: checkSEOOptimization(),
        production: checkProductionReadiness(),
        security: checkSecurityHeaders()
    };
    
    const score = generateDeploymentSummary(results);
    
    console.log('\n' + '='.repeat(50));
    console.log(`Deployment check completed with ${score}% readiness score.`);
    
    return results;
}

// Run the deployment check
if (require.main === module) {
    runDeploymentCheck().catch(console.error);
}

module.exports = {
    runDeploymentCheck,
    checkFileStructure,
    checkNetlifyFormsConfig,
    checkExternalResources,
    checkPerformanceOptimizations,
    checkSEOOptimization,
    checkProductionReadiness,
    checkSecurityHeaders
};