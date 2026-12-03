export const PRODUCTS = [
  { id: 1, name: 'Ecuador 72%', type: 'Dark', pct: '72%', price: 9, notes: 'Roasted hazelnut, dried cherry, a long clean finish.', c: ['#3B2018', '#6B3A28'], img: '/images/ecuador-72.jpg' },
  { id: 2, name: 'Madagascar 85%', type: 'Dark', pct: '85%', price: 10, notes: 'Bright red fruit and a sharp, tea-like snap.', c: ['#2A1510', '#5A2C25'], img: '/images/madagascar-85.jpg' },
  { id: 3, name: 'Sea Salt Caramel', type: 'Milk', pct: '40%', price: 8, notes: 'Slow-cooked caramel with flaky Maldon salt.', c: ['#8A5A32', '#C48B52'], img: '/images/sea-salt-caramel.jpg' },
  { id: 4, name: 'Toasted Oat Milk', type: 'Milk', pct: '45%', price: 8, notes: 'Malty, creamy and dairy-free.', c: ['#7A5238', '#B58862'], img: '/images/oat-milk.jpg' },
  { id: 5, name: 'Vanilla Bean', type: 'White', pct: '32%', price: 8, notes: 'Cocoa butter and Tahitian vanilla, nothing else.', c: ['#C9A46A', '#EBD3A0'], img: '/images/vanilla-bean.jpg' },
  { id: 6, name: 'Raspberry Ruby', type: 'White', pct: '47%', price: 9, notes: 'Naturally pink ruby cocoa with freeze-dried raspberry.', c: ['#B04A5E', '#E08A99'], img: '/images/raspberry-ruby.jpg' },
  { id: 7, name: 'Truffle Box of 9', type: 'Truffles', pct: '64%', price: 24, notes: 'Espresso, passion fruit, whisky, pistachio and more.', c: ['#4A2A1E', '#8C2F39'], img: '/images/truffle-box-9.jpg' },
  { id: 8, name: 'Hazelnut Praline Box of 6', type: 'Truffles', pct: '55%', price: 17, notes: 'Piedmont hazelnuts caramelized in-house.', c: ['#5E3A22', '#A9763F'], img: '/images/hazelnut-praline-6.jpg' },
]

export const TYPES = ['All', 'Dark', 'Milk', 'White', 'Truffles']

export const money = (n) => '$' + n.toFixed(2)
