/* TheftShield content. Every external link points to an official or primary source. */
const LINKS = {
  appleSDP: 'https://support.apple.com/en-us/120340',
  appleSimPin: 'https://support.apple.com/en-us/118228',
  appleLost: 'https://support.apple.com/en-us/101593',
  appleFindMy: 'https://support.apple.com/en-us/104978',
  apple2FA: 'https://support.apple.com/en-us/102660',
  icloudFind: 'https://www.icloud.com/find',
  androidTheft: 'https://support.google.com/android/answer/15146908',
  androidFind: 'https://support.google.com/android/answer/6160491',
  androidLock: 'https://www.android.com/lock',
  findHub: 'https://www.google.com/android/find',
  google2SV: 'https://support.google.com/accounts/answer/185839',
  fccMobile: 'https://www.fcc.gov/consumers/guides/protect-your-mobile-device',
  fccWallet: 'https://www.fcc.gov/consumers/guides/mobile-wallet-services-protection',
  cardLoss: 'https://www.helpwithmycreditcard.gov/help-topics/credit-cards/lost-stolen-credit-cards/lost-stolen-card.html',
  idTheft: 'https://www.identitytheft.gov',
  equifax: 'https://www.equifax.com/personal/credit-report-services/credit-freeze/',
  experian: 'https://www.experian.com/freeze/center.html',
  transunion: 'https://www.transunion.com/credit-freeze',
  bikeIndex: 'https://bikeindex.org',
  vinCheck: 'https://www.nicb.org/vincheck',
  uspis: 'https://www.uspis.gov/report',
  informed: 'https://informeddelivery.usps.com',
  ic3: 'https://www.ic3.gov',
  cisaMfa: 'https://www.cisa.gov/secure-our-world/turn-mfa',
  cisaPw: 'https://www.cisa.gov/secure-our-world/require-strong-passwords',
  ubuntuSSH: 'https://documentation.ubuntu.com/server/how-to/security/openssh-server/',
  ubuntuFw: 'https://documentation.ubuntu.com/server/how-to/security/firewalls/',
  ubuntuUpd: 'https://documentation.ubuntu.com/server/how-to/software/automatic-updates/',
  fail2ban: 'https://github.com/fail2ban/fail2ban'
};

const CATEGORIES = [
  { id: 'phone', label: 'Phone', icon: '📱' },
  { id: 'laptop', label: 'Laptop / tablet', icon: '💻' },
  { id: 'bike', label: 'Bike / scooter', icon: '🚲' },
  { id: 'car', label: 'Car / vehicle', icon: '🚗' },
  { id: 'jewelry', label: 'Jewelry / watch', icon: '💍' },
  { id: 'tool', label: 'Tools', icon: '🛠️' },
  { id: 'electronics', label: 'Other electronics', icon: '🎧' },
  { id: 'other', label: 'Other', icon: '📦' }
];

