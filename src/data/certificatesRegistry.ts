export type CertificateCategory =
  | 'All'
  | 'Certifications & Internships'
  | 'Symposiums & Hackathons'
  | 'Workshops & Lectures'
  | 'Industrial & Contests';

export interface CertificateMetadata {
  title: string;
  issuer: string;
  year: string;
  issueDate: string;
  category: Exclude<CertificateCategory, 'All'>;
  isTopHighlight: boolean;
  skillsCovered: string[];
  description: string;
}

export interface CertificateRecord extends CertificateMetadata {
  id: string;
  fileName: string;
  image: string;
}

/**
 * Automatically imports every JPG, JPEG, and PNG certificate image inside
 * src/assets/certificates/ so newly added images appear automatically on reload.
 */
const certificateImageModules = import.meta.glob<string>(
  '../assets/certificates/*.{jpg,jpeg,png,JPG,JPEG,PNG}',
  { eager: true, import: 'default' },
);

const METADATA_BY_FILENAME: Record<string, CertificateMetadata> = {
  'Picture1.png': {
    title: 'Talrop Industrial Visit',
    issuer: 'Talrop',
    year: '2026',
    issueDate: '09 Feb 2026',
    category: 'Industrial & Contests',
    isTopHighlight: true,
    skillsCovered: ['Industrial Visit', 'IT Operations', 'Kochi'],
    description: "Participated in an Industrial Visit at Talrop's IT Headquarters in Kochi.",
  },
  'Picture2.jpg': {
    title: 'Account Security using Alibaba Cloud',
    issuer: 'Ramco Institute of Technology · RIT-Technebiz',
    year: '2024',
    issueDate: '16 Nov 2024',
    category: 'Workshops & Lectures',
    isTopHighlight: false,
    skillsCovered: ['Alibaba Cloud', 'Account Security', 'Cloud Computing'],
    description: 'Attended the guest lecture on Account Security using Alibaba Cloud.',
  },
  'Picture3.jpg': {
    title: 'Triskill Challenge — GeeksforGeeks Student Chapter',
    issuer: 'GeeksforGeeks Student Chapter (RIT)',
    year: '2024',
    issueDate: '20 Nov 2024',
    category: 'Industrial & Contests',
    isTopHighlight: false,
    skillsCovered: ['Problem Solving', 'GFG-SC', 'Technical Challenge'],
    description: 'Participated in the Triskill Challenge conducted by GFG-SC.',
  },
  'Picture4.png': {
    title: 'IoT-Based System Design Using ESP32',
    issuer: 'Ramco Institute of Technology · CSBS & TECHNEBIZ',
    year: '2026',
    issueDate: '19 Sep 2026',
    category: 'Workshops & Lectures',
    isTopHighlight: true,
    skillsCovered: ['ESP32', 'IoT Systems', 'Embedded Hardware'],
    description: 'Completed a one-day hands-on workshop on IoT-Based System Design Using ESP32.',
  },
  'Picture5.png': {
    title: 'Unlock Your Career: Competitive Exam Preparation',
    issuer: 'Ramco Institute of Technology · CSBS & ACM',
    year: '2025',
    issueDate: '08 Oct 2025',
    category: 'Workshops & Lectures',
    isTopHighlight: false,
    skillsCovered: ['Career Guidance', 'Competitive Exams', 'ACM'],
    description: 'Participated in the career guidance programme on competitive exam preparation.',
  },
  'Picture6.png': {
    title: 'Navigating the Future: Fintech Regulation & Banking',
    issuer: 'Ramco Institute of Technology · CSBS & ACM Chapter',
    year: '2025',
    issueDate: '08 Oct 2025',
    category: 'Workshops & Lectures',
    isTopHighlight: false,
    skillsCovered: ['Fintech Regulation', 'Banking', 'ACM Chapter'],
    description: 'Attended the guest lecture on Fintech Regulation and Its Impact on Banking.',
  },
  'Picture7.png': {
    title: 'Logic Detective — ACM-SIGAPP',
    issuer: 'Ramco Institute of Technology · ACM-SIGAPP',
    year: '2026',
    issueDate: '25 Jul 2026',
    category: 'Industrial & Contests',
    isTopHighlight: false,
    skillsCovered: ['Logical Reasoning', 'ACM-SIGAPP', 'CSBS'],
    description: 'Successfully completed and participated in the Logic Detective event.',
  },
  'Picture8.jpg': {
    title: 'Think 2 Sync — VAMPHX 2K26 Symposium',
    issuer: 'AAA College of Engineering & Technology · CSE (Cyber Security)',
    year: '2026',
    issueDate: '11 Sep 2026',
    category: 'Symposiums & Hackathons',
    isTopHighlight: false,
    skillsCovered: ['VAMPHX 2K26', 'Symposium', 'Cyber Security'],
    description: 'Participated in Think 2 Sync at the VAMPHX 2K26 National Level Technical Symposium.',
  },
  'Picture9.jpg': {
    title: 'Business Intelligence Tools',
    issuer: 'Ramco Institute of Technology · RIT-ACM Student Chapter',
    year: '2025',
    issueDate: '28 Feb 2025',
    category: 'Workshops & Lectures',
    isTopHighlight: false,
    skillsCovered: ['Business Intelligence', 'Analytics Tools', 'Webinar'],
    description: 'Participated in the RIT-ACM Student Chapter online webinar on Business Intelligence Tools.',
  },
  'Picture10.jpg': {
    title: 'Ethical Hacker',
    issuer: 'Cisco Networking Academy',
    year: '2026',
    issueDate: '05 Aug 2026',
    category: 'Certifications & Internships',
    isTopHighlight: true,
    skillsCovered: ['Ethical Hacking', 'Cyber Security', 'Cisco Networking Academy'],
    description: 'Successfully completed Ethical Hacker offered through the Cisco Networking Academy program.',
  },
  'Picture11.png': {
    title: 'Tenka Arena — VAMPHX 2K26 Winner / Runner',
    issuer: 'AAA College of Engineering & Technology · Cryptnova',
    year: '2026',
    issueDate: '11 Sep 2026',
    category: 'Symposiums & Hackathons',
    isTopHighlight: true,
    skillsCovered: ['Prize Winner', 'Tenka Arena', 'VAMPHX 2K26'],
    description: 'Awarded Certificate of Appreciation with medal in the Tenka Arena event at VAMPHX 2K26.',
  },
  'Picture12.jpg': {
    title: 'Mind Maze — VAMPHX 2K26 Symposium',
    issuer: 'AAA College of Engineering & Technology · CSE (Cyber Security)',
    year: '2026',
    issueDate: '11 Sep 2026',
    category: 'Symposiums & Hackathons',
    isTopHighlight: false,
    skillsCovered: ['Mind Maze', 'VAMPHX 2K26', 'Symposium'],
    description: 'Participated in the Mind Maze event at the VAMPHX 2K26 National Level Technical Symposium.',
  },
  'Picture13.png': {
    title: 'Full Stack Development - Java Internship',
    issuer: 'Techvolt Software Pvt. Ltd.',
    year: '2026',
    issueDate: '06 Jul 2026',
    category: 'Certifications & Internships',
    isTopHighlight: true,
    skillsCovered: ['Java', 'Full Stack Development', 'Internship'],
    description: 'Completed a one-month Internship in Full Stack Development - Java at Techvolt Software.',
  },
  'Picture14.jpg': {
    title: 'Hackfinity 2.0 Hackathon',
    issuer: 'Ramco Institute of Technology · Dept. of AI & DS',
    year: '2026',
    issueDate: '20 Feb 2026',
    category: 'Symposiums & Hackathons',
    isTopHighlight: true,
    skillsCovered: ['Hackathon', 'Hackfinity 2.0', 'Innovation'],
    description: 'Participated in the two-day Hackfinity 2.0 hackathon at Ramco Institute of Technology.',
  },
  'Picture15.jpg': {
    title: '2-Days Advanced Drone Design & Fabrication',
    issuer: 'COPTERCODE',
    year: '2026',
    issueDate: '02 Dec 2026',
    category: 'Workshops & Lectures',
    isTopHighlight: false,
    skillsCovered: ['Drone Design', 'Fabrication', 'COPTERCODE'],
    description: 'Completed the 2-Days Advanced Drone Design & Fabrication workshop organized by COPTERCODE.',
  },
};

const formatFallbackTitle = (fileName: string): string =>
  fileName
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/([a-zA-Z])(\d+)/g, '$1 $2')
    .trim();

export const certificates: CertificateRecord[] = Object.entries(certificateImageModules)
  .map(([path, imageSrc]) => {
    const fileName = path.split('/').pop() ?? path;
    const matched = METADATA_BY_FILENAME[fileName];
    const fallbackTitle = formatFallbackTitle(fileName);

    return {
      id: `cert-${fileName.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase()}`,
      fileName,
      image: imageSrc,
      title: matched?.title ?? fallbackTitle,
      issuer: matched?.issuer ?? 'Verified Issuer',
      year: matched?.year ?? '2026',
      issueDate: matched?.issueDate ?? (matched?.year ?? '2026'),
      category: matched?.category ?? 'Workshops & Lectures',
      isTopHighlight: matched?.isTopHighlight ?? false,
      skillsCovered: matched?.skillsCovered ?? ['Verified Certificate'],
      description:
        matched?.description ?? `Verified certificate credential (${fallbackTitle}).`,
    };
  })
  .sort((a, b) =>
    a.fileName.localeCompare(b.fileName, undefined, { numeric: true, sensitivity: 'base' }),
  );

export const certificatesRegistry = certificates;
