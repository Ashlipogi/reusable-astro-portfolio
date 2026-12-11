/**
 * Replace the placeholder copy, links, image paths, and dates in this file
 * with the portfolio owner's details. Keep image files in public/images.
 */
export interface NavigationItem {
  label: string;
  href: `#${string}`;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Education {
  qualification?: string;
  institution?: string;
  period?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface ProjectGalleryImage {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
}

export interface ProjectGalleryGroup {
  id: string;
  title: string;
  images: ProjectGalleryImage[];
}

export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  gallery: ProjectGalleryGroup[];
}

export interface Certificate {
  title: string;
  organization: string;
  date: string;
  image: string;
  imageAlt: string;
}

export interface PortfolioData {
  name: string;
  brandMark: string;
  title: string;
  description: string;
  heroName: string;
  heroAvailabilityLabel: string;
  heroDescription: string;
  profileImage: string;
  profileImageAlt: string;
  socialImage: string;
  aboutLead: string;
  aboutDescription: string;
  cvPath: string;
  email: string;
  contactIntroduction: string;
  availabilityCard: {
    status: string;
    title: string;
    location: string;
    responseTime: string;
    signature: string;
  };
  navigation: NavigationItem[];
  socialLinks: SocialLink[];
  education?: Education;
  skills: string[];
  experience: Experience[];
  projects: Project[];
  certificates: Certificate[];
}

const projectGalleryGroupDefinitions = [
  { id: 'overview', title: 'Project Overview' },
  { id: 'features', title: 'Main Features' },
  { id: 'details', title: 'Project Details' },
  { id: 'mobile', title: 'Mobile Views' },
];

const galleryPlaceholderImages = [
  '/images/projects/gallery-detail-placeholder.svg',
  '/images/projects/gallery-mobile-placeholder.svg',
  '/images/projects/project-02.svg',
  '/images/projects/project-03.svg',
  '/images/projects/project-04.svg',
  '/images/projects/project-05.svg',
  '/images/projects/project-06.svg',
  '/images/projects/project-07.svg',
  '/images/projects/project-08.svg',
  '/images/projects/project-09.svg',
];

// Replace the generated groups with project-specific screenshots and copy when available.
const projectGallery = (
  coverImage: string,
  projectTitle: string,
  imageCount = 3,
): ProjectGalleryGroup[] => {
  const groups: ProjectGalleryGroup[] = projectGalleryGroupDefinitions.map(({ id, title }) => ({
    id,
    title,
    images: [],
  }));

  for (let index = 0; index < imageCount; index += 1) {
    const groupIndex = index === 0 ? 0 : 1 + ((index - 1) % (groups.length - 1));
    const group = groups[groupIndex];
    const imageNumber = group.images.length + 1;
    const image = index === 0 ? coverImage : galleryPlaceholderImages[(index - 1) % galleryPlaceholderImages.length];

    group.images.push({
      image,
      imageAlt: `${projectTitle} ${group.title.toLowerCase()} placeholder ${imageNumber}`,
      title: groupIndex === 0 ? 'Project overview' : `${group.title} ${String(imageNumber).padStart(2, '0')}`,
      description:
        index === 0
          ? 'Overview placeholder. Replace with a screenshot that introduces the project.'
          : `Placeholder screenshot for ${projectTitle}. Replace with the ${group.title.toLowerCase()} image and description.`,
    });
  }

  return groups.filter((group) => group.images.length > 0);
};

export const portfolio: PortfolioData = {
  name: 'Lorem Ipsum',
  brandMark: 'LI',
  title: 'Professional Title',
  description:
    'A personal portfolio for Lorem Ipsum. Explore selected work, experience, education, and ways to get in touch.',
  heroName: 'Lorem',
  heroAvailabilityLabel: 'Available for projects',
  heroDescription:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. A thoughtful introduction to the work, ideas, and approach behind this portfolio.',
  profileImageAlt: 'Professional portrait placeholder of a woman in a black blazer against a warm beige background.',
  aboutLead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  aboutDescription:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Curabitur blandit tempus porttitor. Maecenas faucibus mollis interdum.',
  profileImage: '/images/profile/portrait-editorial-placeholder.webp',
  cvPath: '/documents/cv-placeholder.pdf',
  socialImage: '/images/profile/portrait-editorial-placeholder.jpg',
  email: 'hello@example.com',
  contactIntroduction: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Send a note to start a conversation.',
  availabilityCard: {
    status: 'AVAILABLE',
    title: 'Open for new opportunities',
    location: 'Working worldwide',
    responseTime: 'Response within 24h',
    signature: 'Lorem',
  },
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certificates', href: '#certificates' },
    { label: 'Contact', href: '#contact' },
  ],
  socialLinks: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'GitHub', href: 'https://github.com/' },
  ],
  education: {
    qualification: 'Lorem ipsum dolor sit amet',
    institution: 'Lorem Ipsum Institution',
    period: '20XX — 20XX',
  },
  skills: ['Lorem Ipsum', 'Dolor Sit Amet', 'Consectetur', 'Adipiscing Elit'],
  experience: [
    {
      role: 'Lorem Ipsum Role',
      company: 'Lorem Ipsum Company',
      period: '20XX — Present',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.',
    },
    {
      role: 'Dolor Sit Amet Role',
      company: 'Dolor Sit Amet Organization',
      period: '20XX — 20XX',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean lacinia bibendum nulla sed consectetur.',
    },
  ],
  projects: [
    {
      title: 'Lorem Ipsum',
      category: 'Category One',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere consectetur est at lobortis.',
      image: '/images/projects/project-01.svg',
      imageAlt: 'Placeholder preview for the Lorem Ipsum project',
      gallery: projectGallery('/images/projects/project-01.svg', 'Lorem Ipsum', 1),
    },
    {
      title: 'Dolor Sit Amet',
      category: 'Category Two',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras mattis consectetur purus sit amet fermentum.',
      image: '/images/projects/project-02.svg',
      imageAlt: 'Placeholder preview for the Dolor Sit Amet project',
      gallery: projectGallery('/images/projects/project-02.svg', 'Dolor Sit Amet', 3),
    },
    {
      title: 'Consectetur Adipiscing',
      category: 'Category Three',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel scelerisque nisl consectetur.',
      image: '/images/projects/project-03.svg',
      imageAlt: 'Placeholder preview for the Consectetur Adipiscing project',
      gallery: projectGallery('/images/projects/project-03.svg', 'Consectetur Adipiscing', 10),
    },
    {
      title: 'Egestas Fringilla',
      category: 'Category One',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean eu leo quam, ornare sem lacinia.',
      image: '/images/projects/project-04.svg',
      imageAlt: 'Placeholder preview for the Egestas Fringilla project',
      gallery: projectGallery('/images/projects/project-04.svg', 'Egestas Fringilla', 30),
    },
    {
      title: 'Mollis Tellus',
      category: 'Category Two',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus sagittis lacus vel augue laoreet.',
      image: '/images/projects/project-05.svg',
      imageAlt: 'Placeholder preview for the Mollis Tellus project',
      gallery: projectGallery('/images/projects/project-05.svg', 'Mollis Tellus'),
    },
    {
      title: 'Nibh Venenatis',
      category: 'Category Three',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas sed diam eget risus varius blandit.',
      image: '/images/projects/project-06.svg',
      imageAlt: 'Placeholder preview for the Nibh Venenatis project',
      gallery: projectGallery('/images/projects/project-06.svg', 'Nibh Venenatis'),
    },
    {
      title: 'Porta Sollicitudin',
      category: 'Category One',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla vitae elit libero, a pharetra augue.',
      image: '/images/projects/project-07.svg',
      imageAlt: 'Placeholder preview for the Porta Sollicitudin project',
      gallery: projectGallery('/images/projects/project-07.svg', 'Porta Sollicitudin'),
    },
    {
      title: 'Amet Vulputate',
      category: 'Category Two',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec ullamcorper nulla non metus auctor.',
      image: '/images/projects/project-08.svg',
      imageAlt: 'Placeholder preview for the Amet Vulputate project',
      gallery: projectGallery('/images/projects/project-08.svg', 'Amet Vulputate'),
    },
    {
      title: 'Justo Bibendum',
      category: 'Category Three',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur blandit tempus porttitor.',
      image: '/images/projects/project-09.svg',
      imageAlt: 'Placeholder preview for the Justo Bibendum project',
      gallery: projectGallery('/images/projects/project-09.svg', 'Justo Bibendum'),
    },
  ],
  certificates: [
    {
      title: 'Lorem Ipsum',
      organization: 'Lorem Ipsum Organization',
      date: '20XX',
      image: '/images/certificates/certificate-placeholder.svg',
      imageAlt: 'Placeholder image for a certificate from Lorem Ipsum Organization.',
    },
    {
      title: 'Dolor Sit Amet',
      organization: 'Dolor Sit Amet Organization',
      date: '20XX',
      image: '/images/certificates/certificate-placeholder.svg',
      imageAlt: 'Placeholder image for a certificate from Dolor Sit Amet Organization.',
    },
    {
      title: 'Consectetur Adipiscing',
      organization: 'Consectetur Organization',
      date: '20XX',
      image: '/images/certificates/certificate-placeholder.svg',
      imageAlt: 'Placeholder image for a certificate from Consectetur Organization.',
    },
  ],
};
