import { Page,Locator } from "@playwright/test";

export class category {
    readonly page:Page;
    constructor(page:Page){
        this.page=page;
    }
    async clicklaptopsname(name:string):Promise<void>{
        await this.page.locator('#product-list').getByText(name, { exact: true }).click();
    }
}
