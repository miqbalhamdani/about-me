---
slug: custom-domain-in-vercel-with-hostinger
title: Custom Domain in Vercel (2026 Guide)
seoTitle: "Connect a Hostinger Domain to Vercel (2026)"
description: Step-by-step guide to connecting a Hostinger domain to Vercel: add the domain in Vercel, point Hostinger nameservers to Vercel DNS, and verify the setup.
date: 2026-03-19
readTime: 8 min read
category: DevOps
tags: [vercel, hostinger, custom-domain, guide]
coverImage: /blog/custom-domain-in-vercel-with-hostinger/cover.jpg
coverAlt: A step-by-step guide to connecting a custom domain in Vercel with Hostinger, featuring screenshots and clear instructions.
featured: false
---

## 💡 Before You Start (Optional)

If you haven’t purchased a domain yet, you can use Hostinger. They often provide affordable pricing, and you can get **up to 20% discount** using this referral link:

> https://www.hostinger.com/id?REFERRALCODE=SESMIQBALAZH



## 🚀 Step 1: Add Your Domain in Vercel

1. Go to your Vercel dashboard
2. Navigate to **Settings → Domains**
3. Click **Add Existing Domain**
4. Enter your domain name and click **Save**
  ![Add Domain dialog in Vercel with the domain entered and Production selected](/blog/custom-domain-in-vercel-with-hostinger/domain-name.png)
   
   After adding the domain, you’ll see a warning message: **“Invalid Configuration”**. Click **Learn More**, and Vercel will show you two nameservers.
    
    ![Vercel Domains page showing Invalid Configuration and the two Vercel nameservers](/blog/custom-domain-in-vercel-with-hostinger/nameservers.png)
    
    Copy these nameservers — you’ll need them in the next step.
    


## 🌐 Step 2: Update Nameservers in Hostinger

1. Log in to your Hostinger account
2. Go to **Domains → Domain Portfolio → Manage**
3. Open the **DNS / Nameservers** settings
    
    ![Hostinger Domain Overview page with the DNS/Nameservers box highlighted](/blog/custom-domain-in-vercel-with-hostinger/dns-nameservers.png)
    

### ⚠️ Important Notes:

- You may need to verify your email before editing DNS settings
- If you don’t receive the OTP email, check your spam folder


## 🔧 Step 3: Change Nameservers

Replace your current nameservers with Vercel’s and  Save the changes.

![Hostinger DNS / Nameservers page with the Change Nameservers button](/blog/custom-domain-in-vercel-with-hostinger/change-nameservers.png)

```
ns1.vercel-dns.com
ns2.vercel-dns.com
```


## ✅ Step 4: Verify the Setup

1. Go back to Vercel
2. Click **Refresh** on the domain status

![Domain row in Vercel showing a blue check and the Refresh button](/blog/custom-domain-in-vercel-with-hostinger/verify-setup.png)

Once propagation is complete, the status will change to **Valid Configuration**, and your domain will be connected 🎉.


### ⏱️ DNS Propagation Time

DNS changes may take a few minutes up to 24 hours, but in most cases, it updates pretty quickly.