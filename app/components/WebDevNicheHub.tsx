import Link from 'next/link';
import { t } from '../t8/cx';
import { Band, BandHead } from '../t8/inner';
import {
  WEB_DEV_NICHE_HUB_CARDS,
  WEB_DEV_NICHE_HUB_HEADING,
  WEB_DEV_NICHE_HUB_SUBTITLE,
} from '../../lib/web-dev-niche-hub';
import { BriefcaseIcon, CalculatorIcon, ClinicIcon } from './icons';

const ICONS = {
  briefcase: BriefcaseIcon,
  clinic: ClinicIcon,
  calculator: CalculatorIcon,
} as const;

export default function WebDevNicheHub() {
  return (
    <Band tone="mi" labelledBy="web-dev-niche-hub-heading">
      <BandHead id="web-dev-niche-hub-heading" title={WEB_DEV_NICHE_HUB_HEADING} side={WEB_DEV_NICHE_HUB_SUBTITLE} />
      <ul className={t('g8 g8-3 nh8')}>
        {WEB_DEV_NICHE_HUB_CARDS.map((card) => {
          const Icon = ICONS[card.icon];
          return (
            <li key={card.href}>
              <Link href={card.href} className={t('c6 rz')}>
                <span className={t('ic8')} aria-hidden="true">
                  <Icon />
                </span>
                <span className={t('nt8')}>{card.name}</span>
                <span className={t('nb8x')}>{card.benefit}</span>
                <span className={t('go')} aria-hidden="true">←</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Band>
  );
}
