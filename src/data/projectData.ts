import gamehubImage from '../assets/images/project_gamehub_app_1798383384320.jpg';
import gasguardImage from '../assets/images/project_gasguard_iot_1798383382344.jpg';
import campusMarketplaceImage from '../assets/images/project_campus_marketplace_1798383384607.jpg';
import automationBotsImage from '../assets/images/project_automation_bots_1798383384953.jpg';

/**
 * Actual NOVJAX / founder projects only.
 * Add verified `repoUrl` or `liveUrl` strings when ready — empty values stay hidden
 * so the site never renders broken or placeholder links.
 */
export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  description: string;
  technologies: readonly string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
}

export const SELECTED_PROJECTS: readonly ProjectItem[] = [
  {
    id: 'gamehub',
    name: 'GameHub',
    category: 'Mobile Application',
    description:
      'Cross-platform mobile app for game discovery, personal library tracking, and cloud-synced user accounts built with Firebase.',
    technologies: ['Flutter', 'Firebase', 'REST APIs'],
    image: gamehubImage,
    imageAlt: 'GameHub cross-platform mobile game discovery interface preview',
    liveUrl: '', // [ADD_GAMEHUB_DEMO_URL_IF_PUBLIC]
    repoUrl: '', // [ADD_GAMEHUB_GITHUB_URL_IF_PUBLIC]
  },
  {
    id: 'gasguard-iot',
    name: 'GasGuard IoT',
    category: 'IoT & Embedded Systems',
    description:
      'Automated LPG gas leak detection system featuring continuous sensor monitoring, alert notifications, and automatic solenoid valve shutoff.',
    technologies: ['Embedded IoT', 'Gas Sensors', 'Solenoid Valve', 'Firebase'],
    image: gasguardImage,
    imageAlt: 'GasGuard IoT leak detection enclosure, sensor board, and shutoff valve',
    liveUrl: '', // [ADD_GASGUARD_DEMO_URL_IF_PUBLIC]
    repoUrl: '', // [ADD_GASGUARD_GITHUB_URL_IF_PUBLIC]
  },
  {
    id: 'campus-marketplace',
    name: 'Campus Marketplace',
    category: 'Web & Mobile Platform',
    description:
      'Peer-to-peer marketplace application with authenticated accounts, structured product listings, search filtering, and buyer-seller navigation.',
    technologies: ['React', 'TypeScript', 'Firebase', 'Node.js'],
    image: campusMarketplaceImage,
    imageAlt: 'Campus Marketplace listing, search, and account screens',
    liveUrl: '', // [ADD_MARKETPLACE_DEMO_URL_IF_PUBLIC]
    repoUrl: '', // [ADD_MARKETPLACE_GITHUB_URL_IF_PUBLIC]
  },
  {
    id: 'telegram-automation-bots',
    name: 'Telegram OCR, PDF & QR Bots',
    category: 'AI & Automation',
    description:
      'Suite of chat-based automation tools that extract text from images (OCR), process PDF documents, and generate QR codes directly inside Telegram.',
    technologies: ['Python', 'OCR', 'PDF Processing', 'Bot API'],
    image: automationBotsImage,
    imageAlt: 'Document OCR, QR generation, and automated workflow diagram',
    liveUrl: '', // [ADD_BOTS_DEMO_URL_IF_PUBLIC]
    repoUrl: '', // [ADD_BOTS_GITHUB_URL_IF_PUBLIC]
  },
];
