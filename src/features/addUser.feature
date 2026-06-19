Feature: OrangeHRM add user functionality

Background:

    Given user navigates to url
    When user enters username as value
    When user enters password as value
    When user clicks on login button

@sanity
Scenario Outline: Add a new user from admin user management
    When user opens admin module
    When user clicks on add user button
    When user selects user role as "<userRole>"
    When user enters employee name as "<employeeName>"
    When user enters new username as "<newUsername>"
    When user selects status as "<status>"
    When user enters password as "<password>"
    When user enters confirm password as "<confirmPassword>"
    When user clicks save button
    Then user should see user creation success message

Examples:
    | userRole | employeeName   | newUsername      | status  | password    | confirmPassword |
    | Admin    | Rahul | Rahul Das09  | Enabled | Admin@12345 | Admin@12345     |
    | ESS      | Virat | Virat Kohli30 | Enabled | Test@12345  | Test@12345      |
