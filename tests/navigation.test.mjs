import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {navigation} from '../lib/navigation.mjs';
import {selectProducts} from '../lib/store.mjs';
const products=JSON.parse(readFileSync(new URL('../app/products.json',import.meta.url)));
test('every navigation destination resolves to real products within its category',()=>{
 for(const group of navigation)for(const item of group.items){
  const result=selectProducts(products,{category:group.category,...item});
  assert.ok(result.length,`${group.category}: ${item.label} must not lead to an empty edit`);
  assert.ok(result.every(p=>p.category===group.category));
 }
});
