# Single-use landing pages: behavior (Gherkin)

> **Written 2026-12-30** (Karl: Gherkin for every flow). These are the same texts as the black Gherkin boxes beside each flow in Single Use Landing Pages (`5slzjnFAnyGRi0UXS8xbIW`). Activate Subscription's Gherkin is in Figma (`2894:397091`, page Activate Subscription v3) and isn't repeated here. Change the Figma box and this file together. House style: `CLAUDE.md`, "Behavior specs: Gherkin".

## Maintenance

```gherkin
Feature: Maintenance and log-in help pages
  # Screens: Maintenance Pages v2, the flow on the Single-Use Page template
  # These pages don't lead to each other, except Reset Password (2 to 3) and the log-in redirect (5 to 6)

  Rule: A maintenance page stands in while the site is being updated
    Scenario: The site is down
      Given the site is being updated
      When the reader opens a page that needs the update
      Then the reader sees "Website Maintenance In Progress"
      And the page lists the services that are unavailable
      And the page links to Customer Service

  Rule: Reset Password sends a link by email
    Scenario: The button waits for a valid email address
      Given a reader on "Reset your password"
      When the Email Address field holds no valid email address
      Then "Send Email" is a Button Tertiary
      # Never disabled; it becomes a Button Primary once the address is valid

    Scenario: The reader asks for the link
      Given a reader on "Reset your password"
      And the Email Address field holds a valid email address
      When the reader chooses "Send Email"
      Then the reader sees "Check your email for further instructions."
      And "Resend Email" counts down before it can be chosen

  Rule: Having Trouble? clears this page's cookies
    Scenario: The reader resets cookies
      Given a reader on "/clean-cookie-util/"
      When the reader chooses "Reset Cookies And Reload Page"
      Then the page's cookies are cleared
      And the page reloads

  Rule: The log-in redirect keeps the reader informed
    Scenario: Logging in takes longer than usual
      Given a reader who logged in and is on "Redirecting…"
      When the redirect is still running after a moment
      Then the reader sees "Thank you for your patience!"

  Rule: Errors say what the reader can do next
    Scenario Outline: A page can't load
      Given a reader on a page that failed with <error>
      When the reader chooses "<action>"
      Then <result>
      Examples:
        | error             | action       | result                 |
        | Loading Timed Out | Refresh Page | the page loads again   |
        | Internal Error    | Log In Again | the log-in modal opens |
```

## Newsletter Management

```gherkin
Feature: Manage newsletters from a newsletter email
  # Screens: Newsletter Opt-In/Out v2, the flow on the Single-Use Page template
  # Way in: the "manage your newsletters" link in a newsletter email

  Rule: The link decides what the reader sees
    Scenario Outline: The reader opens the link
      Given a reader whom the link <recognition>
      When the page opens
      Then the reader sees "<screen>"
      Examples:
        | recognition      | screen                    |
        | identifies       | Manage your newsletters   |
        | doesn't identify | Please log in to continue |

  Rule: A reader who logs in manages newsletters in the Reader Dashboard
    Scenario: The reader logs in from "Please log in to continue"
      Given a reader on "Please log in to continue"
      When the reader logs in
      Then the reader is taken to the Reader Dashboard's newsletter management
      # Decided by Karl, 2026-12-29

  Rule: Each newsletter is a check box that saves as it changes
    Scenario: The reader leaves a newsletter
      Given a recognized reader on "Manage your newsletters"
      When the reader clears a newsletter's check box
      Then the reader is unsubscribed from that newsletter

Feature: Sign up for one newsletter
  # Screens: the "Individual newsletter sign up · variants" row (A: Varsity Extra, B: The Morning Memo)

  Scenario: The button waits for a valid email address
    Given a reader on a newsletter's sign-up page
    When the Email Address field holds no valid email address
    Then the sign-up button is a Button Tertiary
    # Never disabled; it becomes a Button Primary once the address is valid

  Scenario: The reader signs up
    Given a reader on a newsletter's sign-up page
    And the Email Address field holds a valid email address
    When the reader chooses the sign-up button
    Then the reader is subscribed to that newsletter
```

## Update Payment Method

