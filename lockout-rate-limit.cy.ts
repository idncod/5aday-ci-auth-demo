
describe("Auth rate limiting and lockout UX", () => {
    const credentials = {
        email: '[data-test="email"]',
        password: '[data-test="password"]',
        submit: '[data-test="submit"]',
        error: '[data-test="auth-error"]',
    }

    const user = {
        email: Cypress.expose("AUTH_DEMO_EMAIL"),
        wrongPassword: Cypress.expose("AUTH_WRONG_PASSWORD"),
    }

    it("shows a safe message when rate limited after repeated attempts", () => {
        cy.visit("/sign-in")

        for (let i = 0; i < 5; i++) {
            cy.get(credentials.email).clear().type(user.email)
            cy.get(credentials.password).clear().type(user.wrongPassword, { log: false })
            cy.get(credentials.submit).click()
            cy.get(credentials.error).should("be.visible")
        }

        cy.get(credentials.error)
            .invoke("text")
            .should("match", /too many attempts|try again later|rate limit/i)
    })
})
