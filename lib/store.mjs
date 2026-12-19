export const MAX_QUANTITY=99;
export const quantity=value=>Math.max(1,Math.min(MAX_QUANTITY,Math.floor(Number(value)||1)));
export function addToCart(cart,product,size,amount=1){
 const chosen=['Sarees','Accessories','Dupattas'].includes(product.category)?'Free size':size;
 const key=product.id+'-'+chosen;const existing=cart.some(x=>x.key===key);
 return existing?cart.map(x=>x.key===key?{...x,qty:quantity(x.qty+quantity(amount))}:x):[...cart,{...product,key,size:chosen,qty:quantity(amount)}];
}
export const cartTotal=cart=>cart.reduce((sum,p)=>sum+p.price*p.qty,0);
export function selectProducts(products,{category='All',colour='All',fabric='All',budget='All',query='',sort='featured',occasion='All'}={}){
 const result=products.filter(p=>(['All','New Arrivals'].includes(category)||(category==='Wedding & Festive'&&!p.memberships&&['Sarees','Suits','Lehengas'].includes(p.category))||p.category===category||p.memberships?.includes(category))&&(occasion==='All'||p.occasion===occasion)&&(colour==='All'||p.color===colour)&&(fabric==='All'||p.fabric.toLowerCase().includes(fabric.toLowerCase()))&&(budget==='All'||p.price<=Number(budget))&&(!query||(p.name+' '+p.category+' '+p.color).toLowerCase().includes(query.toLowerCase())));
 if(sort==='low')result.sort((a,b)=>a.price-b.price);if(sort==='high')result.sort((a,b)=>b.price-a.price);return result;
}
