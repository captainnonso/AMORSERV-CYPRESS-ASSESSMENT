class LoginPage {
    
    //Element Selectors 
    usernameField = "#username";
    passwordField = "#password";
    loginButton = "#loginButton";
    errorMessage = "#errorMessage"; 

    loginWithValidCredentials(){
    cy.get(this.usernameField).type('validUser');
    cy.get(this.passwordField).type('validPass');
    cy.get(this.loginButton).click();
    cy.url().should('include', '/dashboard');
    }

    loginWithInvalidCredentials(){
    cy.get(this.usernameField).type('wrongUser');
    cy.get(this.passwordField).type('wrongPass');
    cy.get(this.loginButton).click();
    cy.get(this.errorMessage).should('be.visible');
    }

}

export default LoginPage;

