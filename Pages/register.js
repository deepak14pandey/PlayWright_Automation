export class register{
    constructor(page){
      this.page = page;
      this.firstName = page.getByTestId(`register-firstname-input`);
      this.lastName = page.getByTestId(`register-lastname-input`);
      this.email = page.getByPlaceholder(`E-Mail`);
      this.phone = page.getByPlaceholder(`Telephone`);
      this.gender = page.getBylabel('Male');
      this.dob = 
      this.country = 
      this.intrest = 
      this.picture = 
      this.pass = page.getByLocator('#regpassword');
      this.cnfpass = page.getByLocator(`#regconfirmpassword`);
      this.regbtn = page.getByRole('button',{name:"Register"});
    }
}