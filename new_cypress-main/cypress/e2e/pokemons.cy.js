import * as auth_page from '../locators/pokemons/auth_page.json';
import * as user_data from '../locators/pokemons/user_data.json';
import * as main_page from '../locators/pokemons/main_page.json';
import * as personal_trainer_page from '../locators/pokemons/personal_trainer_page.json';
import * as shop_page from '../locators/pokemons/shop_page.json';
import * as payments_page from '../locators/pokemons/payments_page.json';
import * as confirm_payment_page from '../locators/pokemons/confirm_payment_page.json'

beforeEach('Test start', function()  {
    cy.visit('https://pokemonbattle.ru/')
})

describe('Полный путь до покупки аватара', function () {

    it('Покупка аватара для тренера', function () {
         cy.get(auth_page.email).type(user_data.right_email);
         cy.get(auth_page.password).type(user_data.right_password);
         cy.get(auth_page.login_btn).click();
         cy.get(main_page.personal_trainer_btn).click();
        //  cy.get(personal_trainer_page.get_avatar_btn, {timeout: 10000}).should('be.visible');
         cy.get(personal_trainer_page.get_avatar_btn).click();
         cy.get(shop_page.buy_avatar_btn).then(($buttons) => {
            const randomButton = Cypress._.sample($buttons.toArray());
            cy.wrap(randomButton).click();
         });
         cy.get(payments_page.card_number).type(user_data.card_number);
         cy.get(payments_page.expires).type(user_data.card_expires);
         cy.get(payments_page.code).type(user_data.card_code);
         cy.get(payments_page.name).type(user_data.card_name);
         cy.wait(1000);
         cy.get(payments_page.payment_btn).click();
         cy.get(confirm_payment_page.push_or_sms).type(user_data.push_sms_code);
         cy.get(confirm_payment_page.pay_btn).click();
         cy.get(confirm_payment_page.success_status).should('be.visible').contains(confirm_payment_page.success_status_message);
     })
 }) 