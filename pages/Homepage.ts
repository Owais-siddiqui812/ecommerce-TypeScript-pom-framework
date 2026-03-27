import {Page,Locator} from "@playwright/test";
import { expect } from "@playwright/test";

export class Homepage {
        readonly page:Page;
        readonly myaccountlink:Locator;
        readonly loginlink:Locator;
        readonly laptopslink:Locator;
        readonly showalllaptopslink:Locator;
        constructor(page:Page){
        this.page = page;
        this.myaccountlink=page.getByRole('link', { name: ' My Account ' });
        this.loginlink=page.getByRole('link', { name: 'Login' });
        this.laptopslink=page.getByRole('link', { name: 'Laptops & Notebooks', exact: true });
        this.showalllaptopslink=page.getByRole('link', { name: 'Show All Laptops & Notebooks' });

    }
    async gotopage(){
        await this.page.goto("https://www.cloudberrystore.services/");

    }
    async pageverify(title:string):Promise<void>{
        await expect(this.page).toHaveTitle(title);
    }
    async Myaccountclick():Promise<void>{
        await this.myaccountlink.click();
    }
    async clickloginlink():Promise<void>{
        await this.loginlink.click();
    }
    async clicklaptopslink():Promise<void>{
        await this.laptopslink.click();
    }
    async clickshowalllaptopslink():Promise<void>{
        await this.showalllaptopslink.click();
    }
    
}