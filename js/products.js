/*
  Linomee Gold House – product catalogue (sample data)
  ----------------------------------------------------
  Photos come from the Linomee Gold House Facebook page.
  Prices are the ones printed on those posts (2024–25) and are INDICATIVE ONLY:
  gold prices move daily, so the final price is always confirmed on WhatsApp.
  price: number in LKR, or null for "price on request".
  from:  true when the post said "starting price".
*/
window.LGH_CATEGORIES = [
  { id: 'necklaces', name: 'Necklaces', si: 'මාල', img: 'assets/images/swirl-necklace.jpg' },
  { id: 'chains', name: 'Chains', si: 'චේන්', img: 'assets/images/station-chain.jpg' },
  { id: 'pendants', name: 'Pendants', si: 'පෙන්ඩන්', img: 'assets/images/flower-pendant.jpg' },
  { id: 'bracelets', name: 'Bracelets & Bangles', si: 'වළලු', img: 'assets/images/leaf-cuff-bangle.jpg' },
  { id: 'rings', name: 'Rings', si: 'මුදු', img: 'assets/images/blossom-ring.jpg' },
  { id: 'sets', name: 'Earrings & Sets', si: 'කරාබු', img: 'assets/images/blossom-set.jpg' },
  { id: 'custom', name: 'Custom Names', si: 'නම් මාල', img: 'assets/images/name-necklace.jpg' }
];

