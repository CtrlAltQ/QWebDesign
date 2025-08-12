// CtrlAltQ Website Performance Audit Script
// Run this to check Core Web Vitals and performance metrics

console.log('⚡ CtrlAltQ Performance Audit Starting...\n');

// Performance audit configuration
const PERFORMANCE_TARGETS = {
    lcp: 2500,  // Largest Contentful Paint (ms)
    fid: 100,   // First Input Delay (ms)
    cls: 0.1,   // Cumulative Layout Shift
    fcp: 1500,  // First Contentful Paint (ms)
    ttfb: 600,  // Time to First Byte (ms)
    loadTime: 3000  // Total Load Time (ms)
};

// Performance metrics tracking
const performanceMetrics = {
    lcp: null,
    fid: null,
    cls: null,
    fcp: null,
    ttfb: null,
    loadTime: null
};

// Track Largest Contentful Paint (LCP)
function trackLCP() {
    if ('PerformanceObserver' in window) {
        const lcpObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];
            performanceMetrics.lcp = Math.round(lastEntry.startTime);
            
            console.log(`📊 Largest Contentful Paint (LCP): ${performanceMetrics.lcp}ms`);
            console.log(`   ${performanceMetrics.lcp <= 2500 ? '✅' : '❌'} Target: ≤ 2500ms`);
            
            lcpObserver.disconnect();
        });
        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
    }
}

// Track First Input Delay (FID)
function trackFID() {
    if ('PerformanceObserver' in window) {
        const fidObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            entries.forEach((entry) => {
                performanceMetrics.fid = Math.round(entry.processingStart - entry.startTime);
                
                console.log(`📊 First Input Delay (FID): ${performanceMetrics.fid}ms`);
                console.log(`   ${performanceMetrics.fid <= 100 ? '✅' : '❌'} Target: ≤ 100ms`);
            });
        });
        fidObserver.observe({ entryTypes: ['first-input'] });
    }
}

// Track Cumulative Layout Shift (CLS)
function trackCLS() {
    if ('PerformanceObserver' in window) {
        let clsValue = 0;
        const clsObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            entries.forEach((entry) => {
                if (!entry.hadRecentInput) {
                    clsValue += entry.value;
                }
            });
            
            performanceMetrics.cls = Math.round(clsValue * 1000) / 1000;
            
            console.log(`📊 Cumulative Layout Shift (CLS): ${performanceMetrics.cls}`);
            console.log(`   ${performanceMetrics.cls <= 0.1 ? '✅' : '❌'} Target: ≤ 0.1`);
        });
        clsObserver.observe({ entryTypes: ['layout-shift'] });
    }
}

// Track First Contentful Paint (FCP)
function trackFCP() {
    if ('PerformanceObserver' in window) {
        const fcpObserver = new PerformanceObserver((list) => {
            const entries = list.getEntries();
            entries.forEach((entry) => {
                if (entry.name === 'first-contentful-paint') {
                    performanceMetrics.fcp = Math.round(entry.startTime);
                    
                    console.log(`📊 First Contentful Paint (FCP): ${performanceMetrics.fcp}ms`);
                    console.log(`   ${performanceMetrics.fcp <= 1500 ? '✅' : '❌'} Target: ≤ 1500ms`);
                }
            });
            fcpObserver.disconnect();
        });
        fcpObserver.observe({ entryTypes: ['paint'] });
    }
}

// Track Time to First Byte (TTFB)
function trackTTFB() {
    if (performance.timing) {
        const ttfb = performance.timing.responseStart - performance.timing.requestStart;
        performanceMetrics.ttfb = ttfb;
        
        console.log(`📊 Time to First Byte (TTFB): ${ttfb}ms`);
        console.log(`   ${ttfb <= 600 ? '✅' : '❌'} Target: ≤ 600ms`);
    }
}

// Track total load time
function trackLoadTime() {
    window.addEventListener('load', () => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        performanceMetrics.loadTime = loadTime;
        
        console.log(`📊 Total Load Time: ${loadTime}ms`);
        console.log(`   ${loadTime <= 3000 ? '✅' : '❌'} Target: ≤ 3000ms`);
    });
}

// Audit resource loading
function auditResources() {
    console.log('\n🔍 Resource Loading Audit:');
    
    const resources = performance.getEntriesByType('resource');
    const resourceTypes = {};
    let totalSize = 0;
    let slowResources = [];
    
    resources.forEach(resource => {
        const type = resource.initiatorType || 'other';
        if (!resourceTypes[type]) {
            resourceTypes[type] = { count: 0, totalDuration: 0 };
        }
        
        resourceTypes[type].count++;
        resourceTypes[type].totalDuration += resource.duration;
        
        if (resource.transferSize) {
            totalSize += resource.transferSize;
        }
        
        // Flag slow resources (>1000ms)
        if (resource.duration > 1000) {
            slowResources.push({
                name: resource.name,
                duration: Math.round(resource.duration),
                size: resource.transferSize || 0
            });
        }
    });
    
    console.log('\n📦 Resource Summary:');
    Object.entries(resourceTypes).forEach(([type, data]) => {
        const avgDuration = Math.round(data.totalDuration / data.count);
        console.log(`   ${type}: ${data.count} resources, avg ${avgDuration}ms`);
    });
    
    console.log(`\n📊 Total Transfer Size: ${Math.round(totalSize / 1024)}KB`);
    console.log(`   ${totalSize <= 500000 ? '✅' : '❌'} Target: ≤ 500KB`);
    
    if (slowResources.length > 0) {
        console.log('\n⚠️  Slow Resources (>1000ms):');
        slowResources.forEach(resource => {
            console.log(`   ${resource.name} - ${resource.duration}ms (${Math.round(resource.size / 1024)}KB)`);
        });
    } else {
        console.log('\n✅ No slow resources detected');
    }
}

