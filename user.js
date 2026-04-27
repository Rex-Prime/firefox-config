// PRIVACY & SECURITY
user_pref("browser.contentblocking.category", "strict");
user_pref("privacy.trackingprotection.enabled", true);
user_pref("privacy.fingerprintingProtection", true);
user_pref("privacy.query_stripping.enabled", true);
user_pref("privacy.query_stripping.enabled.pbmode", true);
user_pref("privacy.annotate_channels.strict_list.enabled", true);
user_pref("privacy.trackingprotection.emailtracking.enabled", true);

// UI & APPEARANCE
user_pref("sidebar.verticalTabs", true);
user_pref("sidebar.revamp", true);
user_pref("browser.tabs.inTitlebar", 1);
user_pref("extensions.activeThemeID", "firefox-compact-dark@mozilla.org");
user_pref("browser.toolbars.bookmarks.visibility", "never");
user_pref("browser.newtabpage.enabled", false);
user_pref("browser.newtabpage.activity-stream.showSearch", false);

// SEARCH
user_pref("browser.urlbar.placeholderName", "DuckDuckGo");
user_pref("browser.urlbar.placeholderName.private", "DuckDuckGo");

// PERFORMANCE
user_pref("network.prefetch-next", false);
user_pref("network.http.speculative-parallel-limit", 0);
user_pref("network.early-hints.preconnect.max_connections", 0);
user_pref("general.smoothScroll", true);
user_pref("toolkit.tabbox.switchByScrolling", true);

// DISABLED SERVICES
user_pref("network.captive-portal-service.enabled", false);
user_pref("network.connectivity-service.enabled", false);
user_pref("browser.region.update.enabled", false);
user_pref("security.tls.enable_0rtt_data", false);

// FONTS
user_pref("font.name.serif.x-western", "JetBrains Mono");

// MISCELLANEOUS
user_pref("full-screen-api.transition-duration.enter", "0 0");
user_pref("full-screen-api.transition-duration.leave", "0 0");
