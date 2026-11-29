const {test,expect}=require('@playwright/test');
const {createCustomer}=require('./helpers');
test('passport progress and history preserve existing stamp views',async({page})=>{
 const email=await createCustomer(page,'progress');
 await page.goto('/passport.html');
 await expect(page.getByText('No stamps yet.',{exact:false})).toBeVisible();
 await expect(page.getByRole('progressbar',{name:'Stamps collected'})).toHaveAttribute('value','0');
 await page.evaluate(email=>{
  const users=JSON.parse(localStorage.getItem('nomo_users'));
  users[email].st=[{id:0,n:'Nonna Fornace',ts:1000},{id:1,n:'Tiffin Trails',ts:3000},{id:0,n:'Nonna Fornace',ts:2000}];
  localStorage.setItem('nomo_users',JSON.stringify(users));
 },email);
 await page.reload();
 await expect(page.getByRole('progressbar',{name:'Stamps collected'})).toHaveAttribute('value','3');
 await expect(page.getByRole('progressbar',{name:'Restaurants explored'})).toHaveAttribute('value','2');
 await expect(page.getByRole('progressbar',{name:'Cuisines explored'})).toHaveAttribute('value','2');
 await expect(page.locator('.passport-history li').first()).toContainText('Tiffin Trails');
 await expect(page.locator('.passport-history li')).toHaveCount(3);
 await expect(page.locator('.visa .sst')).toHaveCount(3);
 await expect(page.locator('#bkroot .bs')).toHaveCount(3);
 await expect(page.locator('.passport-stats')).toContainText('Beginner');
 await expect(page.getByRole('heading',{name:'Reservations'})).toBeVisible();
});
