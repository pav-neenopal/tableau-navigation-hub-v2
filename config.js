/* Navigation Hub - settings that change between local, test and live.
   Loaded first, before the Tableau library and the page script, so the same index.html runs everywhere.
   This file is public: it is sent to every viewer's browser. It must never hold a secret. */
window.EXT_CONFIG = {
  accounts: "off",                 // off  = building the extension's own features (no sign-in, a test Free/Pro switch is shown)
                                   // mock = trying every account case with pretend accounts (no network)
                                   // live = real users, real sign-in against the website below
  api: "",                         // website address for live mode, e.g. "https://api.your-domain.com"
  extension: "navigation-hub",     // the product id the website knows
  links: {                         // website pages; a button is hidden while its link is empty
    store: "",                     // where to buy Pro / get an activation code
    purchases: "",                 // where the customer sees their purchases
    support: ""                    // help and contact
  }
};