const LOCKDOWN = {
  iphone: [
    { id: 'i-pass', t: 'Use a 6-digit (or longer) passcode', how: 'Settings › Face ID & Passcode › Change Passcode. Thieves shoulder-surf short codes in bars and on trains; cover the screen when you type it in public.', link: LINKS.appleSDP, src: 'Apple: Stolen Device Protection' },
    { id: 'i-sdp', t: 'Turn on Stolen Device Protection', how: 'Settings › Face ID & Passcode › Stolen Device Protection. Away from home, changing your Apple Account password or passcode then needs Face ID plus a one-hour Security Delay. Consider “Always” for the delay. Needs iOS 17.3+ and must be on before a theft.', link: LINKS.appleSDP, src: 'Apple Support 120340' },
    { id: 'i-find', t: 'Turn on Find My iPhone and Send Last Location', how: 'Settings › [your name] › Find My › Find My iPhone. Turn on Find My network and Send Last Location so you can mark it lost even if the battery dies.', link: LINKS.appleFindMy, src: 'Apple Support 104978' },
    { id: 'i-sim', t: 'Lock your SIM with a SIM PIN', how: 'Settings › Cellular › SIM PIN. Use your carrier’s default PIN the first time and never guess it: wrong guesses can lock the SIM for good. Stops a thief from moving your SIM into another phone to receive your text codes.', link: LINKS.appleSimPin, src: 'Apple Support 118228' },
    { id: 'i-2fa', t: 'Two-factor authentication on your Apple Account', how: 'Settings › [your name] › Sign-In & Security › Two-Factor Authentication.', link: LINKS.apple2FA, src: 'Apple Support 102660' },
    { id: 'i-vault', t: 'Save your IMEI and serial in your Vault', how: 'Settings › General › About, or dial *#06#. Police and your carrier need the IMEI to block a stolen phone.', internal: 'vault', src: 'FCC guidance' }
  ],
  android: [
    { id: 'a-lock', t: 'Use a strong screen lock (PIN 6+ digits or password)', how: 'Settings › Security › Screen lock. Theft protection features need a screen lock to work.', link: LINKS.androidTheft, src: 'Android Help 15146908' },
    { id: 'a-tdl', t: 'Turn on Theft Detection Lock', how: 'Settings › Google › All services › Theft protection › Theft Detection Lock. If someone snatches the phone and runs, bikes or drives off, the screen locks itself.', link: LINKS.androidTheft, src: 'Android Help 15146908' },
    { id: 'a-odl', t: 'Turn on Offline Device Lock', how: 'Same Theft protection screen. If a thief cuts the internet to dodge tracking, the phone locks after a short time offline.', link: LINKS.androidTheft, src: 'Android Help 15146908' },
    { id: 'a-rl', t: 'Set up Remote Lock with a verified number', how: 'Same screen › Remote Lock. Then, from any browser, android.com/lock locks your phone with just your phone number, even if you forget your Google password.', link: LINKS.androidLock, src: 'android.com/lock' },
    { id: 'a-find', t: 'Turn on Find Hub (Find My Device)', how: 'Settings › Google › All services › Find Hub. Lets you ring, locate, lock or erase the phone.', link: LINKS.androidFind, src: 'Android Help 6160491' },
    { id: 'a-sim', t: 'Lock your SIM with a SIM PIN', how: 'Usually Settings › Security › More security settings › SIM card lock (names vary by maker). Get the default PIN from your carrier and never guess it.', link: LINKS.fccMobile, src: 'FCC: Protect your mobile device' },
    { id: 'a-2sv', t: 'Turn on 2-Step Verification for your Google Account', how: 'myaccount.google.com › Security › 2-Step Verification.', link: LINKS.google2SV, src: 'Google Account Help 185839' },
    { id: 'a-vault', t: 'Save your IMEI and serial in your Vault', how: 'Dial *#06# or open Settings › About phone. Police and your carrier need it to block a stolen phone.', internal: 'vault', src: 'FCC guidance' }
  ],
  accounts: [
    { id: 'c-port', t: 'Add a carrier account PIN and port-out / number lock', how: 'Call your carrier or open its app and ask for an account PIN and number-transfer lock. This stops “SIM swap” thieves from stealing your number and your text codes.', link: LINKS.fccMobile, src: 'FCC: Protect your mobile device' },
    { id: 'c-mfa', t: 'Use an authenticator app or passkeys, not just text codes', how: 'Turn on MFA for email, bank and cloud accounts. Your email is the master key: secure it first.', link: LINKS.cisaMfa, src: 'CISA: Turn on MFA' },
    { id: 'c-pw', t: 'Use a password manager and unique passwords', how: 'Never save bank passwords in your Notes app, where a thief who knows your passcode can read them.', link: LINKS.cisaPw, src: 'CISA: Strong passwords' },
    { id: 'c-bank', t: 'Turn on bank and card alerts for every transaction', how: 'In each bank app, enable instant push or text alerts so you see a thief’s first purchase, not their tenth.', link: LINKS.fccWallet, src: 'FCC: Mobile wallet protection' }
  ]
};

