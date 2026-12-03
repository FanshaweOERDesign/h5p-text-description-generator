describe('Deployed H5P Description Generator', () => {
  it('loads the page and its assets', () => {
    cy.visit('/');
    cy.contains('h1', 'H5P Description Generator').should('be.visible');
    cy.get('#drop_zone').should('be.visible');

    cy.document().then((doc) => {
      const origin = new URL(Cypress.config('baseUrl')).origin;
      const assets = Array.from(doc.querySelectorAll('script[src], link[rel="stylesheet"]'))
        .map((element) => element.src || element.href)
        .filter((url) => new URL(url).origin === origin);
      assets.forEach((url) => cy.request(url).its('status').should('eq', 200));
    });
  });
});
