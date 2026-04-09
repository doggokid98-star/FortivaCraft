/**
 * FORTIVA CRAFT CONFIGURATION
 * 
 * Edit this file to easily customize:
 * - Brand name
 * - Contact information
 * - Social media links
 * - Colors and themes
 * 
 * No need to edit code elsewhere!
 */

export const CONFIG = {
  // ============ BRAND ============
  brandName: 'FortivaCraft',
  brandTagline: 'Modern Web Design for Local Businesses',
  
  // ============ CONTACT INFO ============
  contact: {
    email: 'craftfortiva@gmail.com',
    phone: '+1 917 936 0951',
    instagram: 'https://instagram.com/fortivacraft',
    instagram_handle: '@fortivacraft'
  },
  
  // ============ HERO SECTION ============
  hero: {
    headline: 'We build clean, modern websites for local businesses.',
    subheadline: 'FortivaCraft creates high-performance websites that help businesses attract more customers.',
    cta_primary: 'View Our Work',
    cta_secondary: 'Contact Us'
  },
  
  // ============ PORTFOLIO ============
  portfolio: {
    section_title: 'Featured Work',
    section_subtitle: 'Websites designed to drive real results',
    projects: [
      {
        id: 1,
        name: 'Bella Vista Restaurant',
        industry: 'Fine Dining',
        description: 'Modern reservation system with digital menu showcase. Increased bookings by 240%.',
        color: 'from-amber-50 to-orange-50',
        darkText: true,
        preview_type: 'restaurant'
      },
      {
        id: 2,
        name: 'The Barber Collective',
        industry: 'Barbershop',
        description: 'Sleek booking interface with real-time availability. 3x more appointments booked online.',
        color: 'from-slate-900 to-slate-800',
        darkText: false,
        preview_type: 'barber'
      },
      {
        id: 3,
        name: 'Local Brew Coffee',
        industry: 'Coffee Shop',
        description: 'Warm, inviting design highlighting signature blends and location. Community first.',
        color: 'from-orange-50 to-yellow-50',
        darkText: true,
        preview_type: 'coffee'
      }
    ]
  },
  
  // ============ WEBSITE BUILDER ============
  websiteBuilder: {
    title: 'What Kind of Website Do You Need?',
    subtitle: 'See how your website could look',
    options: [
      {
        id: 'restaurant',
        label: 'Restaurant',
        icon: '🍽️',
        description: 'Menu, reservations, and food imagery optimized for dining.'
      },
      {
        id: 'service',
        label: 'Service Business',
        icon: '✂️',
        description: 'Booking systems, service showcase, and trust signals.'
      },
      {
        id: 'retail',
        label: 'Retail / Shop',
        icon: '🛍️',
        description: 'Product displays, catalog, and shopping experience.'
      }
    ]
  },
  
  // ============ ABOUT SECTION ============
  about: {
    title: 'About FortivaCraft',
    sections: [
      'We\'re a small but highly skilled web design team obsessed with building exceptional websites for local businesses.',
      'Every website we create is custom-built with precision. We focus on design, performance, and clarity—helping restaurants, shops, and service providers stand out online.',
      'We don\'t use templates or shortcuts. Your business deserves a unique digital presence that converts visitors into loyal customers.'
    ],
    stats: [
      { number: '50+', label: 'Sites Built' },
      { number: '98%', label: 'Client Satisfaction' },
      { number: '3x', label: 'Avg Revenue Growth' }
    ],
    features: [
      { icon: '🎨', title: 'Design Excellence', description: 'Beautiful, modern designs that reflect your brand.' },
      { icon: '⚡', title: 'High Performance', description: 'Lightning-fast sites optimized for conversions.' },
      { icon: '🤝', title: 'Partnership', description: 'We\'re invested in your success.' }
    ]
  },
  
  // ============ CONTACT SECTION ============
  contact_section: {
    title: 'Let\'s Build Something Great',
    subtitle: 'Reach out anytime — we respond quickly.',
    cta_button: 'Schedule a Call'
  },
  
  // ============ DEV PANEL ============
  devPanel: {
    password: 'lenox2010',
    tooltip: 'Hidden dev menu'
  },
  
  // ============ COLORS & THEME ============
  theme: {
    primary: 'slate', // slate, blue, amber, emerald, etc.
    accent: 'slate',
    background: 'white',
    dark_background: 'slate-950'
  }
};

export default CONFIG;