const SOS = {
  always: [
    { id: 's-safe', min: 0, t: 'Get somewhere safe. Don’t chase the thief.', how: 'If you are hurt or in danger, call 911 now. Your stuff can be replaced; you can’t.' }
  ],
  phone: [
    { id: 'p-lock', min: 5, t: 'Mark the phone lost and lock it', how: 'iPhone: icloud.com/find › Mark As Lost. Android: android.com/lock with your number, or Find Hub › Secure device.', links: [['iCloud Find My', LINKS.icloudFind], ['Android Remote Lock', LINKS.androidLock], ['Find Hub', LINKS.findHub]] },
    { id: 'p-carrier', min: 15, t: 'Call your carrier: suspend the line and block the IMEI', how: 'Give them the IMEI from your Vault. Ask for written confirmation that the phone is blocked.', links: [['FCC guidance', LINKS.fccWallet]] },
    { id: 'p-pass', min: 20, t: 'Change your email, Apple/Google and bank passwords', how: 'Start with email: it resets everything else. Then remove the phone from trusted devices.', links: [['Apple: if your iPhone is lost', LINKS.appleLost], ['Android: secure a lost device', LINKS.androidFind]] },
    { id: 'p-wallet', min: 30, t: 'Freeze cards in Apple Pay / Google Wallet', how: 'Call each bank’s number on the back of your card or open its website from another device.', links: [['FCC: mobile wallets', LINKS.fccWallet]] },
    { id: 'p-police', min: 60, t: 'File a police report with make, model, serial and IMEI', how: 'Tap “Build police report” below to print or save everything from your Vault in one page.', report: true },
    { id: 'p-erase', min: 1440, t: 'Erase it only once you’ve given up on getting it back', how: 'Erasing can stop you locating it. Do it if it holds sensitive data and won’t come back.', links: [['Apple: Find My', LINKS.appleFindMy], ['Android: Find Hub', LINKS.androidFind]] }
  ],
  wallet: [
    { id: 'w-cards', min: 10, t: 'Lock or cancel every card', how: 'Use your bank app’s card lock or call the number on the issuer’s site. Report before it’s used and you owe nothing; after, your credit card liability is capped at $50 per card.', links: [['OCC: lost or stolen cards', LINKS.cardLoss]] },
    { id: 'w-id', min: 60, t: 'List which IDs were inside (license, SSN card, insurance)', how: 'Replace your license with your state DMV. If your SSN or ID was inside, watch for identity theft.' },
    { id: 'w-freeze', min: 120, t: 'Freeze your credit at all three bureaus (free)', how: 'A freeze stops anyone opening new credit in your name.', links: [['Equifax', LINKS.equifax], ['Experian', LINKS.experian], ['TransUnion', LINKS.transunion]] },
    { id: 'w-idt', min: 1440, t: 'If anything is misused, report it at IdentityTheft.gov', how: 'The FTC builds your recovery plan and pre-filled letters.', links: [['IdentityTheft.gov', LINKS.idTheft]] },
    { id: 'w-police', min: 1440, t: 'File a police report', how: 'Banks and the DMV may ask for the report number.', report: true }
  ],
  car: [
    { id: 'v-check', min: 5, t: 'Make sure it wasn’t towed', how: 'Look for signs, then call the local non-emergency police line; they can check tow records.' },
    { id: 'v-police', min: 30, t: 'Report it to police with plate, VIN, color and features', how: 'Your Vault holds the VIN and photos. Tell them if it has GPS or a connected-car app.', report: true },
    { id: 'v-track', min: 30, t: 'Give police the location from your car’s app or tracker', how: 'Never go to recover it yourself. Let officers do it.' },
    { id: 'v-ins', min: 1440, t: 'Call your insurer and open a claim', how: 'Send them the printed Vault report and the police report number.', report: true },
    { id: 'v-vin', min: 10080, t: 'Buying a used car later? Check the VIN first', how: 'NICB VINCheck is free and shows if a car was reported stolen.', links: [['NICB VINCheck', LINKS.vinCheck]] }
  ],
  bike: [
    { id: 'b-police', min: 60, t: 'File a police report with the serial number', how: 'The serial is usually stamped under the bottom bracket. It’s in your Vault.', report: true },
    { id: 'b-index', min: 60, t: 'Mark it stolen on Bike Index (free)', how: 'Shops, police and buyers search Bike Index by serial.', links: [['Bike Index', LINKS.bikeIndex]] },
    { id: 'b-watch', min: 1440, t: 'Watch local resale listings and tell police if you spot it', how: 'Don’t arrange a meetup to take it back yourself. Send police the listing.' },
    { id: 'b-ins', min: 2880, t: 'Check renters/home insurance', how: 'Many policies cover bikes. Send them the Vault report.', report: true }
  ],
  package: [
    { id: 'k-carrier', min: 30, t: 'Check tracking and photos, ask neighbors', how: 'Many “stolen” packages were left at the wrong door.' },
    { id: 'k-seller', min: 120, t: 'Contact the seller first, then the carrier', how: 'Most big sellers replace or refund stolen packages when asked quickly.' },
    { id: 'k-uspis', min: 1440, t: 'Mail stolen? Report it to the U.S. Postal Inspection Service', how: 'USPIS investigates mail theft.', links: [['USPIS report', LINKS.uspis]] },
    { id: 'k-police', min: 1440, t: 'File a police report (needed for some refunds)', how: 'Save doorbell-camera clips of your porch only.', report: true }
  ],
  home: [
    { id: 'h-out', min: 0, t: 'Don’t go in if the intruder may still be inside', how: 'Leave, call 911, and wait for police.' },
    { id: 'h-touch', min: 30, t: 'Don’t touch or clean anything until police arrive', how: 'Take photos of damage and entry points.' },
    { id: 'h-list', min: 120, t: 'Mark the stolen items in your Vault', how: 'Each item’s serial, photo and value goes straight into your report.', report: true },
    { id: 'h-cards', min: 120, t: 'Lock cards and change passwords if devices or papers were taken', links: [['IdentityTheft.gov', LINKS.idTheft]] },
    { id: 'h-ins', min: 1440, t: 'Call your insurer and secure the entry point', how: 'Re-key locks if keys were taken.', report: true }
  ]
};

