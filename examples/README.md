# Small programming examples

These examples use the calculation code from my original programs. For the portfolio I replaced interactive input with fixed, fictional test data so you can reproduce the results from the Skills section. The examples omit the rest of the assignments.

Run the following commands from this directory with a C++ compiler and Python 3.

```sh
c++ -std=c++11 grade-report.cpp -o grade-report
./grade-report
python3 fuel-cost.py
```

- [C++ grade lookup](grade-report.cpp) finds the second record by ID. Scores of 60 and 70 average to 65.00, the lower boundary for a C in this example. Expected output is `65.00 C`.
- [Python fuel cost](fuel-cost.py) multiplies 20 litres by 169.9 cents per litre and converts the result to dollars. Expected output is `$33.98`.

The [Java driving simulation](java/) has its own build instructions and sample input.
