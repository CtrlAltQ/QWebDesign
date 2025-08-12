# Google Analytics 4 Setup Instructions

## Overview
This website includes comprehensive Google Analytics 4 (GA4) tracking implementation with custom events for conversion tracking and user engagement analysis.

## Setup Steps

### 1. Create Google Analytics 4 Property
1. Go to [Google Analytics](https://analytics.google.com/)
2. Create a new GA4 property for your website
3. Copy your Measurement ID (format: G-XXXXXXXXXX)

### 2. Update Tracking Code
1. Open `index.html`
2. Find the line: `<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>`
3. Replace `GA_MEASUREMENT_ID` with your actual Measurement ID
4. Also replace `GA_MEASUREMENT_ID` in the gtag config calls

### 3. Test Implementation
1. Open `test-analytics.html` in your browser
2. Open browser developer tools (F12)
3. Go to Network tab and look for requests to `google-analytics.com`
4. Click the test buttons to verify events are being sent

## Tracked Events

### Conversion Events
- **form_submit**: When contact form is successfully submitted
- **conversion**: Lead generation conversion event

### Engagement Events
- **cta_click**: CTA button clicks with location context
- **form_start**: When user starts filling out the form
- **form_field_complete**: When user completes individual form fields
- **portfolio_click**: Portfolio item interactions
- **faq_interaction**: FAQ accordion interactions
- **section_view**: When user scrolls to view different sections
- **scroll_depth**: Scroll depth milestones (25%, 50%, 75%, 100%)
- **page_view**: Enhanced page view tracking
- **user_engagement**: Session duration tracking

### Performance Events
- **page_load_time**: Page loading performance metrics

## Custom Dimensions & Metrics

The implementation includes custom parameters for detailed analysis:
- **button_text**: Text of clicked CTA buttons
- **button_location**: Section where CTA was clicked
- **project_type**: Type of project selected in form
- **budget_range**: Budget range selected in form
- **form_name**: Identifier for different forms
- **section_name**: Name of viewed sections
- **question**: FAQ question text
- **engagement_time**: Time spent on page

## Conversion Tracking Setup

### In Google Analytics 4:
1. Go to Admin > Events
2. Mark these events as conversions:
   - `form_submit`
   - `conversion`

### For Google Ads (optional):
1. Link your GA4 property to Google Ads
2. Import the conversion events from GA4
3. Use for campaign optimization

## Privacy Compliance

The implementation includes:
- No personally identifiable information (PII) tracking
- Respect for user privacy settings
- GDPR-compliant event tracking

## Verification

### Real-time Reports
1. Go to GA4 > Reports > Realtime
2. Navigate your website
3. Verify events appear in real-time

### Debug Mode
1. Install Google Analytics Debugger browser extension
2. Enable debug mode
3. View detailed event information in browser console

## Troubleshooting

### Events Not Showing
1. Verify Measurement ID is correct
2. Check browser console for errors
3. Ensure ad blockers aren't blocking GA4
4. Wait 24-48 hours for data to appear in standard reports

### Testing Locally
1. Use `test-analytics.html` for local testing
2. Check browser Network tab for GA4 requests
3. Verify dataLayer is populated correctly

## Custom Event Examples

```javascript
// Track custom CTA click
trackEvent('cta_click', {
    button_text: 'Get Started',
    button_location: 'header',
    event_category: 'engagement'
});

// Track form submission
trackEvent('form_submit', {
    form_name: 'contact_form',
    project_type: 'redesign',
    budget_range: '5k-10k',
    event_category: 'conversion',
    value: 1
});
```

## Support

For issues with Google Analytics setup:
1. Check [GA4 Documentation](https://support.google.com/analytics/answer/9304153)
2. Use [GA4 Setup Assistant](https://support.google.com/analytics/answer/9304153)
3. Test with [Google Analytics Debugger](https://chrome.google.com/webstore/detail/google-analytics-debugger/jnkmfdileelhofjcijamephohjechhna)