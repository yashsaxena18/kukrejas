const item=(label,filters={})=>({label,...filters});
export const navigation=[
 {category:'Sarees',items:[item('See all sarees'),item('Silk sarees',{fabric:'Silk'}),item('Chinon sarees',{fabric:'Chinon'}),item('Tissue sarees',{fabric:'Tissue'}),item('Embroidered sarees',{query:'embroidered'})]},
 {category:'Suits',items:[item('See all suits'),item('Anarkali sets',{query:'Anarkali'}),item('Sharara sets',{query:'Sharara'}),item('Peplum sets',{query:'Peplum'})]},
 {category:'Kurtis',items:[item('See all kurtis'),item('Cotton kurti sets',{fabric:'Cotton'}),item('A-line sets',{query:'A-line'}),item('Anarkali sets',{query:'Anarkali'}),item('Everyday edit',{occasion:'Everyday'})]},
 {category:'Lehengas',items:[item('See all lehengas'),item('Bridal lehengas',{occasion:'Bridal'}),item('Silk lehengas',{fabric:'Silk'}),item('Festive edit',{occasion:'Festive'})]},
 {category:'Indo-Western',items:[item('See all Indo-Western'),item('Fusion sets',{query:'Fusion'}),item('Sharara sets',{query:'Sharara'}),item('Corset sets',{query:'Corset'}),item('Silk edit',{fabric:'Silk'})]},
 {category:'Dupattas',items:[item('See all dupattas'),item('Bridal dupattas',{occasion:'Bridal'}),item('Bandhani dupattas',{query:'Bandhani'})]},
 {category:'Accessories',items:[item('See all jewellery'),item('Earrings',{query:'Earrings'}),item('Jhumkas',{query:'Jhumka'}),item('Chandbalis',{query:'Chandbali'}),item('Polki edit',{query:'Polki'})]}
];