window.LGH_PRODUCTS = [
  { id: 'p01', name: 'Clover Pendant & Studs', cat: 'pendants', price: 17000, img: 'clover-onyx-pendant', desc: 'Four-leaf clover pendant with black inlay, set in gold. Matching studs available.' },
  { id: 'p02', poster: true, name: 'Lotus Pendant with Chain', cat: 'necklaces', price: 57000, img: 'lotus-pendant-chain', desc: 'Fine gold chain (Rs. 45,000) with a delicate lotus pendant (Rs. 12,000).' },
  { id: 'p03', poster: true, name: 'Men’s Heavy Curb Bracelet', cat: 'bracelets', price: 189000, img: 'mens-curb-bracelet', desc: 'Bold, high-polish curb link bracelet.' },
  { id: 'p04', poster: true, name: 'Bead Station Bracelet', cat: 'bracelets', price: 39000, from: true, img: 'bead-station-chain', desc: 'Gold bead station bracelet. Matching long chain shown at Rs. 98,000.' },
  { id: 'p05', poster: true, name: 'Men’s Twisted Link Bracelet', cat: 'bracelets', price: 76000, img: 'mens-link-bracelet', badge: '22KT certified', desc: 'Twisted link bracelet in 22KT certified gold.' },
  { id: 'p06', poster: true, name: 'Chain Bracelet Collection', cat: 'bracelets', price: 93000, img: 'chain-bracelets', badge: '22KT certified', desc: 'Curb and fancy-link bracelets in 22KT certified gold.' },
  { id: 'p07', poster: true, name: 'Solitaire Ladies’ Rings', cat: 'rings', price: 19000, from: true, img: 'solitaire-rings', desc: 'Everyday ladies’ rings with a sparkling centre stone.' },
  { id: 'p08', poster: true, name: 'Men’s Signet Rings', cat: 'rings', price: 26000, img: 'signet-rings', desc: 'Classic men’s signet rings with a smooth flat top.' },
  { id: 'p09', poster: true, name: 'Pearl Full Set', cat: 'sets', price: 91000, img: 'pearl-full-set', badge: 'Full set', desc: 'Pearl station necklace with matching earrings and ring.' },
  { id: 'p10', poster: true, name: 'Pearl Drop Necklace', cat: 'necklaces', price: 29000, img: 'pearl-drop-necklace', desc: 'Fine gold chain with a row of pearls at the centre.' },
  { id: 'p11', poster: true, name: 'Rope Twist Bracelet', cat: 'bracelets', price: 83000, img: 'rope-bracelet', desc: 'Chunky rope-twist bracelet in gleaming gold.' },
  { id: 'p12', poster: true, name: 'Pearl Bracelets', cat: 'bracelets', price: 26000, from: true, img: 'pearl-bracelets', desc: 'Gold chain bracelets with pearl and bead stations.' },
  { id: 'p13', poster: true, name: 'Stone Cocktail Rings', cat: 'rings', price: 12000, img: 'cz-cocktail-rings', badge: 'Under 15K', desc: 'Playful stone-set rings in a range of designs.' },
  { id: 'p14', poster: true, name: 'Rope Chains', cat: 'chains', price: 65000, from: true, img: 'rope-chains', desc: 'Rope chains in two weights, Rs. 65,000 and Rs. 125,000.' },
  { id: 'p15', name: 'Name Necklace (Custom)', cat: 'custom', price: null, img: 'name-necklace', badge: 'Made to order', desc: 'Your name or a loved one’s, hand-cut in gold script. Send the name on WhatsApp.' },
  { id: 'p16', name: 'Feather Pendant Chain', cat: 'pendants', price: null, img: 'feather-pendant-chain', desc: 'Textured feather pendant on a rope chain.' },
  { id: 'p17', name: 'Charm Chains', cat: 'necklaces', price: null, img: 'charm-chains', desc: 'Light chains with small charm pendants.' },
  { id: 'p18', name: 'Emerald Green Ring', cat: 'rings', price: null, img: 'emerald-ring', desc: 'Slim gold band with a deep green centre stone.' },
  { id: 'p19', name: 'Sunburst Earrings', cat: 'sets', price: null, img: 'sunburst-earrings', desc: 'Radiant sunburst studs with a sparkling centre.' },
  { id: 'p20', name: 'Station Chain', cat: 'chains', price: null, img: 'station-chain', desc: 'Long, fine chain with gold bead stations.' },
  { id: 'p21', name: 'Bar Station Chain', cat: 'chains', price: null, img: 'bar-station-chain', desc: 'Modern long chain with polished bar links.' },
  { id: 'p22', name: 'Blossom Set', cat: 'sets', price: null, img: 'blossom-set', desc: 'Stone-set blossom pendant, studs and an open cuff ring.' },
  { id: 'p23', name: 'Ornate Cross Pendant', cat: 'pendants', price: null, img: 'ornate-cross-pendant', desc: 'Detailed cross pendant with a crucifix finish.' },
  { id: 'p24', name: 'Classic Cross Pendant', cat: 'pendants', price: null, img: 'classic-cross-pendant', desc: 'Clean, timeless cross pendant.' },
  { id: 'p25', name: 'Leaf Cuff Bangle', cat: 'bracelets', price: null, img: 'leaf-cuff-bangle', badge: 'Signature', desc: 'Open-work leaf bangle with a satin and shine finish.' },
  { id: 'p26', name: 'Coin Medallion Pendant', cat: 'pendants', price: null, img: 'coin-pendant', desc: 'Petite medallion pendant on a fine box chain.' },
  { id: 'p27', name: 'Flower Pendant', cat: 'pendants', price: null, img: 'flower-pendant', desc: 'Sculpted flower pendant on a snake chain.' },
  { id: 'p28', name: 'Blossom Cuff Ring', cat: 'rings', price: null, img: 'blossom-ring', desc: 'Open cuff ring with a stone-set blossom.' },
  { id: 'p29', name: 'Twisted Singapore Chains', cat: 'chains', price: null, img: 'twisted-chains', desc: 'Sparkling twisted Singapore-style chains.' },
  { id: 'p30', name: 'Evil Eye & Name Necklaces', cat: 'custom', price: null, img: 'evil-eye-necklace', desc: 'Evil eye pendant and a custom name necklace, layered.' },
  { id: 'p31', name: 'Box Chains', cat: 'chains', price: null, img: 'box-chains', desc: 'Fine everyday box chains in several lengths.' },
  { id: 'p32', name: 'Engraved Faith Bangle', cat: 'bracelets', price: null, img: 'engraved-bangle', desc: 'Polished bangle engraved with words of faith.' },
  { id: 'p33', name: 'Swirl Statement Necklace', cat: 'necklaces', price: null, img: 'swirl-necklace', badge: 'Signature', desc: 'Flowing swirl necklace with a stone-set centre drop.' }
];
