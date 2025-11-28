import * as main_page from '../locators/loginQA/main_page.json';
import * as recovery_password_page from '../locators/loginQA/recovery_password_page.json';
import * as result_page from '../locators/loginQA/result_page.json';
import * as user_data from '../locators/loginQA/user_data.json';

beforeEach('Test start', function() {
    cy.visit('/');
})

afterEach('Test end', function() {
    cy.get(result_page.close).should('be.visible');
})

describe('Проверка формы авторизации', function() {
    it('Правильный логин и правильный пароль', function() {
        cy.get(main_page.email).type(user_data.right_login);
        cy.get(main_page.password).type(user_data.right_password);
        cy.get(main_page.login_button).click();
    })

    it('Восстановление пароля', function() {
        cy.get(main_page.forgot_pass_btn).click();
        cy.get(recovery_password_page.email).type(user_data.valid_login);
        cy.get(recovery_password_page.send_button).click();
    })
    
    it('Правильный логин и неправильный пароль', function() {
        cy.get(main_page.email).type(user_data.right_login);
        cy.get(main_page.password).type(user_data.wrong_password);
        cy.get(main_page.login_button).click();
    })

    it('Неправильный логин и правильный пароль', function() {
        cy.get(main_page.email).type(user_data.wrong_login);
        cy.get(main_page.password).type(user_data.right_password);
        cy.get(main_page.login_button).click();
    })

    it('Логин без @, проверка валидации', function() {
        cy.get(main_page.email).type(user_data.invalid_login);
        cy.get(main_page.password).type(user_data.right_password);
        cy.get(main_page.login_button).click();
        cy.get(result_page.title).contains(result_page.validation_message);
    })

    it('Приведение логина к нижнему регистру', function() {
        cy.get(main_page.email).type(user_data.uppercase_login);
        cy.get(main_page.password).type(user_data.right_password);
        cy.get(main_page.login_button).click();
        cy.get(result_page.title).contains(result_page.success_message);
    })
})

