Feature: Login de Sauce Demo

  Scenario: Login exitoso con usuario válido
    Given que el usuario abre la página de login
    When ingresa el usuario "standard_user" y la contraseña "secret_sauce"
    Then debería ver la página de productos

  Scenario: Login fallido con usuario bloqueado
    Given que el usuario abre la página de login
    When ingresa el usuario "locked_out_user" y la contraseña "secret_sauce"
    Then debería ver un mensaje de error
