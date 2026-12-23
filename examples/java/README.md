# Driving and fuel simulation

I built this Java console program to answer a trip-planning question. Given a car, a route and a fuel budget, how much will the trip cost and will the budget cover it?

[DrivingSimulation_Fall26_YanN.java](DrivingSimulation_Fall26_YanN.java) reads the trip conditions, estimates fuel use and writes a text report. [Car](Car.java) stores the fuel grade and consumption rate. [City](City.java) identifies the endpoints, and [GasStation](GasStation.java) stores both prices at a station.

## Try the sample trip

Use a JDK with `javac` and `java`. I tested the commands below with JDK 26. Run them from this directory in a macOS or Linux shell.

```sh
mkdir -p out
javac -d out *.java
cd out
java -Duser.language=en -Duser.country=CA DrivingSimulation_Fall26_YanN < ../sample-input.txt
cat ConsumptionReport_YanN.txt
```

The program writes a new `ConsumptionReport_YanN.txt` in the working directory on every run. To choose your own inputs, run the same `java` command from `out` without the input redirection.

## Check the results

The [sample input](sample-input.txt) uses a 2021 Subaru WRX STI, a 75 km trip and a CAD 50 budget. All three fictional stations charge CAD 2.240/L for premium. After the run, check these lines from the `out` directory.

```sh
grep -Fx 'Base fuel: 9.600 L' ConsumptionReport_YanN.txt &&
grep -Fx 'Fuel grade: Premium' ConsumptionReport_YanN.txt &&
grep -Fx 'Price: CAD 2.240/L' ConsumptionReport_YanN.txt &&
grep -Fx 'Budget sufficient: true' ConsumptionReport_YanN.txt
```

The base estimate is 75 km × 12.8 L/100 km = 9.6 L. The model adjusts it for passengers, weather, road conditions, air conditioning, luggage, traffic lights and stop signs. It compares the required grade at two randomly selected stations. The [saved report](sample-report.txt) shows 10.64 L and CAD 23.83 after rounding. Traffic and station selection vary between runs.

To exercise the shortfall case, change the budget on line 10 of the input to CAD 1 for a single run.

```sh
sed '10s/^50$/1/' ../sample-input.txt | java -Duser.language=en -Duser.country=CA DrivingSimulation_Fall26_YanN
grep -Fx 'Budget sufficient: false' ConsumptionReport_YanN.txt
```

This is an educational model. Distances and prices are entered by hand. The simulated traffic is independent of the selected cities. Numeric prompts expect valid numbers, and the original distance check allows non-finite values.

The four source files and sample data are identical to the [portfolio ZIP](../../assets/evidence/driving-simulation-source.zip).
