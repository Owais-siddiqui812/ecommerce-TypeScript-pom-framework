import { Page,Locator } from "@playwright/test";


export class checkoutpage{
    readonly page:Page;
    readonly selectaddressbutton:Locator;
    readonly shipingbutton:Locator;
    readonly conmtinues:Locator
    readonly paymetnmethodbutton:Locator;
    readonly conmtinuep:Locator;
    readonly confirmbutton:Locator;
    readonly succesmg:Locator;
    constructor(page:Page){
        this.page=page;
        this.selectaddressbutton=page.locator('#input-shipping-address');
        this.shipingbutton=page.locator('#button-shipping-methods');
        this.conmtinues= page.getByRole('button', { name: 'Continue' });
        this.paymetnmethodbutton= page.locator('#button-payment-methods');

this.conmtinuep= page.getByRole('button', { name: 'Continue' });

this.confirmbutton=page.getByRole('button', { name: 'Confirm Order' });
this.succesmg=page.getByRole('heading', { name: 'Your order has been placed!' });
    }

    async clickselectaddress():Promise<void>{
        await this.selectaddressbutton.selectOption({'index': 1});
    }
    async clickshiping():Promise<void>{
        await this.shipingbutton.click();
        await this.conmtinues.click();
    }
    async clickpaymentmethod():Promise<void>{
        await this.paymetnmethodbutton.click();
        await this.conmtinuep.click();
    }
    async clickconfirm():Promise<void>{
        await this.confirmbutton.click();
    }
}