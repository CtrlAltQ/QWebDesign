// Performance monitoring for Core Web Vitals
// This script tracks and reports performance metrics in real-time

(function() {
    'use strict';
    
    // Performance metrics storage
    const performanceMetrics = {
        lcp: null,
        fid: null,
        cls: null,
        fcp: null,
        ttfb: null
    };
    
    // Track Largest Contentful Paint (LCP)
    function trackLCP() {
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                
                performanceMetrics.lcp = Math.round(lastEntry.startTime);
                
                // Report to analytics if available
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'core_web_vitals', {
                        metric: 'LCP',
                        value: performanceMetrics.lcp,
                        event_category: 'performance',
                        event_label: 'Largest Contentful Paint'
                    });
                }
                
                console.log('LCP:', performanceMetrics.lcp + 'ms');
                observer.disconnect();
            });
            
            observer.observe({ entryTypes: ['largest-contentful-paint'] });
        }
    }
    
    // Track First Input Delay (FID)
    function trackFID() {
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach((entry) => {
                    performanceMetrics.fid = Math.round(entry.processingStart - entry.startTime);
                    
                    // Report to analytics if available
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'core_web_vitals', {
                            metric: 'FID',
                            value: performanceMetrics.fid,
                            event_category: 'performance',
                            event_label: 'First Input Delay'
                        });
                    }
                    
                    console.log('FID:', performanceMetrics.fid + 'ms');
                });
            });
            
            observer.observe({ entryTypes: ['first-input'] });
        }
    }
    
    // Track Cumulative Layout Shift (CLS)
    function trackCLS() {
        if ('PerformanceObserver' in window) {
            let clsValue = 0;
            
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach((entry) => {
                    if (!entry.hadRecentInput) {
                        clsValue += entry.value;
                    }
                });
                
                performanceMetrics.cls = Math.round(clsValue * 1000) / 1000;
                
                // Report to analytics if available
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'core_web_vitals', {
                        metric: 'CLS',
                        value: performanceMetrics.cls,
                        event_category: 'performance',
                        event_label: 'Cumulative Layout Shift'
                    });
                }
                
                console.log('CLS:', performanceMetrics.cls);
            });
            
            observer.observe({ entryTypes: ['layout-shift'] });
        }
    }
    
    // Track First Contentful Paint (FCP)
    function trackFCP() {
        if ('PerformanceObserver' in window) {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const fcpEntry = entries.find(entry => entry.name === 'first-contentful-paint');
                
                if (fcpEntry) {
                    performanceMetrics.fcp = Math.round(fcpEntry.startTime);
                    
                    // Report to analytics if available
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'performance_timing', {
                            metric: 'FCP',
                            value: performanceMetrics.fcp,
                            event_category: 'performance',
                            event_label: 'First Contentful Paint'
                        });
                    }
                    
                    console.log('FCP:', performanceMetrics.fcp + 'ms');
                    observer.disconnect();
                }
            });
            
            observer.observe({ entryTypes: ['paint'] });
        }
    }
    
    // Track Time to First Byte (TTFB)
    function trackTTFB() {
        if (window.performance && window.performance.timing) {
            const timing = window.performance.timing;
            performanceMetrics.ttfb = timing.responseStart - timing.requestStart;
            
            // Report to analytics if available
            if (typeof gtag !== 'undefined') {
                gtag('event', 'performance_timing', {
                    metric: 'TTFB',
                    value: performanceMetrics.ttfb,
                    event_category: 'performance',
                    event_label: 'Time to First Byte'
                });
            }
            
            console.log('TTFB:', performanceMetrics.ttfb + 'ms');
        }
    }
    
    // Track resource loading performance
    function trackResourcePerformance() {
        if (window.performance && window.performance.getEntriesByType) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    const resources = window.performance.getEntriesByType('resource');
                    let totalLoadTime = 0;
                    let slowResources = 0;
                    let cachedResources = 0;
                    
                    resources.forEach(resource => {
                        const loadTime = resource.responseEnd - resource.startTime;
                        totalLoadTime += loadTime;
                        
                        if (loadTime > 1000) {
                            slowResources++;
                            console.warn('Slow resource:', resource.name, Math.round(loadTime) + 'ms');
                        }
                        
                        if (resource.transferSize === 0 && resource.decodedBodySize > 0) {
                            cachedResources++;
                        }
                    });
                    
                    const avgLoadTime = Math.round(totalLoadTime / resources.length);
                    const cacheHitRate = Math.round((cachedResources / resources.length) * 100);
                    
                    // Report to analytics if available
                    if (typeof gtag !== 'undefined') {
                        gtag('event', 'resource_performance', {
                            total_resources: resources.length,
                            avg_load_time: avgLoadTime,
                            slow_resources: slowResources,
                            cache_hit_rate: cacheHitRate,
                            event_category: 'performance',
                            event_label: 'Resource Loading Performance'
                        });
                    }
                    
                    console.log('Resource Performance:', {
                        totalResources: resources.length,
                        avgLoadTime: avgLoadTime + 'ms',
                        slowResources: slowResources,
                        cacheHitRate: cacheHitRate + '%'
                    });
                }, 1000);
            });
        }
    }
    
    // Performance budget checker
    function checkPerformanceBudget() {
        const budget = {
            lcp: 2500, // 2.5 seconds
            fid: 100,  // 100ms
            cls: 0.1,  // 0.1
            fcp: 1800, // 1.8 seconds
            ttfb: 600  // 600ms
        };
        
        setTimeout(() => {
            const violations = [];
            
            Object.keys(budget).forEach(metric => {
                if (performanceMetrics[metric] !== null && performanceMetrics[metric] > budget[metric]) {
                    violations.push({
                        metric: metric.toUpperCase(),
                        actual: performanceMetrics[metric],
                        budget: budget[metric]
                    });
                }
            });
            
            if (violations.length > 0) {
                console.warn('Performance Budget Violations:', violations);
                
                // Report to analytics if available
                if (typeof gtag !== 'undefined') {
                    gtag('event', 'performance_budget_violation', {
                        violations: violations.length,
                        event_category: 'performance',
                        event_label: 'Performance Budget Exceeded'
                    });
                }
            } else {
                console.log('✅ All performance metrics within budget');
            }
        }, 5000);
    }
    
    // Initialize performance monitoring
    function initPerformanceMonitoring() {
        console.log('🚀 Performance monitoring initialized');
        
        trackLCP();
        trackFID();
        trackCLS();
        trackFCP();
        trackTTFB();
        trackResourcePerformance();
        checkPerformanceBudget();
    }
    
    // Start monitoring when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPerformanceMonitoring);
    } else {
        initPerformanceMonitoring();
    }
    
    // Export metrics for external access
    window.performanceMetrics = performanceMetrics;
    
})();