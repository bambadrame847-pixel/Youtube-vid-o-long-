// hair: curly | buns | bob | short | cap | tuft | old. head = head size (children have bigger heads)
const kid = { skin: '#d79b72', skin2: '#bd8059', hair: '#4a2430' };
export const CAST = {
  noah: { ...kid, head: 1.16, badge: 1.4, top: '#34508c', body: '#34508c', body2: '#263c6e', leg: '#6d5a72', shoe: '#241f38', scarf: '#f3e4d0', hairStyle: 'short' },
  mia: { ...kid, head: 1.24, badge: 1.45, top: '#f4bd3a', body: '#f4bd3a', body2: '#d2962a', leg: '#f3e4d0', shoe: '#3d6f8f', hairStyle: 'buns', skirt: true },
  baby: { skin: '#f0cbb0', skin2: '#dbaa8c', hair: '#b8763f', head: 1.45, badge: 1.6, top: '#f3e4d0', body: '#f3e4d0', body2: '#d9c4b0', leg: '#f3e4d0', shoe: '#f3e4d0', hairStyle: 'tuft' },
  pal: { skin: '#f0cbb0', skin2: '#dbaa8c', hair: '#c0693f', head: 1.2, badge: 1.45, top: '#7f86c2', body: '#7f86c2', body2: '#646ba6', leg: '#f3e4d0', shoe: '#6b4a78', hairStyle: 'bob', skirt: true },
  elder: { badge: 1.25, skin: '#e8bfa4', skin2: '#cf9f84', hair: '#c5c1b9', top: '#7a5570', body: '#7a5570', body2: '#5e3f57', leg: '#474264', shoe: '#241f38', hairStyle: 'old', tie: '#f3e4d0' },
  baker: { badge: 1.25, skin: '#6e4634', skin2: '#5a3728', hair: '#201824', top: '#f3e4d0', body: '#5f8f94', body2: '#497277', leg: '#474264', shoe: '#241f38', hairStyle: 'curly', bib: true },
  sailor: { badge: 1.25, skin: '#f0cbb0', skin2: '#dbaa8c', hair: '#2f3a66', top: '#c9cfe6', body: '#c9cfe6', body2: '#8790bb', leg: '#2f3a66', shoe: '#241f38', hairStyle: 'cap' },
};
