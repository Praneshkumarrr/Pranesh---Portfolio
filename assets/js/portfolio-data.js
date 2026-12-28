// Portfolio cards are listed below. To add one, copy a whole card block and paste it
// into the right list. To remove one, delete its block. To rename or update one,
// change its title, category, image or link. Put images in assets/images/behance/.
const portfolioData = {
  bestWork: [
    {
      title: 'AI Reels — Character Storytelling for Brands',
      category: 'AI Video Series',
      image: 'assets/images/behance/ai-reels.jpg',
      link: 'https://www.behance.net/gallery/260548631/AI-Reels-Character-Storytelling-for-Brands',
      coverAspect: '1080/1920',
      imagePosition: 'center',
      video: 'assets/video/ai-reels.mp4',
      poster: 'assets/images/behance/ai-reels.jpg'
    },
    {
      title: 'Ad Promotion Reels',
      category: 'Ad Creative',
      image: 'assets/images/behance/ad-promotion-reels.png',
      link: 'https://www.behance.net/gallery/260548255/Ad-promotion-Reels',
      coverAspect: '892/1594',
      imagePosition: 'center',
      video: 'assets/video/ad-promotion-reels.mp4',
      poster: 'assets/images/behance/ad-promotion-reels.png'
    },
    {
      title: 'Reels — Video Editing',
      category: 'Video Editing',
      image: 'assets/images/behance/reels-video-editing.jpg',
      link: 'https://www.behance.net/gallery/260548077/Reels-Video-editing',
      coverAspect: '894/1602',
      imagePosition: 'center',
      video: 'assets/video/reels-video-editing.mp4',
      poster: 'assets/images/behance/reels-video-editing.jpg'
    }
  ],
  graphicDesign: [
    {
      title: 'Social Media Poster Designs',
      category: 'Social Media',
      image: 'assets/images/behance/social-media-posters.jpg',
      link: 'https://www.behance.net/gallery/151796853/Social-media-Poster-designs',
      coverAspect: '4167/4167',
      imagePosition: 'center'
    },
    {
      title: 'Stall Banner Design',
      category: 'Exhibition',
      image: 'assets/images/behance/stall-banner.jpg',
      link: 'https://www.behance.net/gallery/260546471/Stall-Banner-design',
      coverAspect: '404/316',
      imagePosition: 'center'
    },
    {
      title: 'Brochure & Flyer Design',
      category: 'Print',
      image: 'assets/images/behance/brochure-flyer.jpg',
      link: 'https://www.behance.net/gallery/260547059/Brochure-Flyer-design',
      coverAspect: '1241/1754',
      imagePosition: 'center'
    },
    {
      title: 'T-Shirt Print Illustrations',
      category: 'Apparel Print',
      image: 'assets/images/behance/tshirt-print.jpg',
      link: 'https://www.behance.net/gallery/223879011/T-shirt-print-illustrations',
      coverAspect: '2318/3269',
      imagePosition: 'center'
    },
    {
      title: 'Sublimation Print Design',
      category: 'Textile Print',
      image: 'assets/images/behance/sublimation-print.jpg',
      link: 'https://www.behance.net/gallery/223878771/Sublimation-print-design',
      coverAspect: '1060/789',
      imagePosition: 'center'
    },
    {
      title: 'Label Design',
      category: 'Packaging',
      image: 'assets/images/behance/label-design.jpg',
      link: 'https://www.behance.net/gallery/218912193/Label-design',
      coverAspect: '404/316',
      imagePosition: 'center'
    },
    {
      title: 'Baby Shower Album Design',
      category: 'Album',
      image: 'assets/images/behance/baby-shower-album.jpg',
      link: 'https://www.behance.net/gallery/153400253/Baby-Shower-Album-Design',
      coverAspect: '2250/2813',
      imagePosition: 'center'
    },
    {
      title: 'E-commerce Product Creatives',
      category: 'E-commerce',
      image: 'assets/images/behance/product-creatives.jpg',
      link: 'https://www.behance.net/gallery/151829575/E-commerce-Product-Creatives',
      coverAspect: '404/316',
      imagePosition: 'center'
    },
    {
      title: 'Photo Manipulation',
      category: 'Digital Art',
      image: 'assets/images/behance/photo-manipulation.png',
      link: 'https://www.behance.net/gallery/151829413/Photo-Manipulation',
      coverAspect: '2048/2048',
      imagePosition: 'center'
    }
  ],
  // To change a toolkit icon, replace the PNG file in assets/images/toolkit/ with the same filename,
  // or change the icon path here. Initials appear automatically if a PNG is missing.
  toolkit: [
    {name:'Photoshop',subtitle:'Retouching',icon:'assets/images/toolkit/photoshop.png'},
    {name:'Illustrator',subtitle:'Vectors & print',icon:'assets/images/toolkit/illustrator.png'},
    {name:'Premiere Pro',subtitle:'Video editing',icon:'assets/images/toolkit/premiere-pro.png'},
    {name:'After Effects',subtitle:'Motion graphics',icon:'assets/images/toolkit/after-effects.png'},
    {name:'DaVinci Resolve',subtitle:'Edit & colour',icon:'assets/images/toolkit/davinci-resolve.png'},
    {name:'ChatGPT',subtitle:'Ideas & copy',icon:'assets/images/toolkit/chatgpt.png'},
    {name:'Gemini',subtitle:'Research & images',icon:'assets/images/toolkit/gemini.png'},
    {name:'Claude',subtitle:'Writing & code',icon:'assets/images/toolkit/claude.png'},
    {name:'Google Flow',subtitle:'AI video',icon:'assets/images/toolkit/google-flow.png'},
    {name:'Muse',subtitle:'AI creative',icon:'assets/images/toolkit/muse.png'}
  ],
  // To pick/change service cover, replace image path here or replace file in assets/images/services/ with same filename. Set coverAspect to image width/height.
  // Copy one block to add a service or delete one block to remove it.
  services: [
    {number:'01',title:'Branding &\nPrint Design',description:'Logo, label, brochure, flyer and print-ready brand materials.',image:'assets/images/services/branding-print.jpg',coverAspect:'1241/1754',imagePosition:'center top'},
    {number:'02',title:'Social Media & Marketing Design',description:'Posters, banners, stall creatives and product creatives that stop the scroll.',image:'assets/images/services/social-media-marketing.jpg',coverAspect:'4167/4167',imagePosition:'center top'},
    {number:'03',title:'Apparel & Textile Print Design',description:'T-shirt illustrations, DTF and sublimation print designs.',image:'assets/images/services/apparel-textile-print.png',coverAspect:'2318/3269',imagePosition:'center top'},
    {number:'04',title:'Album & Photo Design',description:'Wedding/baby albums, retouching, colour correction and photo manipulation.',image:'assets/images/services/album-photo.jpg',coverAspect:'2250/2813',imagePosition:'center top'},
    {number:'05',title:'Video Editing & Ad Reels',description:'Retention-focused reels, ad promotion videos, captions and motion graphics.',image:'assets/images/services/video-editing-ad-reels.png',coverAspect:'892/1594',imagePosition:'center top'},
    {number:'06',title:'AI Video & Character Reels',description:'AI storytelling reels for brands, shops and local businesses.',image:'assets/images/services/ai-video-character.jpg',coverAspect:'1080/1920',imagePosition:'center top'}
  ],
  // Change a contact link or icon by editing its block. Replace icons in assets/images/contact/
  // with the same filename, or update the icon path here. Missing PNGs show a text fallback.
  contact: [
    {label:'Email',value:'praneshabi19@gmail.com',link:'mailto:praneshabi19@gmail.com',icon:'assets/images/contact/email.png'},
    {label:'AI Series',value:'@thetiny.traveller.ai',link:'https://www.instagram.com/thetiny.traveller.ai/',icon:'assets/images/contact/instagram.png'},
    {label:'Instagram',value:'@_pranesh_kumar_',link:'https://www.instagram.com/_pranesh_kumar_/',icon:'assets/images/contact/instagram.png'},
    {label:'Behance',value:'behance.net/praneshabi',link:'https://www.behance.net/praneshabi',icon:'assets/images/contact/behance.png'},
    {label:'LinkedIn',value:'linkedin.com/in/pranesh-kumar-7510a024b',link:'https://www.linkedin.com/in/pranesh-kumar-7510a024b',icon:'assets/images/contact/linkedin.png'},
    {label:'Location',value:'Tiruppur, Tamil Nadu — available for freelance projects, remote',link:'',icon:'assets/images/contact/location.png'}
  ]
};
