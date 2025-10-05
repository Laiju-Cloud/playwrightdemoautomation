Feature: Sauce application login
Scenario: sauceapplication
Given user is on login page
When user try to login with "standard_user" and "secret_sauce"
Then User is loggen in successfully 