// Check for performance best practices
function checkBestPractices() {
    console.log('\n🏆 Performance Best Practices Check:');
    
    // Check for service worker
    const hasServiceWorker = 'serviceWorker' in navigator;
    console.log(`   ${hasServiceWorker ? '✅' : '❌'} Service Worker support: ${hasServiceWorker}`);
    
    // Check for resource hints
    const preconnectLinks = document.querySelectorAll('link[rel="preconnect"]').length;
    const dnsPrefetchLinks = document.querySelectorAll('link[rel="dns-prefetch"]').length;
    const preloadLinks = document.querySelectorAll('link[rel="preload"]').length;
    
    console.log(`   ${preconnectLinks > 0 ? '✅' : '❌'} Preconnect hints: ${preconnectLinks}`);
    console.log(`   ${dnsPrefetchLinks > 0 ? '✅' : '❌'} DNS prefetch hints: ${dnsPrefetchLinks}`);
    console.log(`   ${preloadLinks > 0 ? '✅' : '❌'} Preload hints: ${preloadLinks}`);
    
    // Check for critical CSS
    const inlineStyles = document.querySelectorAll('style').length;
    console.log(`   ${inlineStyles > 0 ? '✅' : '❌'} Critical CSS inlined: ${inlineStyles > 0}`);
    
    // Check for lazy loading
    const lazyImages = document.querySelectorAll('img[loading="lazy"]').length;
    const totalImages = document.querySelectorAll('img').length;
    console.log(`   ${lazyImages > 0 ? '✅' : '❌'} Lazy loading images: ${lazyImages}/${totalImages}`);
    
    // Check for font optimization
    const fontDisplaySwap = document.querySelector('link[href*="fonts.googleapis.com"]');
    const hasDisplaySwap = fontDisplaySwap && fontDisplaySwap.href.includes('display=swap');
    console.log(`   ${hasDisplaySwap ? '✅' : '❌'} Font display swap: ${hasDisplaySwap}`);
}

// Generate performance report
function generateReport() {
    setTimeout(() => {
        console.log('\n📋 Performance Report Summary:');
        console.log('================================');
        
        const metrics = [
            { name: 'First Contentful Paint', value: performanceMetrics.fcp, target: 1500, unit: 'ms' },
            { name: 'Largest Contentful Paint', value: performanceMetrics.lcp, target: 2500, unit: 'ms' },
            { name: 'First Input Delay', value: performanceMetrics.fid, target: 100, unit: 'ms' },
            { name: 'Cumulative Layout Shift', value: performanceMetrics.cls, target: 0.1, unit: '' },
            { name: 'Time to First Byte', value: performanceMetrics.ttfb, target: 600, unit: 'ms' },
            { name: 'Total Load Time', value: performanceMetrics.loadTime, target: 3000, unit: 'ms' }
        ];
        
        let passedMetrics = 0;
        
        metrics.forEach(metric => {
            if (metric.value !== null) {
                const passed = metric.value <= metric.target;
                const status = passed ? '✅' : '❌';
                console.log(`${status} ${metric.name}: ${metric.value}${metric.unit} (target: ≤${metric.target}${metric.unit})`);
                if (passed) passedMetrics++;
            } else {
                console.log(`⚠️  ${metric.name}: Not measured`);
            }
        });
        
        const score = Math.round((passedMetrics / metrics.filter(m => m.value !== null).length) * 100);
        console.log(`\n🎯 Performance Score: ${score}%`);
        
        if (score >= 90) {
            console.log('🎉 Excellent performance! Ready for production.');
        } else if (score >= 70) {
            console.log('👍 Good performance, but room for improvement.');
        } else {
            console.log('⚠️  Performance needs optimization before deployment.');
        }
        
        console.log('\n💡 Optimization Recommendations:');
        if (performanceMetrics.lcp > 2500) {
            console.log('   • Optimize largest contentful paint element');
        }
        if (performanceMetrics.fid > 100) {
            console.log('   • Reduce JavaScript execution time');
        }
        if (performanceMetrics.cls > 0.1) {
            console.log('   • Fix layout shifts by setting image dimensions');
        }
        if (performanceMetrics.fcp > 1500) {
            console.log('   • Optimize critical rendering path');
        }
        
    }, 5000); // Wait 5 seconds for all metrics to be collected
}

// Initialize performance audit
function initPerformanceAudit() {
    console.log('🚀 Starting Performance Audit...\n');
    
    // Start tracking metrics
    trackLCP();
    trackFID();
    trackCLS();
    trackFCP();
    trackTTFB();
    trackLoadTime();
    
    // Run audits after page load
    window.addEventListener('load', () => {
        setTimeout(() => {
            auditResources();
            checkBestPractices();
            generateReport();
        }, 1000);
    });
}

// Auto-run if in browser
if (typeof window !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPerformanceAudit);
    } else {
        initPerformanceAudit();
    }
}

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initPerformanceAudit,
        trackLCP,
        trackFID,
        trackCLS,
        auditResources,
        checkBestPractices
    };
}