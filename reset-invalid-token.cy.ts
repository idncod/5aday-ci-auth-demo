describe("Auth reset token failures", () => {
    const fields = {
        password: '[data-test="new-password"]',
        confirmPassword: '[data-test="confirm-password"]',
        submit: '[data-test="reset-submit"]',
        error: '[data-test="reset-error"]',
    }

    const reset = {
        password: Cypress.expose("AUTH_NEW_PASSWORD"),
    }

    it("fails safely when the reset token is invalid or expired", () => {
        cy.visit("/reset-password?token=bad-token")

        cy.get(fields.password).clear().type(reset.password, { log: false })
        cy.get(fields.confirmPassword).clear().type(reset.password, { log: false })
        cy.get(fields.submit).click()

        cy.get(fields.error).should("be.visible")
        cy.get(fields.error)
            .invoke("text")
            .should("match", /invalid|expired|request a new/i)
    })
})