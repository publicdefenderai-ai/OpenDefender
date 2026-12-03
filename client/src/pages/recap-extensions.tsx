import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ExternalLink } from 'lucide-react';
import { useScrollToTop } from '@/hooks/use-scroll-to-top';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { recapDesignCopy } from '@/locales/recap-design';
import '@/styles/recap-design.css';

export default function RecapExtensions() {
  useScrollToTop();
  const { t, i18n } = useTranslation();
  const language = i18n.language.startsWith('es') ? 'es' : i18n.language.startsWith('zh') ? 'zh' : 'en';
  const copy = recapDesignCopy[language];
  const notice = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    let wasOpen: boolean | undefined;
    const before = () => {
      if (notice.current && wasOpen === undefined) {
        wasOpen = notice.current.open;
        notice.current.open = true;
      }
    };
    const after = () => {
      if (notice.current && wasOpen !== undefined) notice.current.open = wasOpen;
      wasOpen = undefined;
    };
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => { window.removeEventListener('beforeprint', before); window.removeEventListener('afterprint', after); };
  }, []);
  const externalCue = <><ExternalLink size={15} aria-hidden="true" /><span className="sr-only"> ({copy.newTab})</span></>;

  const browsers = [
    {
      name: 'Google Chrome',
      url: 'https://chrome.google.com/webstore/detail/recap/oiillickanjlaeghobeeknbddaonmjnc',
      descKey: 'recapExtensions.install.chromeDesc'
    },
    {
      name: 'Microsoft Edge',
      url: 'https://chrome.google.com/webstore/detail/recap/oiillickanjlaeghobeeknbddaonmjnc',
      descKey: 'recapExtensions.install.edgeDesc'
    },
    {
      name: 'Firefox',
      url: 'https://addons.mozilla.org/en-US/firefox/addon/recap-195534/',
      descKey: 'recapExtensions.install.firefoxDesc'
    },
    {
      name: 'Safari',
      url: 'https://apps.apple.com/us/app/recap/id1600281788',
      descKey: 'recapExtensions.install.safariDesc'
    }
  ];

  const benefits = [
    {
      titleKey: 'recapExtensions.benefits.saveMoney',
      descKey: 'recapExtensions.benefits.saveMoneyDesc'
    },
    {
      titleKey: 'recapExtensions.benefits.helpCommunity',
      descKey: 'recapExtensions.benefits.helpCommunityDesc'
    },
    {
      titleKey: 'recapExtensions.benefits.instantAccess',
      descKey: 'recapExtensions.benefits.instantAccessDesc'
    },
    {
      titleKey: 'recapExtensions.benefits.openSource',
      descKey: 'recapExtensions.benefits.openSourceDesc'
    }
  ];

  const howItWorksSteps = [
    'recapExtensions.howItWorks.step1',
    'recapExtensions.howItWorks.step2',
    'recapExtensions.howItWorks.step3',
    'recapExtensions.howItWorks.step4'
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="recap-page" data-skip-content tabIndex={-1}>
        <header className="recap-hero">
          <p className="recap-kicker">{copy.kicker}</p>
          <h1>{t('recapExtensions.hero.title')}</h1>
          <p>{t('recapExtensions.hero.subtitle')}</p>
        </header>
        <section className="recap-process" aria-labelledby="recap-process-heading">
          <h2 id="recap-process-heading">{t('recapExtensions.howItWorks.title')}</h2>
          <ol>{howItWorksSteps.map(stepKey => <li key={stepKey}>{t(stepKey)}</li>)}</ol>
        </section>
        <section className="recap-about" aria-labelledby="recap-about-heading">
          <div>
            <h2 id="recap-about-heading">{t('recapExtensions.whatIsRecap.title')}</h2>
            <p>{t('recapExtensions.whatIsRecap.subtitle')}</p>
            <p className="recap-credit">{t('recapExtensions.whatIsRecap.developedBy')}</p>
            <p>{t('recapExtensions.whatIsRecap.nonprofitDesc')}</p>
          </div>
          <div>
            <p>{t('recapExtensions.whatIsRecap.description1')}</p>
            <p>{t('recapExtensions.whatIsRecap.description2')}</p>
          </div>
        </section>
        <details ref={notice} className="recap-notice" open>
          <summary>{t('recapExtensions.disclaimer.title')}<span className="recap-toggle" aria-hidden="true" /></summary>
          <p><strong>{t('recapExtensions.disclaimer.important')}</strong> {t('recapExtensions.disclaimer.text')}</p>
          <ul>
            <li>{t('recapExtensions.disclaimer.items.security')}</li>
            <li>{t('recapExtensions.disclaimer.items.risk')}</li>
            <li>{t('recapExtensions.disclaimer.items.availability')}</li>
            <li>{t('recapExtensions.disclaimer.items.review')}</li>
          </ul>
          <p>{t('recapExtensions.disclaimer.acknowledge')}</p>
        </details>
        <section className="recap-install" aria-labelledby="recap-install-heading">
          <div>
            <h2 id="recap-install-heading">{t('recapExtensions.install.title')}</h2>
            <p>{t('recapExtensions.install.subtitle')}</p>
            <p><strong>{t('recapExtensions.install.afterInstalling')}</strong> {t('recapExtensions.install.afterInstallingDesc')}</p>
          </div>
          <div>
            {browsers.map(browser => <div className="recap-browser" key={browser.name}>
              <div><h3>{browser.name}</h3><p>{t(browser.descKey)}</p></div>
              <a href={browser.url} target="_blank" rel="noopener noreferrer" data-testid={`button-install-${browser.name.toLowerCase().replace(/\s+/g, '-')}`}>
                <span>{t('recapExtensions.install.installFor', {browser:browser.name})}</span>{externalCue}
              </a>
            </div>)}
          </div>
        </section>
        <section aria-labelledby="recap-benefits-heading">
          <h2 id="recap-benefits-heading">{t('recapExtensions.benefits.title')}</h2>
          <div className="recap-benefits">{benefits.map(benefit => <div key={benefit.titleKey}>
            <h3>{t(benefit.titleKey)}</h3><p>{t(benefit.descKey)}</p>
          </div>)}</div>
        </section>
        <section className="recap-learn" aria-labelledby="recap-learn-heading">
          <h2 id="recap-learn-heading">{t('recapExtensions.learnMore.title')}</h2>
          <nav aria-labelledby="recap-learn-heading">
            <a href="https://free.law/recap/" target="_blank" rel="noopener noreferrer">{t('recapExtensions.learnMore.officialWebsite')}{externalCue}</a>
            <a href="https://www.courtlistener.com/recap/" target="_blank" rel="noopener noreferrer">{t('recapExtensions.learnMore.browseArchive')}{externalCue}</a>
            <a href="https://free.law/about/" target="_blank" rel="noopener noreferrer">{t('recapExtensions.learnMore.aboutFreeLaw')}{externalCue}</a>
            <a href="/court-records" data-testid="link-search-recap">{t('recapExtensions.learnMore.searchArchive')}</a>
          </nav>
        </section>
      </div>
      <Footer />
    </div>
  );
}
