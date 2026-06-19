Feature: OrangeHRM Login

Background:

    Given user navigates to url

    
    Scenario: Valid Login
    When user enters username as value
    When user enters password as value
    When user clicks on login button
    Then user should be navigate to dashboard page

    @smoke
    Scenario Outline: Invalid Login
    When user enters username "<username>"
    When user enters password "<password>"
    When user clicks on login button
    Then application shows error message Invalid credentials

    Examples:
        | username | password  |
        | Admin    | admin1234 |
        | Admin1   | admin123  |
        | Admin@   | admin123  |
        | ADMIN123 | ADMIN123  |
