Feature: Flujo de compra en Sauce Demo

  Scenario: Usuario compra un producto exitosamente
    Given que el usuario abre la página de login
    When ingresa el usuario "standard_user" y la contraseña "secret_sauce"
    Then debería ver la página de productos
    When agrega un producto al carrito
    And navega al carrito
    Then debería ver el producto en el carrito
    When completa el checkout con datos "Freddy" "Landeo" "12345"
    Then debería ver la confirmación de compra
