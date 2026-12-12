# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SingleData.spec.ts >> Erp Modules Inventory >> Validate Supplier
- Location: tests\SingleData.spec.ts:4:5

# Error details

```
Error: page.goto: url: expected string, got undefined
```

# Test source

```ts
  1  | import { expect, Locator, Page } from "@playwright/test";
  2  | 
  3  | export class AdminLoginPage{
  4  |     //define properties and locators for login page
  5  |     Page:Page
  6  |   readonly  UserName:Locator
  7  |    readonly Password:Locator
  8  | readonly LoginBtn:Locator
  9  |     HomePageIdentifier:Locator
  10 | //Write constructor for login
  11 | constructor(page:Page)
  12 | {
  13 |     this.Page=page
  14 |     this.UserName=page.getByRole("textbox",{name:"User Name"})
  15 |     this.Password=page.getByRole("textbox",{name:"Password"})
  16 |     this.LoginBtn=page.getByRole("button",{name:"Login"})
  17 |     this.HomePageIdentifier=page.locator("#ewPageCaption")
  18 |     
  19 | }
  20 | //Write method (function)for Launch URl 
  21 | public async LaunchUrl(Url:string){
> 22 |     await this.Page.goto(Url)
     |                     ^ Error: page.goto: url: expected string, got undefined
  23 | }
  24 | //Write function for login
  25 | public async LoginIntoApplication(user:string,pass:string){
  26 |     await this.UserName.waitFor()
  27 |     await this.UserName.clear()
  28 |     await this.UserName.fill(user)
  29 |     await this.Password.clear()
  30 |     await this.Password.fill(pass)
  31 |     await this.LoginBtn.click()
  32 |     await this.HomePageIdentifier.waitFor()
  33 |     await expect(this.HomePageIdentifier).toBeVisible()
  34 | }
  35 | }
  36 | 
```