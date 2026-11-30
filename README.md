# TheftShield: Protect Your Stuff, Get It Back

![TheftShield cover](cover.png)

**Live app:** https://forrest-jones.github.io/theft-shield/  
**Demo video (1:40, silent with captions):** [demo/theftshield-demo.mp4](demo/theftshield-demo.mp4)

Most stolen property never comes back because the owner can't prove it's theirs, and the first hour after a phone theft decides whether a thief also gets into your bank account. TheftShield is a free, offline, private anti-theft kit for regular people: get ready before a theft, and know exactly what to do after one.

## Features

- **🗄️ Property Vault**: log valuables with a photo, serial number, IMEI, VIN, plate, color, identifying marks and purchase info. Search by any ID, mark items stolen or recovered, and download or restore a backup.
- **🧾 One-tap police & insurance report**: a clean printable page (or PDF) with owner details, incident info, photos, serials and total value. You can also copy it as text for online police forms.
- **🔒 Phone Lockdown wizard**: step-by-step setup for iPhone (Stolen Device Protection, Find My, SIM PIN, 2FA) and Android (Theft Detection Lock, Offline Device Lock, Remote Lock, Find Hub, SIM PIN, 2-Step Verification), plus carrier port-out locks and bank alerts. Every step links to the official Apple, Google, FCC or CISA guide.
- **🚨 “Just got robbed” SOS**: pick what was taken (phone, wallet, car, bike, package, home) and start the clock. The first-hour checklist is ordered by urgency, flags overdue steps, and links to iCloud Find My, android.com/lock, the credit-freeze pages, IdentityTheft.gov, USPIS, Bike Index and NICB VINCheck.
- **📊 Risk check**: scorecards for porch and packages, car and catalytic converter, home, bike, and digital accounts and servers. Every “no” becomes a quick win.
- **🖥️ Break-in Lab**: a safe simulation of what happens when you leave a server open to the internet. Flip defenses (key-only SSH, no root login, firewall, fail2ban) and watch brute-force bots get in or get blocked. There's no real network traffic, and every IP is from a reserved documentation range.
- **🛡️ Shield score**: one number that combines your vault, lockdown and risk progress, with your next best moves.

Built to be **defensive only**: no tracking of other people, no confrontation. It tells you to let police recover property.

## Screenshots

| Home | Vault | Phone Lockdown | SOS |
|---|---|---|---|
| ![Home](screenshots/home.png) | ![Vault](screenshots/vault.png) | ![Lockdown](screenshots/lockdown.png) | ![SOS](screenshots/sos.png) |

| Risk check | Break-in Lab (breached) | Break-in Lab (defended) | Police report |
|---|---|---|---|
| ![Risk](screenshots/risk.png) | ![Lab breached](screenshots/lab-breached.png) | ![Lab defended](screenshots/lab-defended.png) | ![Report](screenshots/report.png) |

![Desktop](screenshots/desktop-home.png)

## Privacy

Everything is stored in your browser's `localStorage` on your device. There's no account, server, analytics or tracking. A service worker makes the app work offline once it's loaded. Use **Backup & restore** in the Vault to keep a copy somewhere other than your phone.

## Tech

Plain HTML, CSS and JavaScript with no dependencies or build step. It's mobile-first, accessible (keyboard and screen-reader labels, focus styles, reduced-motion support), installable as a PWA, and prints cleanly.

## Run locally

```bash
python3 -m http.server
```

Then open http://localhost:8000. The app ships with demo data; tap **Start fresh** to clear it.

## Sources

Apple Support (Stolen Device Protection 120340, SIM PIN 118228, Find My 104978, lost iPhone 101593, two-factor 102660), Android Help (theft protection 15146908, Find Hub 6160491), Google Account Help (2-Step Verification), FCC (mobile device and mobile wallet protection), CISA Secure Our World, HelpWithMyCreditCard.gov (OCC), IdentityTheft.gov (FTC), Equifax, Experian and TransUnion credit freeze pages, USPIS, Bike Index, NICB VINCheck, and the Ubuntu Server docs (OpenSSH, firewall, automatic updates).

This app gives general safety information, not legal advice. In an emergency, call 911.

## Author

Forrest Jones · [MIT License](LICENSE)
