# Nick Yan | Fuel cost
# Portfolio example using the regular fuel price and calculation from my script.
# The original interactive prompts are replaced by one repeatable test case.
price = 169.9  # cents per litre
quantity = 20  # litres
total_cost = (quantity * price)/100
print(f"${total_cost:.2f}")
assert round(total_cost, 2) == 33.98
