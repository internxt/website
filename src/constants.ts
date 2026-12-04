export const GH_README_LINK = 'https://github.com/internxt/cli/tree/main?tab=readme-ov-file#readme';
export const USER_GUIDE_LINK = 'https://help.internxt.com/en/articles/9178044-does-internxt-support-webdav';
export const CLI_UPDATES_LINK = 'https://github.com/internxt/cli/releases';

export const RCLONE_README_LINK = 'https://github.com/internxt/rclone/blob/master/README.md';
export const RCLONE_USER_GUIDE_LINK = 'https://help.internxt.com/en/articles/9746292-does-internxt-support-rclone';
export const RCLONE_CLI_UPDATES_LINK = 'https://github.com/internxt/rclone/releases';

export const SIGNUP_DRIVE_WEB = 'https://drive.internxt.com/new';

export const VPN_CHROME_WEB_STORE =
  'https://chromewebstore.google.com/detail/internxt-vpn-free-encrypt/dpggmcodlahmljkhlmpgpdcffdaoccni?pli=1';

export const VPN_FIREFOX_WEB_STORE = 'https://addons.mozilla.org/addon/internxt-vpn';

export const INTERNXT_URL = 'https://internxt.com';
export const COOKIE_DOMAIN = 'internxt.com';
export const IMPACT_LOGIN_USER = 'https://app.impact.com/login.user';
export const IMPACT_PARAMS = ['irclickid', 'irgwc', 'utm_source', 'utm_medium', 'utm_campaign'];
export const EXTERNAL_REDIRECTS: Record<string, string> = {
  niklas: 'https://internxt.sjv.io/jR9kP6',
};

export const SUPPORTED_LANGUAGES = ['en', 'es', 'fr', 'it', 'zh', 'ru', 'de', 'zh-tw', 'pt-br'];

export const EXCLUDED_PATHS_FOR_BANNER = [
  '/pricing',
  '/partner-discount',
  '/techradar-discount',
  '/stackcommerce',
  '/dealfuel',
  '/locker',
  '/startpage',
  '/oystervpn',
  '/lifetime_special',
  '/pccomponentes-products',
  '/pccomponentes-products-b2b',
  '/pccomponentes-business',
  '/pccomponentes-5tb',
  '/lifetime/celebration/[filename]',
  '/dealmirror',
  '/specialoffer/freeuser',
  '/affiliates/[filename]',
  '/cloudwards',
  '/cloud-object-storage',
  '/cloud-object-storage/checkout',
  '/affiliates',
  '/comeback',
  '/black-friday',
  '/lifetime/celebration/singlesday',
  '/elections',
  '/brave',
  '/specialoffer',
  '/pcloud-alternative',
  '/specialoffer/[filename]',
  '/redeem/[filename]',
  '/[filename]',
  '/pcloud-alternative',
  '/mega-alternative',
  '/dropbox-alternative',
  '/degoo-alternative',
  '/onedrive-alternative',
  '/icedrive-alternative',
  '/drime-alternative',
  '/koofr-alternative',
  '/google-drive-alternative',
  '/filejump-alternative',
  '/elephantdrive-alternative',
  '/coupons',
  '/private-cloud-storage-solutions',
  '/cloud-storage-for-videos',
  '/cloud-storage-backup-solutions',
  '/nas',
];

export const EXCLUDED_PATHS_FOR_TOP_BANNER = ['/notification'];

export const ROUTES_WITH_OWN_PAGES = ['ga', 'fb', 'affiliates/campaigns'];

export const SNIGEL_BANNERS = {
  DEFAULT_BANNERS: ['incontent_1', 'incontent_2', 'incontent_3', 'incontent_4', 'adhesive', 'top_leaderboard'],
  CUSTOM_BANNERS: ['sidebar_right', 'sidebar_left'],
};

export const PATHS_WITH_CUSTOM_SNIGEL_BANNERS = ['/temporary-email', '/password-checker', '/password-generator'];

export const INCLUDED_PATHS_FOR_SNIGEL = [
  '/temporary-email',
  '/password-generator',
  '/password-checker',
  '/byte-converter',
  '/file-converter',
  '/file-converter/[filename]',
];
