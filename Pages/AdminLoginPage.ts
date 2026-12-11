import { expect, Locator, Page } from "@playwright/test";

export class AdminLoginPage{
    //define properties and locators for login page
    Page:Page
  readonly  UserName:Locator
   readonly Password:Locator
readonly LoginBtn:Locator
    HomePageIdentifier:Locator
//Write constructor for login
constructor(page:Page)
{
    this.Page=page
    this.UserName=page.getByRole("textbox",{name:"User Name"})
    this.Password=page.getByRole("textbox",{name:"Password"})
    this.LoginBtn=page.getByRole("button",{name:"Login"})
    this.HomePageIdentifier=page.locator("#ewPageCaption")
    
}
//Write method (function)for Launch URl 
public async LaunchUrl(Url:string){
    await this.Page.goto(Url)
}
//Write function for login
public async LoginIntoApplication(user:string,pass:string){
    await this.UserName.waitFor()
    await this.UserName.clear()
    await this.UserName.fill(user)
    await this.Password.clear()
    await this.Password.fill(pass)
    await this.LoginBtn.click()
    await this.HomePageIdentifier.waitFor()
    await expect(this.HomePageIdentifier).toBeVisible()
}
}
