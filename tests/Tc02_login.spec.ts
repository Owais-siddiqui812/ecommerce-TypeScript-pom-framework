import { test,expect } from "@playwright/test";
import { Homepage } from "../pages/Homepage";
import { loginpage } from "../pages/loginpage";
import dataset from "../utilis/NinjaDatasheet.json";

type User = {
    username: string;
    password: string;
};
const users: User[] = dataset.Sheet1;

for(const data of users){ 

test(`@sanity @datadriven @regression Tc_02Login-${data.username}`,async({page})=>{
    const home=new Homepage(page);
    const login=new loginpage(page);
    await home.gotopage();
    await home.Myaccountclick();

    await home.clickloginlink();

    await login.loginuser(data.username,data.password);
    
    await expect(login.myaccountheading).toContainText("My Account");

});
}
