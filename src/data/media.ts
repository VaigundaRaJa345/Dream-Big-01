import FutureFortuneLogo from '../assets/clients/future-fortune.png';
import ValliEnterprisesLogo from '../assets/clients/valli-enterprises.png';
import AbhiVairavanLogo from '../assets/clients/abhivairavan.png';

import HeroAgencyWorkspace from '../assets/images/hero_agency_workspace_1796752515963.jpg';
import StudioStrategySession from '../assets/images/studio_strategy_session_1796752516034.jpg';
import WorkFutureFortune from '../assets/images/work_future_fortune_1796752517107.jpg';
import WorkValliSoftyn from '../assets/images/work_valli_softyn_1796752517222.jpg';
import WorkAbhiVairavan from '../assets/images/work_abhivairavan_1796752515309.jpg';
import ServicesDigitalCraft from '../assets/images/services_digital_craft_1796752517974.jpg';

export type ClientMediaKey = 'future-fortune' | 'valli-enterprises' | 'abhivairavan';

export const CLIENT_LOGOS: Record<ClientMediaKey, string> = {
  'future-fortune': FutureFortuneLogo,
  'valli-enterprises': ValliEnterprisesLogo,
  abhivairavan: AbhiVairavanLogo,
};

export const PROJECT_IMAGES: Record<ClientMediaKey, string> = {
  'future-fortune': WorkFutureFortune,
  'valli-enterprises': WorkValliSoftyn,
  abhivairavan: WorkAbhiVairavan,
};

export const STUDIO_MEDIA = {
  heroWorkspace: HeroAgencyWorkspace,
  strategySession: StudioStrategySession,
  servicesCraft: ServicesDigitalCraft,
} as const;
