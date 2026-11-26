export class loginElements {
 
    /** @type {import('@playwright/test').Page} */
 
    page;
 
    /**
   
    * @param {import('@playwright/test').Page} page
 
    */
 
    constructor(page) {
        this.inputEmail = page.getByLabel('E-mail');
        this.inputSenha = page.getByLabel('Senha');
    }
}