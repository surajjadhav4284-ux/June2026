Feature: OrangeHRM search system user functionality

Background:

    Given user navigates to url
    When user enters username as value
    When user enters password as value
    When user clicks on login button

    @sanity
    Scenario: Search system user with valid username
    When user clicks on admin module
    When user enters username as username
    When user clicks on search button
    Then application shows result as 1 record found
    
    
     