```gherkin
Feature: Update the payment method for a subscription
  # Screens: Update Payment Method v2, the flow on the Single-Use Page template
  # Ways in: the payment-issue alert and email links

  Rule: The reader must be logged in
    Scenario: A reader who isn't logged in
      Given a reader who isn't logged in
      When the page opens
      Then the reader sees "Please log in to continue:"
      # Log In opens the log-in modal; afterwards the reader comes back to the form

  Rule: The page shows the method on file
    Scenario Outline: The reader opens the page
      Given a logged-in reader whose method on file is <method>
      When the page opens
      Then "Current Payment Method" shows <shown>
      Examples:
        | method          | shown                                                  |
        | a card          | the card's brand and last four digits                  |
        | an expired card | the card, and "Your payment method is expired." in red |
        | Apple Pay       | "Apple Pay ID" and the last four digits                |

  Rule: A wallet button or a valid card saves the new method
    Scenario Outline: The reader saves a new method
      Given a logged-in reader on "Select your payment method:"
      When the reader completes <method>
      Then the reader sees "Your payment method has been updated."
      And the message says the change may take up to 72 hours
      Examples:
        | method                                     |
        | Apple Pay                                  |
        | Google Pay                                 |
        | PayPal                                     |
        | the card form and chooses "Submit Changes" |

  Rule: Errors keep the reader's work
    Scenario: The card details don't go through
      Given a logged-in reader who filled in the card form with details the card issuer refuses
      When the reader chooses "Submit Changes"
      Then the "Update Failed" modal opens over the filled-in form
      And "Close This Window" returns the reader to the form as they left it

    Scenario: The back end can't take the request
      Given a logged-in reader on "Select your payment method:"
      When the back end can't process the request
      Then a High message "We’ve encountered an error" shows above the page
      And it gives Customer Service's phone number and hours
```

## Email Opt-Out

```gherkin
Feature: Unsubscribe and manage email preferences
  # Screens: Email Opt-Out v3, the flow on the Single-Use Page template
  # Way in: the "Unsubscribe" link in an email; the page opens for that address
  # Every list is a toggle that saves when it changes (Karl, 2026-12-29)
  # Confirmations are Modals, never toasts (ADA); messages on the page are Message boxes

  Background:
    Given a reader who opened the unsubscribe link in an email

  Rule: The email's own list comes first
    Scenario: The reader turns the email's list off
      Given the email's list is on
      When the reader turns the list's toggle off
      Then the reader is unsubscribed from that list
      And a Modal says "You are now unsubscribed from [email campaign]."
      And "Unsubscribe From Additional Emails" is hidden

    Scenario: The reader is already unsubscribed
      Given the reader already left the email's list
      When the page opens
      Then the list's toggle is off
      And "Unsubscribe From Additional Emails" is hidden
      And after a moment a Modal says "You are already unsubscribed from [campaign name]."

  Rule: The other lists open in a panel
    Scenario: The reader opens the other lists
      Given the email's list is on
      When the reader chooses "Unsubscribe From Additional Emails"
      Then a panel shows every list for this address, grouped as Newsletters, e-Notify and Promotions
      And "Unsubscribe From Additional Emails" is hidden while the panel shows
      # The panel's Button Close hides it and brings the link back

    Scenario: The reader turns a list off
      Given the lists panel is open
      When the reader turns one list's toggle off
      Then a Modal says "Your changes have been saved."

  Rule: Unsubscribe from all emails switches every list together
    Scenario Outline: The reader uses Unsubscribe from all emails
      Given the lists panel is open
      When the reader turns "Unsubscribe from all emails" <state>
      Then every list's toggle turns <lists>
      And a Modal says "<message>"
      # Important Account Emails are still sent to active subscribers
      Examples:
        | state | lists | message                                        |
        | on    | off   | You are now unsubscribed from all email lists. |
        | off   | on    | You are now resubscribed to these email lists. |

  Rule: Another address needs a code (after the MVP)
    Scenario: The reader manages a different address
      Given a reader who chose "Use A Different Email", or a visitor the page can't identify
      And the reader has entered an email address
      When the reader chooses "Send Verification Code"
      Then the reader sees "Please verify your account before continuing"
      # The code goes on by itself when it's right; "Verify Code" is there if it doesn't

    Scenario: The code is right
      Given a reader on "Please verify your account before continuing"
      When the reader enters the right code
      Then the reader sees that address's lists

  Rule: Logging in leads to the Reader Dashboard (after the MVP)
    Scenario Outline: The bottom of the page
      Given a reader who <state>
      When the page opens
      Then the bottom of the page shows "<link>"
      # Both go to Email Preferences in the Reader Dashboard
      Examples:
        | state           | link                    |
        | isn't logged in | Log in for more options |
        | is logged in    | Manage Your Preferences |

  Rule: A break pauses every list (future)
    Scenario: The reader takes a break
      Given the lists panel is open
      When the reader turns "Just take a break for [timeframe]" on
      Then every other list's toggle turns off until the break ends
      # The timeframe waits for product owners

  Rule: Errors give Customer Service
    Scenario: The request can't be processed
      Given a reader on the page
      When the back end can't process the request
      Then a High message "We’ve encountered an error" shows above the page
      And it gives Customer Service's phone number and hours
```
