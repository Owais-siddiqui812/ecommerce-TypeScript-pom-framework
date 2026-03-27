import { Page,Locator } from "@playwright/test";
import { expect } from "@playwright/test";

export class productpage {
    readonly page:Page;
    readonly Addtocartbutton:Locator;
    readonly DeliveryDatebox:Locator
    readonly Succesmg:Locator;
    readonly checkpoutbutton:Locator;
    readonly Addtowishlistbutton:Locator;
    readonly addtosuccessmsg:Locator;
    constructor(page:Page){
        this.page=page;
        this.Addtocartbutton=page.getByRole('button', { name: 'Add to Cart' });
        this.DeliveryDatebox=page.getByRole('textbox', { name: '* Delivery Date' });
        this.Succesmg=page.getByText('Success: You have added HP');
        this.checkpoutbutton=page.getByRole('link', { name: ' Checkout' });
        //this.Addtowishlistbutton=page.getByRole('button', { name: 'Add to Wish List' }); 
        this.Addtowishlistbutton=page.locator("//div//button//i[@class='fa-solid fa-heart']");
        this.addtosuccessmsg=page.getByText('Success: You have added HP');

    }
    
    async filldate():Promise<void>{
        const DeliveryDate=new Date();
DeliveryDate.setDate(DeliveryDate.getDate()+5);

const mm=String(DeliveryDate.getMonth()+1).padStart(2,'0');
const dd=String(DeliveryDate.getDate()).padStart(2,'0');
const yyyy=String(DeliveryDate.getFullYear());

const formatedDate=`${yyyy}-${mm}-${dd}`;
await this.DeliveryDatebox.fill(formatedDate);

}

    async clickaddtocart():Promise<void>{
        await this.Addtocartbutton.click();
    }

    async clickcheckout():Promise<void>{
        await this.checkpoutbutton.click();
    }
    async clickaddtowishlist():Promise<void>{
        await this.Addtowishlistbutton.click();
    }
}

