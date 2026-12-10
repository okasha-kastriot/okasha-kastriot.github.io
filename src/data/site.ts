// EDIT THIS FILE to change the text on your home and videos pages.
// Anything in [square brackets] is a placeholder.
//
// LaTeX works in the text fields marked "math ok": write $...$ for inline
// and $$...$$ for display equations. Keep the String.raw`...` wrapper
// around those fields so that backslashes are read correctly.

export const site = {
  name: 'Okasha Kastriot Uddin',
  title: 'Okasha Kastriot Uddin',

  description: 'Theoretical physicist. Research, writing, videos and simulations.',

  tagline: 'Finding new structures in Quantum Field Theory',
  
  // One entry per paragraph.
  bio: [
    'I am a PhD researcher in theoretical physics at Queen Mary, University of London. My research is about studying the effects of membranes in spacetime on quantum fields. In particular, I use generalised symmetries (topological membranes) to prove theorems about strongly interacting quantum systems in warped spacetimes.',
    'Prior to starting my PhD, I read mathematics and physics in the MMathPhys course at the University of Oxford, specialising in quantum field theory and string theory',
  ],

  // Put your photo in the public folder (for example public/photo.jpg)
  // and set this to '/photo.jpg'. Leave as null to show the placeholder.
  photo: '/photo.jpg',

  links: [
    { label: 'CV', text: 'CV (PDF)', href: '/cv.pdf' },
    { label: 'LinkedIn', text: 'linkedin.com/in/okasha-uddin/', href: 'https://www.linkedin.com/in/okasha-uddin/' },
    { label: 'Github', text: 'github.com/okasha-kastriot', href: 'https://github.com/okasha-kastriot' },
    { label: 'Email', text: 'okasha.uddin@qmul.ac.uk', href: 'mailto:okasha.uddin@qmul.ac.uk' },
  ],

  paper: {
    title: '(Non-)Invertible Surfaces under Gauging and across Proliferation Transitions',
    byline: 'O.U, Matthew Buican, 2026',
    url: 'https://arxiv.org/abs/2612.13937v1',
    // math ok
    abstract: [
      String.raw`We relate the transformations of surface operators in $(2+1)\text{d}$ QFT across 1-form gauging to the
       renormalisation group flow of surfaces across a proliferation phase transition. The transformation of surfaces is shown to reduce via topological holography
        to $(1+1)\text{d}$ gauged path integrals`,
      String.raw`$$S(\Sigma) \to \frac{\bra{\partial_\mathcal{B}} S \ket{\partial_\mathcal{B}}_\Sigma }{\Psi^{(1)}} $$`,
      String.raw`This physics is matched with lattice and continuum field theories in the UV which implement an anyon proliferation phase transition.`
    ],
  },

  // For each video, paste the YouTube video id (the part after "v=" in the
  // address) into `youtube`. Leave it empty to show a placeholder.
  videos: [
    { title: '', note: '', youtube: '' },
  ]

};
