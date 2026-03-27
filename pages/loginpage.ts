import {Page,Locator} from "@playwright/test";
export class loginpage {
    readonly page:Page;
    readonly emailinput:Locator;
    readonly passwordinput:Locator;
    readonly loginbutton:Locator;
    readonly myaccountheading:Locator;
    constructor(page:Page){
        this.page=page;
        this.emailinput=page.getByRole('textbox', { name: 'E-Mail Address' });
        this.passwordinput=page.getByRole('textbox', { name: 'Password' });
        this.loginbutton=page.getByRole('button', { name: 'Login' });
        this.myaccountheading=page.locator('h1');
    }
    async loginuser(username:string,password:string):Promise<void>{
        await this.emailinput.fill(username);
        await this.passwordinput.fill(password);
        await this.loginbutton.click();
    }
   
}
