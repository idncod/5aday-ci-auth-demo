describe("Auth session expiry boundary", () => {
    it("protects dashboard and redirects to sign in when session is missing", () => {
        cy.viewport(1280, 720)

        cy.clearCookies()
        cy.clearLocalStorage()

        cy.setCookie("demo_session", "1")
        cy.visit("/dashboard")
        cy.get('[data-test="dashboard-title"]').should("be.visible")

        cy.clearCookies()
        cy.clearLocalStorage()

        cy.visit("/dashboard")
        cy.location("pathname").should("include", "/sign-in")
        cy.get('[data-test="email"]').should("be.visible")
        cy.get('[data-test="dashboard-title"]').should("not.exist")
    })
})
