import { Page,Locator } from "@playwright/test";



export class Affilate{
    readonly page:Page;
    readonly affilatebutton:Locator;
    readonly companyinput:Locator;
    readonly WEbsiteinput:Locator;
    readonly TaxIdinput:Locator;
    readonly ChequePayeeNameinput:Locator;
    readonly continuebutton:Locator;
    readonly successAlert:Locator;
    constructor(page:Page){
        this.page=page;
        this .affilatebutton=page.getByRole('link', { name: 'Affiliate', exact: true });
        this.companyinput=page.getByRole('textbox', { name: 'Company' });
 this.WEbsiteinput=page.getByRole('textbox', { name: 'Web Site' });
this.TaxIdinput=page.getByRole('textbox', { name: 'Tax ID' });
this.ChequePayeeNameinput=page.getByRole('textbox', { name: '* Cheque Payee Name' });
this.continuebutton=page.getByRole('button', { name: 'Continue' });
 this.successAlert =  page. getByText('Success: Your affiliate');
}
async clickaffilate(){
    await this.affilatebutton.click();  
}
async fillaffiateform(company:string,website:string,taxid:string,chequepayee:string):Promise<void>{
    await this.companyinput.fill(company);
    await this.WEbsiteinput.fill(website);
    await this.TaxIdinput.fill(taxid);
    await this.ChequePayeeNameinput.fill(chequepayee);
    await this.continuebutton.click();
}
}
