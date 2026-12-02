import Link from 'next/link';
import { CaretDown } from '@phosphor-icons/react';
import { NavigationBarText } from '@/assets/types/layout/types';
import { Campaign, isFeaturedCampaign } from '@/lib/helpers/campaigns';

interface NavigationLinkProps {
  href: string;
  text: string;
  isActive: boolean;
  isDarkMode: boolean;
  isHighlighted?: boolean;
  lang: string;
}

interface DropdownMenuItem {
  href: string;
  text: string;
  title?: string;
}

interface DropdownMenuProps {
  label: string;
  items: DropdownMenuItem[];
  darkMode: boolean;
  lang: string;
}

interface ItemsNavigationProps {
  lang: string;
  darkMode: boolean;
  shouldHideItems: boolean;
  getTitles: {
    links: {
      pricing: string;
      about: string;
      s3: string;
    };
  };
  textContent: NavigationBarText;
  campaign?: Campaign;
  router: {
    pathname: string;
  };
}

const getLinkClasses = (isDarkMode: boolean, isActive: boolean, isHighlighted = false) => {
  const baseClasses =
    'px-4 py-1.5 text-base min-[1024px]:text-sm min-[1100px]:text-base transition duration-150 ease-in-out';
  const darkModeClasses = isDarkMode ? 'text-white hover:text-gray-20' : 'text-gray-60 hover:text-primary';
  const colorClasses = isActive ? 'text-primary' : darkModeClasses;

  return isHighlighted
    ? `${baseClasses} whitespace-nowrap font-bold text-primary hover:text-primary-dark`
    : `${baseClasses} font-medium ${colorClasses}`;
};

const NavigationLink = ({ href, text, isActive, isDarkMode, isHighlighted, lang }: NavigationLinkProps) => (
  <Link href={href} locale={lang} className={getLinkClasses(isDarkMode, isActive, isHighlighted)}>
    {text}
  </Link>
);

const isExternalLink = (href: string) => /^https?:\/\//.test(href);

const DropdownMenu = ({ label, items, darkMode, lang }: DropdownMenuProps) => {
  const menuClasses = darkMode
    ? 'text-white hover:bg-white hover:bg-opacity-10 hover:text-cool-gray-20'
    : 'text-gray-60 hover:bg-gray-100 hover:bg-opacity-5 hover:text-primary';

  const dropdownBgClasses = darkMode ? 'hover:bg-gray-10' : 'hover:bg-gray-5';

  return (
    <div
      className={`group relative flex cursor-default items-center space-x-1 rounded-lg px-4 py-1.5 pr-2 font-medium transition duration-150 ease-in-out min-[1024px]:text-sm min-[1100px]:text-base ${menuClasses}`}
    >
      <span>{label}</span>
      <CaretDown
        size={20}
        className="translate-y-px text-gray-40 transition duration-150 ease-in-out group-hover:text-cool-gray-30"
      />
      <div className="pointer-events-none absolute left-1/2 top-full z-50 w-max -translate-x-1/2 translate-y-0 rounded-xl border border-black border-opacity-5 bg-white p-1.5 opacity-0 shadow-subtle transition duration-150 ease-in-out group-hover:pointer-events-auto group-hover:translate-y-1 group-hover:opacity-100">
        <div className="absolute -top-4 left-1/2 h-4 w-4/5 -translate-x-1/2" />
        <div className="relative grid gap-0 whitespace-nowrap lg:grid-cols-1">
          {items.map(({ href, text, title }) =>
            isExternalLink(href) ? (
              <a
                key={text}
                href={href}
                title={title || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex flex-row justify-start rounded-lg px-4 py-2 text-base font-medium text-cool-gray-80 ${dropdownBgClasses}`}
              >
                {text}
              </a>
            ) : (
              <Link
                key={text}
                href={href}
                title={title || undefined}
                locale={lang}
                className={`flex flex-row justify-start rounded-lg px-4 py-2 text-base font-medium text-cool-gray-80 ${dropdownBgClasses}`}
              >
                {text}
              </Link>
            ),
          )}
        </div>
      </div>
    </div>
  );
};

export const ItemsNavigation = ({
  lang,
  darkMode,
  shouldHideItems,
  getTitles,
  textContent,
  campaign,
  router,
}: ItemsNavigationProps) => {
  if (shouldHideItems) return null;

  const currentPath = router.pathname.split('/')[1];
  const isCyberWeek = campaign === Campaign.CyberWeek;
  const campaignHref = isCyberWeek ? '/cyber-week' : '/black-friday';

  return (
    <div className="links">
      <div className="hidden items-center space-x-0 lg:inline-flex">
        <NavigationLink
          href="/pricing"
          text={textContent.links.pricing}
          isActive={currentPath === getTitles.links.pricing.trim().toLowerCase()}
          isDarkMode={darkMode}
          lang={lang}
        />
        {isFeaturedCampaign(campaign) && (
          <NavigationLink
            href={campaignHref}
            text={isCyberWeek ? textContent.links.cyberWeek : textContent.links.blackFriday}
            isActive={router.pathname.startsWith(campaignHref)}
            isDarkMode={darkMode}
            isHighlighted
            lang={lang}
          />
        )}
        <DropdownMenu
          label={textContent.links.products}
          items={[
            { href: '/drive', text: textContent.products.drive.name, title: textContent.products.drive.title },
            { href: '/antivirus', text: textContent.products.antivirus },
            { href: '/vpn', text: textContent.products.vpn.name, title: textContent.products.vpn.title },
            { href: '/cleaner', text: textContent.products.cleaner },
            { href: '/meet', text: textContent.products.meet.name, title: textContent.products.meet.title },
            { href: '/mail', text: textContent.products.mail.name, title: textContent.products.mail.title },
            { href: '/photos', text: textContent.products.photos.name, title: textContent.products.photos.title },
          ]}
          darkMode={darkMode}
          lang={lang}
        />
        <NavigationLink
          href="/cloud-object-storage"
          text={textContent.products.s3}
          isActive={currentPath === 'cloud-object-storage'}
          isDarkMode={darkMode}
          lang={lang}
        />
        <DropdownMenu
          label={textContent.links.ourValues}
          items={[
            { href: '/about', text: textContent.ourValues.about },
            { href: '/privacy', text: textContent.ourValues.privacy },
            { href: '/open-source', text: textContent.ourValues.openSource },
            { href: '/green-cloud-computing', text: textContent.ourValues.sustainability },
            { href: '/cloud-data-centers', text: textContent.ourValues.certifications },
          ]}
          darkMode={darkMode}
          lang={lang}
        />
      </div>
    </div>
  );
};
