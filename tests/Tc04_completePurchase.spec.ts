import { test,expect } from "@playwright/test";
import { Homepage } from "../pages/Homepage";
import { productpage } from "../pages/productpage";
import { category } from "../pages/category";
import { checkoutpage } from "../pages/checkoutpage";
import { loginpage } from "../pages/loginpage";
import dataset from "../utilis/NinjaDatasheet.json";
type User = {
    username: string;
    password: string;
};
const user: User[] = dataset.Sheet1;
const data = user.find(u => u.username === "owaissidd001@gmail.com");
test("@sanity @regression CompletePurchase",async({page})=>{
    const homepage=new Homepage(page);
    const product=new productpage(page);
    const categorypage=new category(page);
    const checkout=new checkoutpage(page);
    const login=new loginpage(page);

    await homepage.gotopage();
    await homepage.Myaccountclick();
    await homepage.clickloginlink();
    await login.loginuser(data.username,data.password);

    await homepage.clicklaptopslink();
    await page.waitForTimeout(2000);
    await homepage.clickshowalllaptopslink();
    await categorypage.clicklaptopsname('HP LP3065');
    
    await product.filldate();
    await product.clickaddtocart();
    await product.clickcheckout();

    

    await checkout.clickselectaddress();
    await checkout.clickshiping();
    await page.waitForTimeout(2000);
    await checkout.clickpaymentmethod();
    await checkout.clickconfirm();
    await expect(checkout.succesmg).toBeVisible();


});