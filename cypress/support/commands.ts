/// <reference types="cypress" />
// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }

// The parts of the Clerk browser client used to sign in
type ClerkWindow = Cypress.AUTWindow & {
  Clerk: {
    loaded: boolean;
    client: {
      signIn: {
        create: (params: { identifier: string; password: string }) => Promise<{ createdSessionId: string }>;
      };
    };
    setActive: (params: { session: string }) => Promise<void>;
  };
};

const signInWithEnv = (emailKey: string, passwordKey: string) => {
  cy.visit("localhost:3000/sign-in?redirect_url=http%3A%2F%2Flocalhost%3A3000%2F", {
    auth: {
      username: "",
      password: "",
    },
  });
  cy.clearCookies();

  cy.env([emailKey, passwordKey]).then((credentials) => {
    cy.window()
      .should((window) => {
        expect(window).to.not.have.property(`Clerk`, undefined);
        expect((window as ClerkWindow).Clerk.loaded).to.eq(true);
      })
      .then(async (window) => {
        const { Clerk } = window as ClerkWindow;
        const res = await Clerk.client.signIn.create({
          identifier: credentials[emailKey],
          password: credentials[passwordKey],
        });
        await Clerk.setActive({
          session: res.createdSessionId,
        });
      });
  });
};

Cypress.Commands.add("signIn", () => {
  cy.log(`Signing in.`);
  signInWithEnv("test_email", "test_password");
});

Cypress.Commands.add("signInNewOrg", () => {
  cy.log(`Signing in as new org.`); // logging our event
  signInWithEnv("test_email_fresh", "test_password_fresh");
});

export {};
declare global {
  // Cypress requires a namespace to add types for custom commands
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      signIn(): Chainable<void>;
      signInNewOrg(): Chainable<void>;
    }
  }
}
