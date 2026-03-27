import{test,expect} from "@playwright/test";
import { Homepage } from "../pages/Homepage";
import { loginpage } from "../pages/loginpage";
import { Affilate } from "../pages/Affilate";
import dataset from "../utilis/NinjaDatasheet.json";

type User={
    username:string;
    password:string;
}

const user:User[]=dataset.Sheet1;
const data=user.find(u=>u.username === "owaissidd001@gmail.com");
test("@regression Add to Affilate",async({page})=>{
    const homepage=new Homepage(page);
    const login=new loginpage(page);
    const affilate=new Affilate(page);

    await homepage.gotopage();
    await homepage.Myaccountclick();
    await homepage.clickloginlink();
    await login.loginuser(data.username,data.password);

    await page.waitForTimeout(2000);
    await affilate.clickaffilate();
    await affilate.fillaffiateform("Cloudberry","Cloudberry.services","1234567890","Owais Siddiqui");
    await expect(affilate.successAlert).toBeVisible();
});