import{ test,expect } from "@playwright/test";
import { Homepage } from "../pages/Homepage";
import { productpage } from "../pages/productpage";
import { category } from "../pages/category";
import { loginpage } from "../pages/loginpage";
import dataset from "../utilis/NinjaDatasheet.json";
type User = {
    username: string;
    password: string;
};
const user: User[] = dataset.Sheet1;
const data = user.find(u => u.username === "owaissidd001@gmail.com");

test("@regression Add to wishlist",async({page})=>{
    const homepage=new Homepage(page);
    const product=new productpage(page);
    const categorypage=new category(page);
    const login=new loginpage(page);

    await homepage.gotopage();
    await homepage.Myaccountclick();
    await homepage.clickloginlink();
    await login.loginuser(data.username,data.password);

    await page.waitForTimeout(2000);

    await homepage.clicklaptopslink();
    await page.waitForTimeout(2000);
    await homepage.clickshowalllaptopslink();
    await categorypage.clicklaptopsname('HP LP3065');
    
    await product.clickaddtowishlist();
    await expect(product.addtosuccessmsg).toBeVisible();
});