import {test,expect}from "@playwright/test";
import {Homepage} from "../pages/Homepage";


test("@sanity @regression TC01_Launch",async({page})=>{
const home=new Homepage(page);
await home.gotopage();
await home.pageverify("Your store of fun");
});
