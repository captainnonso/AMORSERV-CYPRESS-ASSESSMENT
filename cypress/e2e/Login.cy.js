import LoginPage from '../../PageObject';

const loginPage = new LoginPage();

describe('Login Functionality', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

    it('should login successfully with valid credentials', () => {
    loginPage.loginWithValidCredentials();
    });

    it('should display an error message for invalid credentials', () => {
    loginPage.loginWithInvalidCredentials();
    });

});