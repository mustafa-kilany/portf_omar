# Contact Form Setup Guide

## Quick Setup with Formspree (Free)

Your contact form is already configured to work with Formspree. Follow these steps:

### Step 1: Create a Formspree Account
1. Go to https://formspree.io/
2. Click "Sign Up" (free account)
3. Create an account using your email (omarkhraim@hotmail.com)

### Step 2: Create a New Form
1. After logging in, click "New Form"
2. You'll get a Form ID that looks like: `mxxxxxxx` or `xvyzabc`
3. **Copy this Form ID**

### Step 3: Update Your Website
1. Open `index.html` in a text editor
2. Find line 283 (look for: `<form class="card shadow-sm" id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID"`)
3. Replace `YOUR_FORM_ID` with your actual Form ID from Step 2

**Example:**
```html
<!-- Before -->
<form class="card shadow-sm" id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">

<!-- After (with your Form ID) -->
<form class="card shadow-sm" id="contactForm" action="https://formspree.io/f/m1234567" method="POST">
```

### Step 4: Verify Your Email
1. Formspree will send a verification email to omarkhraim@hotmail.com
2. Click the verification link in the email
3. Once verified, the form will start sending submissions to your email

### Step 5: Test It
1. Open your website in a browser
2. Fill out the contact form and submit
3. Check your email (omarkhraim@hotmail.com) - you should receive the message!

---

## Alternative: Use EmailJS (No Backend Required)

If you prefer not to use Formspree, EmailJS is another free option:

1. Sign up at https://www.emailjs.com/
2. Connect your Gmail/Outlook account
3. Get your Service ID and Template ID
4. I can update the form code to use EmailJS instead

---

## Current Form Configuration

The form is already set up with:
- ✅ Required field validation
- ✅ Loading state during submission
- ✅ Success/error messages
- ✅ Auto-reset on successful submission
- ✅ Hidden fields to ensure emails go to: omarkhraim@hotmail.com

You just need to add your Formspree Form ID and verify your email address!