const SOS_SCENARIOS = [
  { id: 'phone', label: 'Phone', icon: '📱' },
  { id: 'wallet', label: 'Wallet / cards', icon: '💳' },
  { id: 'car', label: 'Car', icon: '🚗' },
  { id: 'bike', label: 'Bike', icon: '🚲' },
  { id: 'package', label: 'Package / mail', icon: '📦' },
  { id: 'home', label: 'Home break-in', icon: '🏠' }
];

const SCORECARDS = [
  { id: 'porch', icon: '📦', title: 'Porch & packages', q: [
    ['Valuable orders go to a locker, pickup point or lockbox', 3, 'Ship pricey orders to a store pickup or locker.'],
    ['Delivery alerts are on and you bring packages in fast', 2, 'Turn on carrier delivery notifications.'],
    ['You require a signature or set delivery instructions for big orders', 2, 'Add “leave out of sight” or signature-required.'],
    ['A doorbell camera or visible camera covers the porch', 2, 'A visible camera pointed only at your own porch deters grab-and-go.'],
    ['Your porch is well lit at night', 1, 'Add a motion light.'],
    ['A neighbor can grab packages when you’re away', 1, 'Swap package duty with a neighbor.'],
    ['You use USPS Informed Delivery to see incoming mail', 1, 'Sign up free at informeddelivery.usps.com.']
  ]},
  { id: 'car', icon: '🚗', title: 'Car & catalytic converter', q: [
    ['You always lock up and take the keys or fob', 3, 'Lock every time, even in the driveway.'],
    ['Nothing valuable is visible inside (bags, cables, coins)', 2, 'Empty the cabin; thieves break windows for a gym bag.'],
    ['You park in a garage or a busy, well-lit spot', 2, 'Choose lit, busy spots or a garage.'],
    ['Your catalytic converter is etched with your VIN or shielded', 2, 'Ask a muffler shop to etch the VIN or fit a cat shield.'],
    ['Your keyless fob is stored away from doors or in a signal-blocking pouch', 2, 'Keep the fob away from the front door to stop relay attacks.'],
    ['You use a steering lock, immobilizer or tracker', 2, 'A steering-wheel lock is cheap and visible.'],
    ['Your car’s app account uses a strong password and 2FA', 1, 'Secure the connected-car app like a bank account.']
  ]},
  { id: 'home', icon: '🏠', title: 'Home', q: [
    ['Exterior doors have deadbolts and long strike-plate screws', 3, 'Swap strike-plate screws for 3-inch ones.'],
    ['Windows and sliding doors lock, with a bar in the slider track', 2, 'Put a dowel or bar in the sliding-door track.'],
    ['Motion lights cover entry points', 1, 'Add motion lights by doors and windows.'],
    ['You have an alarm or cameras on your own property', 2, 'Even stickers and a visible camera deter.'],
    ['Your valuables are logged in the Vault and small ones are in a safe', 2, 'Log items now: it takes 30 seconds each.'],
    ['You don’t post trips live, and hold mail when away', 2, 'Post vacation photos after you’re home.'],
    ['Bushes near doors and windows are trimmed', 1, 'Trim hiding spots near entry points.']
  ]},
  { id: 'bike', icon: '🚲', title: 'Bike & scooter', q: [
    ['You use a U-lock or heavy chain, not a cable', 3, 'Cables cut in seconds; get a U-lock.'],
    ['You lock the frame and a wheel to something fixed', 2, 'Lock frame + rear wheel to a solid rack.'],
    ['It’s registered on Bike Index with serial and photos', 2, 'Register free on Bike Index.'],
    ['It’s stored indoors overnight', 2, 'Bring it inside at night.'],
    ['Quick-release parts are removed or secured', 1, 'Swap quick-release skewers for locking ones.'],
    ['It has a hidden tracker (AirTag or similar)', 1, 'Hide a tracker in the frame or under the seat.']
  ]},
  { id: 'server', icon: '🖥️', title: 'Digital: accounts & servers', q: [
    ['Your email, bank and cloud accounts have unique passwords + MFA', 3, 'Turn on MFA for email first.'],
    ['Default passwords on your router, cameras and smart devices are changed', 2, 'Change every default admin password.'],
    ['Any server you run allows SSH keys only (password login off)', 3, 'Set PasswordAuthentication no.'],
    ['Root login over SSH is disabled', 2, 'Set PermitRootLogin no.'],
    ['A firewall exposes only the ports you need', 2, 'Use ufw to allow only what you need.'],
    ['Security updates install automatically', 2, 'Enable unattended-upgrades.'],
    ['Failed logins are rate-limited (e.g. fail2ban)', 1, 'Install fail2ban.']
  ]}
];
